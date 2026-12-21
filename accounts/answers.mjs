// Проверка заданий с опубликованным эталоном. Без эталона сохраняем только черновик.
function normal(value) {
  return value.trim().replace(/\s+/gu,' ').replace(/−/g,'-');
}
function attachAnswer() {
  const match = location.hash.match(/^#\/ege\/(\d+)(?:\/(\d+))?$/);
  const card = document.querySelector(match ? '.exam-task .exercise-card' : '.bank-page .exercise-card');
  if (!card || card.querySelector('.study-form')) return;
  const details = card.querySelector('details.exercise-answer');
  const expected = match && details?.querySelector('.answer-value')?.textContent.trim();
  const hub = window.sborkaStudy;
  if (!expected && !hub.active) return;
  const id = match ? '№ '+match[1]+':задача '+(match[2]||1) : location.hash;
  const slot = 'draft:'+id;
  const form = document.createElement('form');
  form.className = 'study-form';
  const field = document.createElement('textarea');
  field.rows = 2;
  field.maxLength = 4000;
  field.autocomplete = 'off';
  field.placeholder = expected ? 'Ответ' : 'Мой черновик';
  field.setAttribute('aria-label', field.placeholder);
  const message = document.createElement('output');
  if (hub.active) field.value = hub.storage.getItem(slot) || '';
  field.oninput = () => {
    message.textContent = '';
    if (hub.active) hub.storage.setItem(slot,field.value);
  };
  form.append(field);
  {
    const button = document.createElement('button');
    button.textContent = expected ? 'Проверить' : 'Записать ответ';
    form.append(button);
  }
  if (!expected) message.textContent = 'Без автоматической проверки';
  form.append(message);
  form.onsubmit = async e => {
    e.preventDefault();
    const value = normal(field.value);
    if (!value) {message.textContent='Введи ответ.'; return;}
    if (!expected) {
      hub.record('practice',id,field.value,null);
      message.textContent = await hub.flush() ? 'Ответ записан без проверки' : 'Ожидает отправки';
      return;
    }
    const ok = value === normal(expected);
    message.textContent = ok ? 'Верно' : 'Не совпадает с ответом';
    message.style.color = ok ? '#91deb4' : '#ffc19b';
    hub.record('ege',id,field.value,ok);
  };
  card.insertBefore(form,details);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',attachAnswer,{once:true});
else attachAnswer();
window.addEventListener('hashchange',()=>queueMicrotask(attachAnswer));
