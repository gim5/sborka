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
  function examTrainerLink(number) {
    if (Number(number) === 8) {
      const links = [['product','Перебор с повторениями'],['permutations','Перестановки']].map(([id,title]) =>
        `<a class="variant-launch" href="#/class/11/lessons/${id}"><img width="40" height="40" src="class-art/python-${id}.webp" alt=""><strong>${title}</strong>${icon('arrow')}</a>`).join('');
      return `<div class="counting-links">${links}</div>`;
    }
    const trainer = {
      6: ['turtle', 'Черепаха', 'M4 17h16M5 17a7 7 0 0 1 14 0M18 12a3 3 0 1 1 3 3M7 17v2m10-2v2'],
      7: ['sound', 'Звук и каналы связи', 'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4'],
      17: ['files', 'Файлы в Python', 'M5 3h10l4 4v14H5zM14 3v6h5M8 13h8M8 17h8'],
      16: ['recursion', 'Рекурсия', 'M20 11a8 8 0 1 0-3 7M20 4v7h-7M9 10h5v5H9z'],
      18: ['robot', 'Робот и монеты', 'M12 3v4M10 3h4M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM8 12v1m8-1v1m-6 3h4']
    }[number];
    if (!trainer) return '';
    const [route, label, path] = trainer;
    return `<a class="variant-launch" href="${route === 'turtle' ? '#/train/turtle' : ['recursion','files'].includes(route) ? '#/class/11/lessons/' + route : '#/ege/' + route}" title="${label}">
      <span class="variant-launch-icon"><svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${path}"/></svg></span>
      <strong>${label}</strong>${icon('arrow')}
    </a>`;
  }

  return {workspace, controls, bindAnswer, enhance, examTrainerLink};
})();
