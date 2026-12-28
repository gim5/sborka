import {materials, fingerprint} from './materials.mjs';
const base = 'https://nvcthqzzmmsibgxtydyk.supabase.co/rest/v1/';
const apikey = 'sb_publishable_J-S1OvN7j77lGQmT-cC76w_7koB7SQA';
import './answers.mjs?v=2';
const hub = window.sborkaStudy;
class CabinetError extends Error {}

async function request(path, body, timeout, retry = false) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(base+'rpc/'+path,{
      method:'POST', headers:{apikey,'Content-Type':'application/json'},
      body:JSON.stringify(body),credentials:'omit',cache:'no-store',signal:controller.signal
    });
    if (!response.ok) throw new CabinetError('Ошибка сервера ('+response.status+').');
    const data = await response.text();
    return data ? JSON.parse(data) : null;
  } catch (error) {
    if (error instanceof CabinetError) throw error;
    if (error instanceof SyntaxError) throw new CabinetError('Ответ сервера не удалось прочитать.');
    if (retry && navigator.onLine !== false) return request(path,body,timeout);
    if (controller.signal.aborted) throw new CabinetError('Сервер не ответил вовремя. Повтори попытку.');
    throw new CabinetError(navigator.onLine === false ? 'Нет подключения к сети.' :
      'Нет связи с сервером кабинета. Проверь подключение к сети.');
  } finally { clearTimeout(timer); }
}

function study(credential,payload) {
  // Повторяем только чтение. Записью управляет очередь сохранения.
  return request('study',{credential,payload},18000,payload === null);
}
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./cabinet.css?v=7', import.meta.url);
document.head.append(css);
const open = document.createElement('button');
open.className = 'cab-entry';
open.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="7.5" r="4"/><path d="M4.5 21v-1a7.5 5 0 0 1 15 0v1"/></svg><span></span>';
document.querySelector('.shell.header').append(open);
const dialog = document.createElement('dialog');
dialog.id = 'cabinet';
dialog.setAttribute('aria-labelledby','cab-title');
dialog.innerHTML = `
  <button type="button" class="cab-close" aria-label="Закрыть">×</button>
  <h2 id="cab-title">Вход в Сборку</h2>
  <form>
    <label>Логин ученика<input required maxlength="64" autocapitalize="characters" spellcheck="false" autocomplete="off"></label>
    <p>Ответы и код сохраняются в кабинете и видны учителю. Не указывай личные данные. На общем компьютере нажми «Выйти» после работы.</p><button class="cab-primary">Войти</button>
    <a class="cab-teacher" href="./accounts/teacher.html" target="_blank" rel="noopener">Кабинет учителя ↗</a>
  </form>
  <p role="status"></p>`;
document.body.append(dialog);
const home = document.createElement('div');
home.className = 'learner';
home.innerHTML = `
  <div class="learner-top"><h1>Личный кабинет</h1>
    <button class="cab-refresh">Обновить</button><button class="cab-out">Выйти</button></div>
  <small id="study-state" role="status"></small><div class="notice" role="status"></div>
  <div class="resume"></div>
  <div class="numbers"></div>
  <div class="learner-grid">
    <section><h2>Задания от учителя</h2><div class="cab-tasks"></div></section>
    <section><h2>Достижения</h2><div class="badges"></div></section>
  </div>
  <section id="study-results"></section>`;
const find = s => dialog.querySelector(s) || home.querySelector(s);
const form = find('form'), field = find('input'), status = find('p[role=status]');
hub.connect(study);
const key = 'sborka.learner.session.v1';
let generation = 0;
let ticket = '', busy = false;
try { ticket = sessionStorage.getItem(key) || ''; } catch {}
function display() {
  open.querySelector('span').textContent = ticket ? 'Кабинет' : 'Войти';
  find('h2').textContent = ticket ? 'Мои задания' : 'Вход в Сборку';
  form.hidden = Boolean(ticket);

}
function reset() {
  ticket = '';
  hub.logout();
  find('#study-results').replaceChildren();
  try { sessionStorage.removeItem(key); } catch {}
  find('.cab-tasks').replaceChildren();
  field.value = '';
  display();
}
async function rpc(op, credential, task_id = null) {
  return request('learner_portal',{op,credential,task_id},12000,op === 'list');
}
function render(tasks) {
  const box = find('.cab-tasks');
  box.replaceChildren();
  if (!tasks.length) box.textContent = 'Пока нет заданий. Когда учитель назначит работу, она появится здесь.';
  for (const task of tasks) {
    if (!Object.hasOwn(materials,task.material)) continue;
    const [title,url] = materials[task.material];
    const row = document.createElement('div'), a = document.createElement('a'), mark = document.createElement('small');
    row.className = 'cab-row';
    a.textContent = title + ' ↗';
    a.href = url;
    a.onclick = () => dialog.close();
    mark.textContent = task.done ? '✓ Есть верное решение' : task.material==='logic' ? 'Самопроверка' : 'Ещё нет решения';
    mark.setAttribute('aria-pressed',String(task.done));
    if (task.done) mark.style.color='#91deb4';
    row.append(a,mark);
    box.append(row);
  }
  
}
async function update(op, id) {
  if (busy) return;
  busy = true;
  const before = ticket;
  const current = generation;
  const status = before ? find('.notice') : find('p[role=status]');
  let stage = before ? 'Кабинет' : 'Вход';
  status.textContent = 'Загрузка…';
  try {
    if (!before) {
      if (!window.crypto?.subtle || !window.AbortController) {
        throw new CabinetError('Открой сайт по HTTPS в обновлённом браузере.');
      }
      sessionStorage.setItem('sborka.login.check','1');
      sessionStorage.removeItem('sborka.login.check');
    }
    if (before) await hub.flush();
    const result = await rpc(op, before || await fingerprint(field.value), id);
    if (ticket !== before || (!before && current !== generation)) return;
    if (result?.limited) { status.textContent = 'Слишком много попыток. Попробуй через минуту.'; return; }
    if (!result) {
      if (before) { reset(); location.reload(); return; }
      status.textContent = before ? 'Время входа истекло. Войди снова.' : 'Проверь логин или обратись к учителю.';
      return;
    }
    if (result.ticket) {
      stage = 'Прогресс';
      status.textContent = 'Загружаем прогресс…';
      await hub.login(result.ticket, () => current === generation);
      if (current !== generation) return;
      field.value = '';
      if (!location.hash || location.hash === '#/') history.replaceState(null,'','#/cabinet');
      location.reload();
      return;
    }
    status.textContent = '';
    display();
    render(result.tasks);
    const report = await study(before,null);
    if (before === ticket && report) {
      const {dashboard} = await import('./dashboard.mjs');
      if (before === ticket && current === generation) dashboard(home,report,hub);
    }
  } catch (error) {
    const reason = error instanceof CabinetError ? error.message :
      error.name === 'SecurityError' ? 'Браузер запретил хранение данных сайта.' :
      error.name === 'QuotaExceededError' ? 'В браузере нет места для данных кабинета.' :
      error.message === 'expired' ? 'Сеанс истёк. Войди снова.' :
      'Ошибка в браузере. Обнови страницу и повтори попытку.';
    status.textContent = stage + ' – ' + reason;
  }
  finally { busy = false; }
}
form.onsubmit = e => {
  e.preventDefault();
  if (!/^[А-ЯЁ]+[0-9]{2}$/u.test(field.value.trim().toUpperCase())) {
    status.textContent = 'Введи русские буквы и две цифры в конце.';
    return;
  }
  update('login');
};
find('.cab-close').onclick = () => dialog.close();
find('.cab-refresh').onclick = () => update('list');
find('.cab-out').onclick = async () => {
  if (!await hub.flush() && !confirm('Есть несохранённые ответы. Выйти без сохранения?')) return;
  const old = ticket;
  reset();
  status.textContent = '';
  dialog.close();
  fetch(base+'rpc/learner_portal',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({op:'logout',credential:old,task_id:null}),keepalive:true}).catch(()=>{});
  history.replaceState(null,'',location.pathname);
  location.reload();
};
function mount() {
  const page = document.querySelector('#learner-page');
  if (!page) return;
  document.querySelector('header nav a[aria-current]')?.removeAttribute('aria-current');
  if (!ticket) {
    page.innerHTML = '<h1>Личный кабинет</h1><button class="action">Войти</button>';
    page.querySelector('button').onclick = () => open.click();
    return;
  }
  page.replaceChildren(home);
  update('list');
}
open.onclick = () => {
  if (ticket) {
    if (location.hash === '#/cabinet') mount();
    else location.hash = '/cabinet';
    return;
  }
  dialog.showModal();
  field.focus();
};
dialog.onclose = () => { generation++; field.value=''; status.textContent=''; };
display();
window.addEventListener('learner-page',mount);
mount();
