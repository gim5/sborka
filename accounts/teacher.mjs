import {materials, fingerprint} from './materials.mjs';
import {historyView} from './history.mjs';
const base = 'https://nvcthqzzmmsibgxtydyk.supabase.co/rest/v1/';
const apikey = 'sb_publishable_J-S1OvN7j77lGQmT-cC76w_7koB7SQA';
const $ = selector => document.querySelector(selector);
const msg = $('#msg'), info = $('#info'), picker = $('#filter');
const auth = base.replace('/rest/v1/', '/auth/v1/');
let token, rows = [], classes = [], revision = 0;
const notice = text => { msg.textContent = text; };

let reportRevision = 0;
const sessionKey = 'sborka.teacher.access.v1';
function remember(value) {
  try {
    if (value) sessionStorage.setItem(sessionKey, value);
    else sessionStorage.removeItem(sessionKey);
  } catch { /* Закрытый режим без хранилища */ }
}
function signedIn(visible) {
  $('#login').hidden = visible;
  $('#page-title').textContent = visible ? 'Мои классы' : 'Кабинет учителя';
  for (const id of ['#dashboard','#exit','#roster','#save']) $(id).hidden = !visible;
}
function expire() {
  remember(null);
  token = null;
  signedIn(false);
  clearList();
  catalog = [];
  $('input[type=file]').value = '';
}
async function call(url, body, extra = {}) {
  const headers = { apikey, 'Content-Type': 'application/json', ...extra };
  if (token) headers.Authorization = 'Bearer ' + token;
  const response = await fetch(url, { headers, cache:'no-store', credentials:'omit', redirect:'error', signal:AbortSignal.timeout(20000),
    method: body ? 'POST' : 'GET', body: JSON.stringify(body) });
  if (!response.ok) {
    const details = await response.json().catch(() => null);
    const error = new Error(details?.message || 'request');
    error.status = response.status;
    error.code = details?.code;
    if (token && response.status === 401) expire();
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

let catalog = [], keys = new Map(), pending = false;
const group = $('#group'), material = $('#material');
for (const [value,[title]] of Object.entries(materials)) material.add(new Option(title,value));

function dashboard() {
  const active = catalog.find(c=>c.name === group.value);
  $('#work').replaceChildren();
  $('#assign').disabled = !active || active.tasks.some(t=>t.material === material.value);
  $('#summary').textContent = active ? 'Учеников подключено: ' + active.students.length : 'Загрузите список классов.';
  if (!active) return;
  if (!active.tasks.length) $('#work').textContent = 'Заданий пока нет.';
  for (const task of active.tasks) {
    const line = document.createElement('article'), link = document.createElement('a');
    const [label,hash] = materials[task.material];
    link.textContent = label;
    link.href = '../' + hash;
    link.target = '_blank';
    link.rel = 'noopener';
    const count = document.createElement('small');
    count.textContent = 'Есть решение: ' + active.students.filter(s=>s.done.includes(task.id)).length + ' из ' + active.students.length;
    const remove = document.createElement('button');
    remove.textContent = 'Снять';
    remove.onclick = () => {
      if (confirm('Снять задание «'+label+'» у '+active.name+' и удалить отметки по нему?'))
        sync('remove',{group:active.name,id:task.id});
    };
    line.append(link,count,remove);
    $('#work').append(line);
  }
}
function report(error, action) {
  if (error.status === 401) return notice('Сеанс истёк. Войдите повторно.');
  if (error.status === 403) return notice('У аккаунта нет прав на это действие.');
  if (error.message === 'conflict') return notice('Логин уже привязан к другому классу. Проверьте таблицу.');
  if (error.message === 'class') return notice('Класс не найден. Обновите список классов.');
  notice('Не удалось ' + action + (error.status ? ' (код ' + error.status + ').' : '. Проверьте соединение.'));
}
async function sync(op='list',payload={}) {
  if (pending) return notice('Дождитесь обновления и повторите действие.');
  pending = true;
  try {
    catalog = await call(base+'rpc/teacher_portal',{op,payload});
    const selected = group.value;
    group.replaceChildren();
    for (const c of catalog) group.add(new Option(c.name,c.name));
    if (catalog.some(c=>c.name===selected)) group.value=selected;
    dashboard();
    show();
    notice(op==='enroll' ? 'Подключено учеников из файла: '+payload.length : 'Данные обновлены.');
  } catch (error) { report(error, op === 'enroll' ? 'подключить учеников' : 'обновить классы'); }
  finally { pending=false; }
}
group.onchange = () => { dashboard(); if (classes.includes(group.value)) {picker.value=group.value; show();} };
material.onchange = dashboard;
$('#refresh').onclick = () => sync();
$('#assign').onclick = () => sync('assign',{group:group.value,material:material.value});
// Не принимаем токены из адресной строки.
if (location.hash) history.replaceState(null, '', location.pathname);
async function enter(access) {
  token = access;
  const user = await call(auth + 'user');
  const [profile] = await call(base + 'profiles?select=role&id=eq.' + encodeURIComponent(user.id));
  if (profile?.role !== 'teacher') throw new Error('role');
  remember(token);
  signedIn(true);
  await sync();
}
function loginError(error) {
  expire();
  if (error.status === 429) return notice('Слишком много попыток. Попробуйте позже.');
  if (error.status === 400 || error.status === 401 || error.status === 403 || error.message === 'role')
    return notice('Проверьте почту и пароль учителя.');
  notice('Не удалось подключиться к серверу. Повторите вход.');
}
try { token = sessionStorage.getItem(sessionKey); } catch {}
if (token) {
  try { await enter(token); }
  catch (error) { loginError(error); }
}

const signIn = $('#signin'), change = $('#change');
const passwordField = $('#teacher-password'), showPassword = $('#show-password');
function setPasswordVisible(visible) {
  passwordField.type = visible ? 'text' : 'password';
  showPassword.setAttribute('aria-pressed',String(visible));
  showPassword.textContent = visible ? 'Скрыть пароль' : 'Показать пароль';
}
showPassword.onclick = () => setPasswordVisible(passwordField.type === 'password');
const copyQuery = $('#copy-query');
if (navigator.clipboard?.writeText) {
  copyQuery.hidden = false;
  copyQuery.onclick = async () => {
    try {
      await navigator.clipboard.writeText($('#setup-query').textContent);
      $('#copy-state').textContent = 'Команда скопирована.';
    } catch { $('#copy-state').textContent = 'Выделите и скопируйте команду вручную.'; }
  };
}
function lockForms(locked) {
  for (const field of document.querySelectorAll('#login fieldset')) field.disabled = locked;
}
signIn.onsubmit = async event => {
  event.preventDefault();
  setPasswordVisible(false);
  lockForms(true);
  notice('Входим…');
  try {
    const data = await call(auth+'token?grant_type=password', {
      email: $('input[type=email]').value.trim(), password: passwordField.value
    });
    if (!data.access_token) throw Error();
    await enter(data.access_token);
  } catch (error) { loginError(error); }
  finally { passwordField.value = ''; lockForms(false); }
};
change.onsubmit = async event => {
  event.preventDefault();
  const code = $('#code').value.trim();
  const password = $('#fresh').value;
  if (!/^[a-f0-9]{48}$/.test(code)) return notice('Скопируйте код полностью из SQL Editor.');
  if (password !== $('#repeat').value) return notice('Пароли не совпадают.');
  if (new TextEncoder().encode(password).length > 72) return notice('Пароль слишком длинный. Сократите его до 72 байт.');
  lockForms(true);
  notice('Сохраняем пароль…');
  try {
    await call(new URL('/functions/v1/teacher-setup',base),{code,password});
    $('#setup').open = false;
    lockForms(false);
    signIn.querySelector('input[type=email]').focus();
    notice('Пароль сохранён. Введите почту и новый пароль в форме входа.');
  } catch (error) {
    notice(error.status === 403 ? 'Код устарел или уже использован. Получите новый код.' :
      'Не удалось сохранить пароль. Получите новый код и повторите попытку.');
  } finally { change.reset(); lockForms(false); }
};
lockForms(false);

function clearList() {
  closeReport();
  revision++;
  rows = []; classes = []; keys.clear();
  $('tbody').replaceChildren(); picker.replaceChildren();
  $('#preview').hidden = true;
  info.textContent = '';
}
$('#exit').onclick = () => {
  remember(null);
  clearList();
  if (token) fetch(auth+'logout?scope=local',{method:'POST',headers:{apikey,Authorization:'Bearer '+token},keepalive:true}).catch(()=>{});
  token = null;
  location.replace(location.pathname);
};
window.onpagehide = () => { clearList(); token = null; $('input[type=file]').value = ''; };
window.onpageshow = e => { if (e.persisted) location.reload(); };


function closeReport() {
  reportRevision++;
  $('#history').hidden = true;
  $('#history div').replaceChildren();
  $('#history h2').textContent = '';
}
$('#close-history').onclick = closeReport;
async function openReport(login,name) {
  const id = ++reportRevision;
  $('#history').hidden = false;
  $('#history h2').textContent = name;
  $('#history div').textContent = 'Загрузка…';
  $('#history').scrollIntoView();
  try {
    const results = await call(base+'rpc/study_report',{fingerprint_key:keys.get(login)});
    if (id === reportRevision) historyView($('#history div'),results);
  } catch {
    if (id === reportRevision) $('#history div').textContent = 'Не удалось получить результаты.';
  }
}
function show() {
  closeReport();
  const body = $('tbody');
  body.replaceChildren();
  for (const [group, last, first, login] of rows) {
    if (picker.value && picker.value !== group) continue;
    const row = body.insertRow();
    const c = catalog.find(c=>c.name === group);
    const pupil = c?.students.find(s=>s.key===keys.get(login));
    const progress = pupil ? pupil.done.length+' из '+c.tasks.length : '–';
    for (const value of [group, last + ' ' + first, login, progress]) row.insertCell().textContent = value;
    const cell = row.insertCell();
    if (pupil) {
      const review = document.createElement('button');
      review.textContent='Открыть';
      review.onclick=()=>openReport(login,last+' '+first);
      cell.append(review);
    }
  }
}
picker.onchange = () => {
  if (catalog.some(c=>c.name === picker.value)) { group.value=picker.value; dashboard(); }
  show();
};
$('#save').onclick = async () => {
  if (!token || !classes.length) return;
  if (pending || !confirm('Подключить всех учеников из файла ('+rows.length+')? На сервер уйдут хеши логинов и названия классов.')) return;
  const payload = rows.map(([group,,,login])=>({group,key:keys.get(login)}));
  const button = $('#save');
  button.disabled = true;
  try {
    const missing = classes.filter(name => !catalog.some(c => c.name === name));
    if (missing.length) await call(base + 'classes?on_conflict=teacher_id,name&select=name',
      missing.map(name => ({name})), {Prefer:'resolution=ignore-duplicates,return=representation'});
    await sync('enroll',payload);
  } catch (error) { report(error, 'сохранить классы'); }
  finally { button.disabled = false; }
};

// Из XLSX читаем только общие строки и первый лист. Формулы не выполняются.
async function readWorkbook(file) {
  if (file.size > 5000000) throw Error('Размер файла превышает 5 МБ.');
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const u16 = i => view.getUint16(i,true), u32 = i => view.getUint32(i,true);
  let end = bytes.length - 22;
  while (end >= 0 && u32(end) !== 0x06054b50) end--;
  if (end < 0) throw Error();
  const docs = {};
  let pos = u32(end+16);
  for (let n = u16(end+10); n > 0; n--) {
    if (u32(pos) !== 0x02014b50) throw Error();
    const length = u16(pos+28);
    const path = new TextDecoder().decode(bytes.subarray(pos+46,pos+46+length));
    if (['xl/sharedStrings.xml','xl/worksheets/sheet1.xml'].includes(path)) {
      if (docs[path] || u32(pos+24)>8000000) throw Error();
      const p = u32(pos+42), start = p+30+u16(p+26)+u16(p+28);
      let stream = new Blob([bytes.subarray(start,start+u32(pos+20))]).stream();
      if (u16(pos+10) === 8) stream = stream.pipeThrough(new DecompressionStream('deflate-raw'));
      else if (u16(pos+10)) throw Error();
      const reader = stream.getReader(), chunks = [];
      let size = 0;
      for (;;) {
        const {done,value} = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 8000000) { await reader.cancel(); throw Error(); }
        chunks.push(value);
      }
      const xml = await new Blob(chunks).text();
      if (xml.includes('<!DOCTYPE')) throw Error();
      docs[path] = new DOMParser().parseFromString(xml,'application/xml');
    }
    pos += 46+length+u16(pos+30)+u16(pos+32);
  }
  const strings = Array.from(docs['xl/sharedStrings.xml']?.getElementsByTagNameNS('*','si') || [], el=>el.textContent);
  const result = [], seen = new Map();
  for (const row of docs['xl/worksheets/sheet1.xml'].getElementsByTagNameNS('*','row')) {
    const values = ['','','',''], number = row.getAttribute('r');
    for (const cell of row.getElementsByTagNameNS('*','c')) {
      const col = cell.getAttribute('r').replace(/\d/g,'');
      if (!/^[A-D]$/.test(col)) continue;
      if (cell.getElementsByTagNameNS('*','f').length) throw Error('Формула в строке ' + number);
      const value = cell.getAttribute('t') === 's' ? strings[Number(cell.textContent)] : cell.textContent;
      values[col.charCodeAt(0)-65] = value.trim();
    }
    if (!values.some(Boolean)) continue;
    if (number === '1' && values.join('|') === 'Класс|Фамилия|Имя|Логин') continue;
    if (!values.every(Boolean) || !/^\d{1,2}[А-ЯЁ](?:\([а-яё]+\))?$/iu.test(values[0]) || !/^[А-ЯЁ]+\d{2}$/u.test(values[3]))
      throw Error('Проверьте строку ' + number + ' и порядок столбцов.');
    if (seen.has(values[3])) throw Error('Повтор логина в строках ' + seen.get(values[3]) + ' и ' + number);
    seen.set(values[3],number);
    result.push(values);
  }
  if (!result.length) throw Error();
  return result;
}

$('input[type=file]').onchange = async event => {
  clearList();
  const file = event.target.files[0], version = revision;
  if (!file) return;
  try {
    const parsed = await readWorkbook(file);
    const pairs = await Promise.all(parsed.map(async row=>[row[3],await fingerprint(row[3])]));
    if (revision !== version) return;
    keys = new Map(pairs);
    rows = parsed;
    classes = [...new Set(rows.map(r=>r[0]))];
    picker.add(new Option('Все классы',''));
    for (const group of classes) picker.add(new Option(group+' ('+rows.filter(r=>r[0]===group).length+')',group));
    info.textContent = 'Классов: '+classes.length+'. Учеников: '+rows.length+'. Повторов логинов нет.';
    $('#preview').hidden = false;
    show();
  } catch (e) {
    if (revision === version) info.textContent = /^[А-Я]/.test(e.message) ? e.message : 'Не удалось прочитать файл. Выберите книгу XLSX.';
  }
};
