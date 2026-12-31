import {materials} from './materials.mjs';
import './answers.mjs?v=2';
const hub = window.sborkaStudy;
class CabinetError extends Error {}

async function api(path, tab, data) {
  const headers = {};
  if (tab) headers['X-Bazis-Tab'] = tab;
  if (data !== undefined) headers['Content-Type'] = 'application/json';
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),18000);
  try {
    const response = await fetch('/api/'+path, {
      method:data === undefined ? 'GET':'POST', headers,
      body:JSON.stringify(data), credentials:'same-origin', cache:'no-store',
      signal:controller.signal, redirect:'error'
    });
    if (response.status === 401) {
      if(tab && sessionStorage.getItem('bazis.it.session.v1')===tab) {
        hub.suspend();
        location.reload();
      }
      return null;
    }
    if (response.status === 429 && path === 'auth/login') return {limited:true};
    if (!response.ok) throw new CabinetError('Ошибка сервера ('+response.status+').');
    if (path === 'auth/login') {
      const ticket = response.headers.get('X-Bazis-Tab');
      if (!ticket) throw new CabinetError('Сервер не подтвердил вход.');
      return {ticket};
    }
    return await response.json();
  } catch (error) {
    if (error instanceof CabinetError) throw error;
    throw new CabinetError('Нет ответа от сервера. Проверь подключение и повтори попытку.');
  } finally { clearTimeout(timer); }
}
function study(tab,payload) {
  return api('student/work',tab,payload ?? undefined);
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
    <a class="cab-teacher" href="/teacher.html" target="_blank" rel="noopener">Кабинет учителя ↗</a>
  </form>
  <p role="status"></p>`;
document.body.append(dialog);
const home = document.createElement('div');
home.className = 'learner';
home.innerHTML = `
  <div class="learner-top"><h1>Личный кабинет</h1>
    <button class="cab-refresh">Обновить</button><button class="cab-out">Выйти</button></div>
  <div class="learner-name" hidden style="font-weight:600;overflow-wrap:anywhere;margin:0 0 12px"></div><small id="study-state" role="status"></small><div class="notice" role="status"></div>
  <div class="resume"></div>
  <div class="numbers"></div>
  <div class="learner-grid">
    <section><h2>Задания от учителя</h2><div class="cab-tasks"></div></section>
    <section><h2>Достижения</h2><div class="badges"></div></section>
  </div>
  <section id="study-results"></section>`;
const find = s => dialog.querySelector(s) || home.querySelector(s);
const form = find('form'), field = find('input'), status = find('p[role=status]');
const sessions = typeof BroadcastChannel==='function' ? new BroadcastChannel('bazis.student.session') : null;
if (sessions) sessions.onmessage = () => {
  if (hub.active) { hub.suspend(); location.reload(); }
};
hub.connect(study);
const key = 'bazis.it.session.v1';
let generation = 0;
let ticket = '', busy = false;
try { ticket = sessionStorage.getItem(key) || ''; } catch {}
function display() {
  open.querySelector('span').textContent = ticket ? 'Кабинет' : 'Войти';
  find('h2').textContent = ticket ? 'Мои задания' : 'Вход в Сборку';
  form.hidden = Boolean(ticket);

}

const nameLine = home.querySelector('.learner-name');
let profileRevision = 0;
function clearProfile() {
  profileRevision++;
  nameLine.textContent = '';
  nameLine.hidden = true;
}
async function showProfile(tab, current) {
  clearProfile();
  const revision = profileRevision;
  if (!tab || tab !== ticket || current !== generation) return;
  try {
    const profile = await api('student/work?profile=1', tab);
    if (revision !== profileRevision || tab !== ticket || current !== generation) return;
    const name = profile?.displayName;
    if (typeof name === 'string' && name.trim()) {
      nameLine.textContent = name.trim();
      nameLine.hidden = false;
    }
  } catch {
    // Profile failures must not block assignments or progress.
  }
}
window.addEventListener('pagehide', clearProfile);
window.addEventListener('pageshow', event => {
  if (event.persisted && home.isConnected && ticket) mount();
});
function reset() {
  clearProfile();
  generation++;
  ticket = '';
  hub.logout();
  find('#study-results').replaceChildren();
  try { sessionStorage.removeItem(key); } catch {}
  find('.cab-tasks').replaceChildren();
  field.value = '';
  display();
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
    if (task.due_on) mark.textContent += ' / Сдать до ' + task.due_on.split('-').reverse().join('.');
    row.append(a,mark);
    box.append(row);
  }

}
async function update() {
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
    if (before && !await hub.flush()) {
      status.textContent='Не все ответы отправлены. Проверь сеть и обнови кабинет.';
      return;
    }
    const result = before ? await study(before,null) : await api('auth/login',null,{login:field.value});
    if (ticket !== before || current !== generation) {
      if (result?.ticket) await api('auth/logout',result.ticket,{});
      return;
    }
    if (result?.limited) { status.textContent = 'Слишком много попыток. Попробуй через минуту.'; return; }
    if (!result) {
      if (before) { reset(); location.reload(); return; }
      status.textContent = before ? 'Время входа истекло. Войди снова.' : 'Проверь логин или обратись к учителю.';
      return;
    }
    if (result.ticket) {
      stage = 'Прогресс';
      status.textContent = 'Загружаем прогресс…';
      sessions?.postMessage('changed');
      await hub.login(result.ticket, () => current === generation);
      if (current !== generation) {
        await api('auth/logout',result.ticket,{});
        return;
      }
      field.value = '';
      if (!location.hash || location.hash === '#/') history.replaceState(null,'','#/cabinet');
      location.reload();
      return;
    }
    status.textContent = '';
    display();
    render(result.tasks);
    void showProfile(before, current);
    const report = result;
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
  update();
};
find('.cab-close').onclick = () => dialog.close();
find('.cab-refresh').onclick = () => update();
find('.cab-out').onclick = async () => {
  if (!await hub.flush() && !confirm('Есть несохранённые ответы. Выйти без сохранения?')) return;

  try { await api('auth/logout',ticket,{}); sessions?.postMessage('changed'); }
  catch { find('.notice').textContent='Выход не подтверждён. Повтори попытку.'; return; }
  reset();
  status.textContent = '';
  dialog.close();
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
  clearProfile();
  page.replaceChildren(home);
  update();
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
