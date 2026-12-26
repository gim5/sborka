'use strict';

const examUI = (() => {
  function workspace({title, path, number, name, links, trainer = '', controls, content, tail = ''}) {
    const numbers = `<nav class="ege-numbers" aria-label="Номера заданий ${safe(title)}">
      <h2>Задания ${safe(title)}</h2><div class="exercise-index">${links}</div>
    </nav>`;
    const home = `<a class="ege-home" href="#${path}">${icon('arrow')} Все темы ${safe(title)}</a>`;
    return `<div class="ege-workspace">
      <div class="ege-mobile">
        ${home}
        <button type="button" popovertarget="ege-picker">Выбор номера</button>
        <div id="ege-picker" popover>
          <button type="button" popovertarget="ege-picker" aria-label="Закрыть">×</button>
          ${numbers}
        </div>
      </div>
      <div class="ege-task">
        <div class="ege-task-heading">
          <h1><span>№ ${safe(String(number))}</span> ${safe(name)}</h1>
          ${trainer}
          ${controls}
        </div>
        ${content}${tail}
      </div>
      <aside class="ege-jump">${numbers}${home}</aside>
    </div>`;
  }

  function controls(summary, choices, steps) {
    return `<div class="exercise-controls">
      <details class="exercise-selector"><summary>${summary}</summary>${choices}</details>
      <div class="exercise-steps" aria-label="Соседние задачи">${steps}</div>
    </div>`;
  }

  function bindAnswer(form, field, result) {
    const button = form.querySelector('button[type=submit]');
    const details = form.querySelector('details.exercise-answer');
    function reset() {
      button.disabled = !field.value.trim();
      result.replaceChildren();
      if (details) { details.hidden = true; details.open = false; }
    }
    reset();
    field.addEventListener('input', reset);
    result.setAttribute('aria-atomic', 'true');
    form.addEventListener('submit', event => {
      if (!field.value.trim()) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (details) details.hidden = false;
    });
  }

  function enhance(root) {
    const task = root.querySelector('.ege-task');
    if (!task) return;
    const next = task.querySelector('.exercise-step.next');
    if (next) {
      const link = document.createElement('a');
      link.className = 'exam-next';
      link.href = next.href;
      link.innerHTML = 'Следующая задача ' + icon('arrow');
      (task.querySelector('form[data-task]') || task.querySelector('.exercise-card'))?.after(link);
    }
    const body = task.querySelector('.exercise-card > .exercise-content');
    if (!body || !body.querySelector('img,svg,table,math,pre,.katex')) return;
    const open = document.createElement('button');
    open.className = 'ui-button secondary exam-zoom';
    open.type = 'button';
    open.textContent = 'Увеличить условие';
    open.onclick = () => {
      const dialog = document.createElement('dialog');
      dialog.className = 'ui-dialog exam-view';
      dialog.setAttribute('aria-label','Просмотр условия');
      dialog.innerHTML = `<div class="ui-row">
        <button class="ui-button secondary" aria-label="Уменьшить">−</button>
        <output></output>
        <button class="ui-button secondary" aria-label="Увеличить">+</button>
        <button class="ui-button">Закрыть</button></div><div class="exam-scroll" tabindex="0"></div>`;
      const copy = body.cloneNode(true);
      const scroll = dialog.querySelector('.exam-scroll');
      scroll.append(copy);
      const [minus, plus, close] = dialog.querySelectorAll('button');
      function scale(percent) {
        copy.style.zoom = percent / 100;
        dialog.querySelector('output').textContent = percent + '%';
        minus.disabled = percent <= 75;
        plus.disabled = percent >= 300;
        minus.onclick = () => scale(percent - 25);
        plus.onclick = () => scale(percent + 25);
      }
      scale(125);
      close.onclick = () => dialog.close();
      dialog.onclose = () => dialog.remove();
      task.append(dialog);
      dialog.showModal();
    };
    body.before(open);
  }
  return {workspace, controls, bindAnswer, enhance};
})();
