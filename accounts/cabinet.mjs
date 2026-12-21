import {materials, fingerprint} from './materials.mjs';
const base = 'https://nvcthqzzmmsibgxtydyk.supabase.co/rest/v1/';
const apikey = 'sb_publishable_J-S1OvN7j77lGQmT-cC76w_7koB7SQA';
import './answers.mjs';
import {historyView} from './history.mjs';
const hub = window.sborkaStudy;
async function study(credential,payload) {
  const response = await fetch(base+'rpc/study',{
    method:'POST', headers:{apikey,'Content-Type':'application/json'},
    body:JSON.stringify({credential,payload}),credentials:'omit',cache:'no-store',
    signal:AbortSignal.timeout(18000)
  });
  if (!response.ok) throw Error();
  const data = await response.text();
  return data ? JSON.parse(data) : null;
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
  <div class="cab-home" hidden>
    <small id="study-state" role="status"></small><div class="cab-tasks"></div>
    <div class="cab-row"><button class="cab-refresh">Обновить</button><button class="cab-out">Выйти</button></div>
    <div id="study-results"></div>
  </div>
  <p role="status"></p>`;
document.body.append(dialog);
const find = s => dialog.querySelector(s);
const form = find('form'), field = find('input'), status = find('p[role=status]');
hub.connect(study);
const key = 'sborka.learner.session.v1';
let ticket = '', busy = false;
try { ticket = sessionStorage.getItem(key) || ''; } catch {}
function display() {
  open.querySelector('span').textContent = ticket ? 'Кабинет' : 'Войти';
  find('h2').textContent = ticket ? 'Мои задания' : 'Вход в Сборку';
  form.hidden = Boolean(ticket);
  find('.cab-home').hidden = !ticket;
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
  const response = await fetch(base+'rpc/learner_portal', {
    method:'POST', headers:{apikey,'Content-Type':'application/json'},
    body:JSON.stringify({op, credential, task_id}), credentials:'omit', cache:'no-store',
    signal:AbortSignal.timeout(12000)
  });
  if (!response.ok) throw Error();
  const data = await response.text();
  return data ? JSON.parse(data) : null;
}
function render(tasks) {
  const box = find('.cab-tasks');
  box.replaceChildren();
  if (!tasks.length) box.textContent = 'Пока нет заданий. Когда учитель назначит работу, она появится здесь.';
  for (const task of tasks) {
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
  status.textContent = 'Загрузка…';
  try {
    if (before) await hub.flush();
    const result = await rpc(op, before || await fingerprint(field.value), id);
    if (ticket !== before) return;
    if (result?.limited) { status.textContent = 'Слишком много попыток. Попробуй через минуту.'; return; }
    if (!result) {
      if (before) { reset(); location.reload(); return; }
      status.textContent = before ? 'Время входа истекло. Войди снова.' : 'Проверь логин или обратись к учителю.';
      return;
    }
    if (result.ticket) {
      await hub.login(result.ticket);
      field.value = '';
      location.reload();
      return;
    }
    status.textContent = '';
    display();
    render(result.tasks);
    const report = await study(before,null);
    if (before === ticket && report) historyView(find('#study-results'),report.results);
  } catch { status.textContent = 'Сервер недоступен. Попробуй ещё раз.'; }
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
  location.reload();
};
open.onclick = () => {
  dialog.showModal();
  if (ticket) update('list'); else field.focus();
};
dialog.onclose = () => { field.value=''; status.textContent=''; };
display();
