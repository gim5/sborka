import { lessons } from './lessons.js';
import { execute } from './runner.js';
import { judge } from './judge.js';

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./course.css', import.meta.url);
document.head.append(css);

const base = '#/train/python',
  key = 'sborka.python.v1';
const tabs = { learn: 'Разбор', steps: 'По шагам', practice: 'Практика', check: 'Проверка' };
const finalTabs = { learn: 'Выбор алгоритма', practice: 'Практикум', check: 'Итоги' };
const groups = { '01': 'Первые программы', '04': 'Условия', '07': 'Повторения', 10: 'Обработка данных' };
const all = Object.values(lessons).sort((a, b) => a.id.localeCompare(b.id));
const pad = (n) => String(n).padStart(2, '0');
const url = (id, tab = 'learn') => base + '/' + id + '/' + tab;
const esc = (x) =>
  String(x ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const pre = (x) => '<pre>' + esc(x) + '</pre>';
const link = (href, text, cls = '') =>
  `<a class="${cls}" ${cls === 'active' ? 'aria-current="page"' : ''} href="${href}">${text}</a>`;
const btn = (a, t, c = '', extra = '') =>
  `<button type="button" class="${c}" ${c === 'active' && !extra ? 'aria-pressed="true"' : ''} data-action="${a}" ${extra}>${t}</button>`;
const selected = (b) => (b ? 'active' : '');
const disabled = (b) => (b ? 'disabled' : '');
let guest = false,
  volatile = false,
  shared,
  temporary = {};
try {
  guest = sessionStorage.getItem(key + '.guest') === '1';
} catch {
  volatile = true;
}
function load() {
  if (guest) return temporary;
  if (!shared) {
    try {
      shared = JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      volatile = true;
      shared = {};
    }
  }
  return shared;
}
function save() {
  if (!guest && !volatile)
    try {
      localStorage.setItem(key, JSON.stringify(shared));
    } catch {
      volatile = true;
    }
  const msg = document.querySelector('#py-storage');
  if (msg)
    msg.textContent = guest
      ? 'Гостевой режим. Работа хранится до обновления страницы.'
      : volatile
        ? 'Хранилище недоступно. Работа сохранится только до закрытия страницы.'
        : 'Прогресс хранится только в этом браузере.';
}
function summary(l) {
  return `<div class="note"><h3>В тетрадь</h3><p>${esc(l.note)}</p>${pre(l.sample)}<p>Частая ошибка. ${esc(l.mistake)}</p></div>`;
}
export function mount(root, route, arrow) {
  const [, , , id, part] = route.split('/');
  const l = lessons[id]?.title ? lessons[id] : null;
  const final = id === '14';
  const labels = final ? finalTabs : tabs;
  const tab = Object.hasOwn(labels, part) ? part : 'learn';
  let db, local, variant, list, t, d, ex, states, stop;
  const $ = (s) => root.querySelector(s);
  const state = (t) => (db[t.id] ??= {});
  const solved = (t) => state(t).accepted !== undefined;
  const complete = (l) =>
    l.id === '14'
      ? [l.A, l.B].some((set) => set.slice(0, 3).every(solved))
      : solved(l.practice[2]) && l.check.every(solved);
  const status = (t) =>
    solved(t) ? (state(t).accepted === state(t).code ? 'Верно' : 'Ранее решено') : state(t).status || '';
  const review = (n) => link(url(pad(n)), pad(n) + ' · ' + lessons[pad(n)].title);
  function elapsed() {
    const seconds = Math.max(0, Math.floor((Date.now() - local.started) / 1000));
    return Math.floor(seconds / 60) + ' мин ' + pad(seconds % 60) + ' с';
  }
  const clock = final
    ? setInterval(() => {
        if ($('#elapsed')) $('#elapsed').textContent = elapsed();
      }, 1000)
    : null;
  function map() {
    const last = lessons[db.last],
      total = all.filter(complete).length;
    return `<h1>Python с нуля</h1><p>14 занятий. От первой команды до самостоятельного решения задач</p>
      <div class="row">${link(last ? url(last.id, db[last.id].tab) : url('01'), (last ? 'Продолжить · ' + last.title : 'Начать') + arrow, 'primary')}
      <strong>Завершено ${total} из 14</strong><progress value="${total}" max="14" aria-label="Прогресс курса"></progress></div>
      <div class="row">${btn('guest', guest ? 'Выйти из гостевого режима' : 'Гостевой режим')}<span>${guest ? 'Черновики исчезнут при обновлении страницы.' : 'На общем компьютере включи перед началом.'}</span></div>
      <details><summary>Шпаргалка</summary>${
        all
          .filter((x) => db[x.id]?.seen && !['14'].includes(x.id))
          .map((x) => review(x.id) + pre(x.sample))
          .join('') || 'Здесь появятся примеры из открытых разборов.'
      }</details>
      ${all
        .map(
          (x) => `${groups[x.id] ? '<h2>' + groups[x.id] + '</h2>' : ''}
      <a class="portal" href="${url(x.id, db[x.id]?.tab)}"><b>${x.id}</b><span><strong>${x.title}</strong><small>${x.goal}</small></span><em>${complete(x) ? 'Завершено' : db[x.id] ? 'Начато' : 'Не начато'}</em>${arrow}</a>`,
        )
        .join('')}`;
  }
  function lesson() {
    db.last = id;
    local = db[id] ??= {};
    local.tab = tab;
    if (final) local.started ??= Date.now();
    variant = local.variant || 'A';
    const keys = Object.keys(labels),
      next = keys[keys.indexOf(tab) + 1];
    let body;
    if (final && tab !== 'practice') body = finalPage();
    else if (tab === 'learn' || tab === 'steps') body = example();
    else body = exercise();
    const prev = lessons[pad(+id - 1)];
    return `<div class="row">${link(base, 'Карта курса')}<span>Занятие ${id} · 45 минут</span><strong>${complete(l) ? 'Завершено' : ''}</strong>
      ${!final ? btn('notes', 'Весь конспект') : ''}</div><h1>${l.title}</h1>
      <p>${l.goal}</p>
      <div class="row tabs">${keys.map((k) => link(url(id, k), labels[k], selected(tab === k))).join('')}</div>
      ${final ? `<div class="row">${sets()}<span>Прошло <time id="elapsed">${elapsed()}</time></span>${btn('clock', 'Обнулить время')}</div>` : ''}
      ${prev && tab === 'learn' && !final ? `<details><summary>Разминка · вспомни занятие ${prev.id}</summary>Предскажи вывод для ввода${pre(prev.examples[0].runs[0][0].rest || 'Без ввода')}${pre(prev.examples[0].code)}<details><summary>Сверить</summary>${pre(prev.examples[0].runs[0].at(-1).output || 'Нет вывода')}${review(prev.id)}</details></details>` : ''}
      <section>${body}</section><div class="row">${next ? link(url(id, next), labels[next] + arrow, 'next') : final ? link(base, 'Карта курса') : link(url(pad(+id + 1)), 'Далее · ' + lessons[pad(+id + 1)].title + arrow, 'next')}</div>
      <dialog><form method="dialog"><button>Закрыть</button></form>${all
        .filter((x) => x.id !== '14')
        .map((x) => '<h2>' + x.id + ' · ' + x.title + '</h2>' + summary(x))
        .join('')}</dialog>`;
  }
  function example() {
    if (tab === 'learn') local.seen = true;
    ex = l.examples[local.example || 0];
    states = ex.runs[local.run || 0];
    const index = local[tab + 'Step'] || 0,
      s = states[index],
      before = states[index - 1],
      end = states.length - 1;
    const input = states[0].rest;
    const lines = ex.code
      .split('\n')
      .map(
        (line, i) => `<span class="${s.line === i + 1 ? 'current' : ''}"><i>${i + 1}</i>${esc(line)}</span>`,
      )
      .join('\n');
    const visual =
      id === '05'
        ? `<div class="axis" aria-label="Числовая прямая">${Array.from({ length: 7 }, (_, i) => btn('run:' + i, i + 11, selected(+input === i + 11))).join('')}</div>`
        : id === '07'
          ? `<div class="row">${states
              .filter((x) => x.msg?.startsWith('Берём'))
              .map(
                (x) =>
                  '<code class="' +
                  selected(x.variables.i === s.variables.i) +
                  '">' +
                  x.variables.i +
                  '</code>',
              )
              .join('')}</div>`
          : '';
    const table =
      id === '13' && index === end
        ? `<div class="digits"><table><thead><tr><th>До шага</th><th>Цифра</th><th>Сумма</th><th>Осталось</th></tr></thead><tbody>${states.flatMap((x, j) => (x.line === 6 ? ['<tr><td>' + states[j - 1].variables.n + '</td><td>' + x.variables.d + '</td><td>' + x.variables.k + '</td><td>' + x.variables.n + '</td></tr>'] : [])).join('')}</tbody></table></div>`
        : '';
    const marked = local.picks || [];
    const choices =
      ['08', '09'].includes(id) && !local.example
        ? Array.from({ length: +input }, (_, i) =>
            btn('pick:' + i, i + 1, selected(marked.includes(i)), `aria-pressed="${!!marked.includes(i)}"`),
          ).join('')
        : '';
    return `<div class="row">${l.examples.map((e, i) => btn('example:' + i, e.title, selected(ex === e))).join('')}</div>
      <p>${ex.intro}</p>${visual}<div class="row">Ввод ${id === '05' ? input : ex.runs.map((r, i) => btn('run:' + i, esc(r[0].rest || 'Не нужен'), selected(states === r))).join('')}</div>
      ${tab === 'learn' ? `<label>Что появится в выводе? Можно записать догадку<textarea id="guess" rows="2">${esc(local['guess' + ex.title + input])}</textarea></label><div class="row">${choices}</div>${choices && index === end ? '<p>' + (Array.from({ length: +input }, (_, i) => marked.includes(i) === ((i + 1) % (id === '08' ? 3 : 2) === 0)).every(Boolean) ? 'Верно, отмечены все подходящие числа.' : 'Сверь отмеченные числа с теми, на которых меняется k.') + '</p>' : ''}` : ''}
      <div class="grid trace"><pre class="source">${lines}</pre><div>
      <strong>Осталось прочитать</strong>${pre(s.rest || '—')}
      <strong>Переменные</strong><div class="row">${
        Object.entries(s.variables)
          .map(
            ([k, v]) =>
              `<code class="${before?.variables[k] !== v ? 'changed' : ''}">${k} = ${esc(v)}</code>`,
          )
          .join('') || 'Пока не заданы'
      }</div>
      <strong>Вывод</strong>${pre(s.output || '—')}</div></div>
      <div class="row">${tab === 'learn' ? btn('step:' + end, 'Запустить', 'primary') + link(url(id, 'steps'), 'По шагам') : btn('first', 'Сначала') + btn('prev', 'Шаг назад', '', disabled(!index)) + btn('next', 'Следующий шаг', 'primary', disabled(index === end)) + btn('end', 'К концу')}</div>
      <div role="status">${s.line ? 'Строка ' + s.line + (s.lap ? ' · Проход ' + s.lap : '') + ' · ' + esc(s.msg) : 'Начало. Ни одна строка ещё не выполнена.'}</div>
      ${index === end ? '<p>' + ex.why + '</p>' + btn('replay', 'Разобрать с начала') + (l.examples[(local.example || 0) + 1] ? btn('example:' + ((local.example || 0) + 1), 'Следующий опыт') : '') : ''}
      ${table}${summary(l)}`;
  }
  function sets() {
    return ['A', 'B']
      .map((v, i) => btn('variant:' + v, 'Комплект ' + (i ? 'Б' : 'А'), selected(variant === v)))
      .join('');
  }
  function finalPage() {
    if (tab === 'learn')
      return `<h2>Подбери способ · 5 минут</h2>${['Числа от 1 до N', 'Сначала длина, затем температуры', 'Измерения до нуля', 'Сумма цифр'].map((text, i) => `<label>${text}<select data-match="${i}"><option value="">Выбери действие</option>${[2, 0, 3, 1].map((j) => `<option value="${j}" ${local['m' + i] === String(j) ? 'selected' : ''}>${['Перебрать диапазон', 'Прочитать N значений', 'Читать до признака окончания', 'Удалять цифры по одной'][j]}</option>`).join('')}</select>${local['m' + i] ? (local['m' + i] === String(i) ? 'Верно' : 'Попробуй ещё') : ''}</label>`).join('')}`;
    return (
      '<h2>Исправление и повторение · 8 минут</h2>' +
      l[variant]
        .map(
          (x, i) =>
            `<h3>${x.text}</h3>${pre(state(x).accepted ?? 'Пока нет принятой программы')}${btn('back:' + i, 'Вернуться к коду')}<p>Повторить</p>${references(i)}`,
        )
        .join('') +
      (complete(l)
        ? '<p>Практикум завершён. Попробуй другой комплект или вернись к пропущенным заданиям.</p>' + sets()
        : '')
    );
  }
  function references(i) {
    return (
      '<div class="row">' +
      [
        [5, 8, 10],
        [3, 9, 12],
        [4, 8, 13],
        [4, 10, 11],
      ][i]
        .map(review)
        .join('') +
      '</div>'
    );
  }
  function exercise() {
    list = final ? l[variant] : l[tab];
    const pos = tab + variant;
    const i = local[pos] || 0;
    t = list[i];
    d = state(t);
    d.code ??= t.start || '';
    d.input ??= t.tests?.[0][0] || '';
    const predict = t.type === 'predict',
      practice = !final && tab === 'practice';
    return `${final ? '<p>Три программы · 32 минуты. Работай в своём темпе.</p>' : ''}
      <div class="row numbers">${list.map((x, j) => btn('task:' + j, (j >= 3 ? 'Ещё задача' + (j > 3 ? ' ' + (j - 2) : '') : j + 1) + ' ' + status(x), selected(j === i))).join('')}</div>
      <h2>${esc(t.text)}</h2>
      ${id === '01' && i === 0 && practice ? '<p>Перемещай строки кнопками. Код в редакторе меняется вместе с ними. «Запустить» покажет результат для твоего ввода. «Проверить» испытает программу на нескольких примерах.</p>' : ''}
      ${predict ? `<label>Твой прогноз<input id="code" value="${esc(d.code)}" autocomplete="off"></label>` : editor()}
      <div class="row">${predict ? '' : btn('start', 'Запустить')}${btn('test', 'Проверить', 'primary')}${btn('skip', 'Пропустить')}</div>
      <div id="result" role="status">${result()}</div>
      <div class="row">${(d.hints || 0) < 2 ? btn('hint', 'Подсказка ' + ((d.hints || 0) + 1)) : ''}${i < list.length - 1 ? btn('task:' + (i + 1), i >= 2 ? 'Ещё задача' : 'Следующее задание') : ''}</div>
      ${t.hints
        .slice(0, d.hints || 0)
        .map((x) => '<p>' + esc(x) + '</p>')
        .join('')}
      ${practice && d.attempt ? `<details><summary>Разбор решения</summary>${esc(t.feedback)}${pre(t.solution)}</details>` : ''}
      ${practice ? '<p>В тетрадь запиши ключевую строку и пример, на котором ты её проверил.</p>' : ''}
      ${!practice && d.attempt && !solved(t) ? (final ? references(i) : review(id)) : ''}
      ${tab === 'check' ? '<p>' + (complete(l) ? 'Занятие завершено.' : (!solved(l.practice[2]) ? btn('third', 'Реши третью задачу практики') : '') + (list.every(solved) ? 'Проверка пройдена.' : 'Вернись к номерам без отметки «Верно».')) + '</p>' : ''}`;
  }
  function orderRows() {
    return d.code
      .split('\n')
      .map(
        (x, i, a) =>
          `<div class="row"><pre>${esc(x)}</pre>${btn('up:' + i, 'Выше', '', disabled(!i))}${btn('down:' + i, 'Ниже', '', disabled(i === a.length - 1))}</div>`,
      )
      .join('');
  }
  function editor() {
    const [input, output] = t.tests[0];
    return `<p>${esc(t.limits)} Вводи по одному числу в строке.</p>
      <details open><summary>Пример</summary><div class="pair"><div>Ввод${pre(input)}</div><div>Вывод${pre(output)}</div></div>${esc(t.feedback)}</details>
      ${
        t.type === 'order'
          ? `<details open><summary>Собери программу</summary><div id="order">${orderRows()}</div></details>`
          : ''
      }
      <div class="grid"><div><label>Код Python<textarea id="code" wrap="off" rows="${Math.max(8, d.code.split('\n').length + 1)}" autocapitalize="off" spellcheck="false" autocomplete="off" autocorrect="off">${esc(d.code)}</textarea></label>
      <div class="row">${btn('less', '− Отступ')}${btn('more', '+ Отступ')}${btn('undo', 'Отменить')}${btn('reset', 'Вернуть заготовку')}${btn('download', 'Скачать .py')}</div></div>
      <div><label>Ввод<textarea rows="4" id="input" spellcheck="false">${esc(d.input)}</textarea></label>${btn('sample', 'Вставить пример')}<h3>Вывод</h3><div id="output">${pre(d.result?.output ?? '—')}</div></div></div>`;
  }
  function result() {
    const r = d.result;
    return `${solved(t) && d.code !== d.accepted ? 'Ранее решено. ' : ''}${d.dirty ? 'Текущий код не проверен. ' : ''}
      ${r?.passed ? '<strong class="ok">Верно</strong> ' + esc(t.feedback) : ''}
      ${r?.test ? `<div class="pair"><div>Ввод${pre(r.test[0])}</div><div>Ожидалось${pre(r.test[1])}</div><div>Получено${pre(r.output || 'Нет вывода')}</div></div>` : ''}
      ${r?.message ? '<p class="error">Попробуй ещё. ' + esc(r.message) + '</p>' : ''}
      ${r?.detail ? '<details><summary>Ошибка Python</summary>' + pre(r.detail) + '</details>' : ''}
      ${r?.retry ? btn('retry', 'Повторить') : ''}`;
  }
  function render(focus) {
    db = load();
    root.innerHTML =
      (l ? lesson() : map()) +
      `<div class="row foot"><span id="py-storage"></span>${l ? btn('guest', guest ? 'Выйти из гостевого режима' : 'Гостевой режим') : ''}${btn('clear', 'Сбросить курс')}</div>`;
    save();
    if (focus) {
      const target = root.querySelector('[data-action="' + focus + '"]');
      if (target?.disabled && ['prev', 'next'].includes(focus))
        $('[data-action="' + (focus === 'prev' ? 'next' : 'prev') + '"]').focus({ preventScroll: true });
      else target?.focus({ preventScroll: true });
    }
  }
  function launch(test) {
    if (stop) return;
    d.test = test;
    function finish(r) {
      stop = null;
      d.result = r;
      if (!r.retry) d.attempt = true;
      if (test && !r.retry) {
        d.dirty = false;
        if (r.passed) d.accepted = d.code;
        d.status = r.passed ? 'Верно' : 'Попробуй ещё';
      }
      render(test ? 'test' : 'start');
      $('#result').scrollIntoView({ block: 'nearest' });
    }
    if (!d.code.trim())
      return finish({ message: t.type === 'predict' ? 'Введи прогноз.' : 'Напиши код в редакторе.' });
    if (t.type === 'predict')
      return finish(
        d.code.trim().toLowerCase().replace(/[, ]+/g, ' ') === t.answer.toLowerCase()
          ? { passed: true }
          : { message: t.hints[0] },
      );
    root.querySelectorAll('button,textarea').forEach((x) => (x.disabled = true));
    const busy = (text) => ($('#result').innerHTML = text + ' ' + btn('stop', 'Остановить'));
    busy('Загрузка Python…');
    stop = execute(d.code, test ? t.tests.map((x) => x[0]) : [d.input], (r) => {
      if (r.loading) return busy('Загрузка Python · ' + r.loading);
      if (r.running) return busy('Программа выполняется…');
      if (r.error) {
        if (r.error.includes('3 секунды')) d.attempt = true;
        return finish({ message: r.error, retry: true });
      }
      const answer = judge(r.results, test ? t.tests : null, d.code);
      if (answer.test && !answer.detail) {
        const actual = answer.output.trim();
        if (!actual)
          answer.message = 'Вывод пуст. Проверь, выполняется ли print и на каком уровне отступа он стоит.';
        else if (/^-?\d+$/.test(actual) && /^-?\d+$/.test(answer.test[1]))
          answer.message = 'Проследи за значениями на этом вводе. ' + t.hints[0];
      }
      if (t.id === '08-practice-3' && answer.output?.trim() === '5' && answer.test?.[0] === '15')
        answer.message = t.feedback;
      finish(answer);
    });
  }
  let history = [];
  function change(code, remember = true) {
    if (remember) {
      history.push(d.code);
      if (history.length > 60) history.shift();
    }
    Object.assign(d, { code, result: null, dirty: true, status: '' });
    if ($('#order')) $('#order').innerHTML = orderRows();
    if ($('#code').value !== code) $('#code').value = code;
    const pos = list.indexOf(t);
    $('.numbers').children[pos].textContent =
      (pos >= 3 ? 'Ещё задача' + (pos > 3 ? ' ' + (pos - 2) : '') : pos + 1) + ' ' + status(t);
    $('#result').innerHTML = result();
    if ($('#output')) $('#output').innerHTML = pre('—');
    save();
  }
  function insert(mode) {
    const c = $('#code'),
      start = c.selectionStart,
      end = c.selectionEnd;
    const prefix = d.code.slice(0, start),
      line = prefix.slice(prefix.lastIndexOf('\n') + 1);
    let at = start,
      to = end,
      add = '';
    if (mode === 'newline') add = '\n' + line.match(/^ */)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
    else {
      at = start - line.length;
      to = d.code.indexOf('\n', end);
      if (to < 0) to = d.code.length;
      add = d.code
        .slice(at, to)
        .split('\n')
        .map((x) => (mode === 'more' ? '    ' + x : x.replace(/^ {1,4}/, '')))
        .join('\n');
    }
    change(d.code.slice(0, at) + add + d.code.slice(to));
    c.focus();
    const cursor = mode === 'newline' ? at + add.length : Math.max(at, start + add.length - (to - at));
    c.setSelectionRange(cursor, cursor);
  }
  root.onkeydown = (e) => {
    if (e.target.id === 'code' && e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      if (t.type === 'predict') launch(true);
      else insert('newline');
    }
  };
  root.oninput = ({ target: x }) => {
    if (x.id === 'code') change(x.value);
    if (x.id === 'input') {
      d.input = x.value;
      save();
    }
    if (x.id === 'guess') {
      local['guess' + ex.title + states[0].rest] = x.value;
      save();
    }
    if (x.dataset.match) {
      local['m' + x.dataset.match] = x.value;
      render();
      $('[data-match="' + x.dataset.match + '"]').focus();
    }
  };
  root.onclick = (e) => {
    const action = e.target.closest('button')?.dataset.action;
    if (!action) return;
    const [a, v] = action.split(':'),
      i = +v;
    switch (a) {
      case 'guest':
        if (guest && !confirm('Удалить гостевые черновики и выйти?')) return;
        temporary = {};
        guest = !guest;
        history = [];
        try {
          sessionStorage.setItem(key + '.guest', guest ? '1' : '0');
        } catch {}
        break;
      case 'clear':
        if (!confirm('Стереть прогресс и код только этого курса?')) return;
        if (guest) temporary = {};
        else shared = {};
        history = [];
        break;
      case 'clock':
        local.started = Date.now();
        break;
      case 'notes':
        return $('dialog').showModal();
      case 'prev':
        local.stepsStep--;
        break;
      case 'next':
        local.stepsStep = (local.stepsStep || 0) + 1;
        break;
      case 'end':
        local.stepsStep = states.length - 1;
        break;
      case 'first':
        local.stepsStep = 0;
        break;
      case 'step':
        local[tab + 'Step'] = i;
        break;
      case 'replay':
        local.learnStep = local.stepsStep = 0;
        save();
        location.hash = url(id, 'steps');
        break;
      case 'example':
        local.example = i;
        local.run = local.learnStep = local.stepsStep = 0;
        local.picks = [];
        break;
      case 'run':
        local.run = i;
        local.learnStep = local.stepsStep = 0;
        local.picks = [];
        break;
      case 'pick':
        local.picks ??= [];
        local.picks = local.picks.includes(i) ? local.picks.filter((x) => x !== i) : [...local.picks, i];
        break;
      case 'variant':
        local.variant = v;
        history = [];
        break;
      case 'third':
        local.practiceA = 2;
        save();
        location.hash = url(id, 'practice');
        return;
      case 'back':
        local['practice' + variant] = i;
        save();
        location.hash = url(id, 'practice');
        return;
      case 'skip':
        if (!solved(t)) d.status = 'Пропущено';
        local[tab + variant] = (list.indexOf(t) + 1) % list.length;
        history = [];
        break;
      case 'task':
        local[tab + variant] = i;
        history = [];
        break;
      case 'hint':
        d.hints = (d.hints || 0) + 1;
        break;
      case 'sample':
        d.input = t.tests[0][0];
        break;
      case 'test':
      case 'start':
      case 'retry':
        return launch(a === 'retry' ? d.test : a === 'test');
      case 'stop':
        stop();
        stop = null;
        d.result = { message: 'Выполнение остановлено.', retry: true };
        break;
      case 'reset':
        if (d.code !== t.start && confirm('Заменить текущий код заготовкой?')) change(t.start);
        break;
      case 'undo':
        if (history.length) change(history.pop(), false);
        break;
      case 'more':
      case 'less':
        return insert(a);
      case 'up':
      case 'down': {
        const lines = d.code.split('\n'),
          j = i + (a === 'up' ? -1 : 1);
        [lines[i], lines[j]] = [lines[j], lines[i]];
        change(lines.join('\n'));
        break;
      }
      case 'download': {
        const anchor = document.createElement('a');
        anchor.href = URL.createObjectURL(new Blob([d.code], { type: 'text/plain;charset=utf-8' }));
        anchor.download = t.id + '.py';
        anchor.click();
        setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
        return;
      }
    }
    render(action);
    if (a === 'step' || a === 'replay') $('.trace')?.scrollIntoView({ block: 'nearest' });
    if (['task', 'skip', 'example'].includes(a)) $('section').scrollIntoView({ block: 'start' });
  };
  render();
  return () => {
    clearInterval(clock);
    stop?.();
    window.pythonUnmount = null;
  };
}
