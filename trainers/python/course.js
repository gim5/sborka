import { theory, machineError } from './introduction.js';
import { routeIds, modules, titles, guide, templates } from './guide.js';
import { experiment, diagram, traceTable } from './lab.js';
import { lessons } from './lessons.js';
import { execute } from './runner.js';
import { judge } from './judge.js';

const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./course.css', import.meta.url);
document.head.append(css);

const base = '#/train/python',
  key = 'sborka.python.v1';
const tabs = {
  learn: 'Исследуем',
  steps: 'По шагам',
  notes: 'В тетрадь',
  practice: 'Практика',
  check: 'Проверка',
};
const finalTabs = { learn: 'Выбор алгоритма', notes: 'План решения', practice: 'Практикум', check: 'Итоги' };
const full = routeIds.map((id) => ({ ...lessons[id], title: titles[id] || lessons[id].title }));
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
  const [terms, idea] = guide[l.id];
  return `<div class="note"><h3>В тетрадь</h3><div class="row">${terms
    .split(' / ')
    .map((t) => '<b>' + esc(t) + '</b>')
    .join('')}</div>
 <p>${esc(idea)}</p>${l.note ? '<p>' + esc(l.note) + '</p>' : ''}
 ${l.sample && l.id !== '04' ? pre(l.sample) : ''}${templates[l.id] ? pre(templates[l.id]) : ''}
 ${l.mistake ? '<p><strong>Частая ошибка</strong><br>' + esc(l.mistake) + '</p>' : ''}</div>`;
}
export function mount(root, route, arrow) {
  const [, , , id, part] = route.split('/');
  const l = full.find((x) => x.id === id);
  let all, number, groups, play;
  function routePlan() {
    all = db.short ? full.filter((x) => +x.id <= 14) : full;
    if (l && !all.includes(l)) all = full;
    number = (id) => pad(all.findIndex((x) => x.id === id) + 1);
    groups =
      all === full
        ? modules
        : {
            '01': 'Алгоритмы и данные',
            '02': 'Вычисления',
            '04': 'Ветвление',
            '07': 'Повторение',
            10: 'Обработка данных',
          };
  }
  const final = id === '14';
  const workshop = l?.workshop;
  const intro = id === '15' || id === '16' || !!workshop;
  const labels = final ? finalTabs : intro ? { ...tabs, learn: 'Теория' } : tabs;
  const tab = Object.hasOwn(labels, part) ? part : 'learn';
  let db, local, variant, list, t, d, ex, states, stop;
  const $ = (s) => root.querySelector(s);
  const state = (t) => (db[t.id] ??= {});
  const solved = (t) => state(t).accepted !== undefined;
  const complete = (l) =>
    l.id === '14'
      ? [l.A, l.B].some((set) => set.slice(0, 3).every(solved))
      : solved(l.practice[2]) && l.check.every(solved);
  const previouslyCompleted = (id) => ['15', '16', '01', '17', '18', '19'].includes(id) &&
    ['practice-3', id === '01' ? 'predict' : 'check-1', 'check-2', 'check-3']
      .every(suffix => db[id + '-' + suffix]?.accepted !== undefined);
  const status = (t) =>
    solved(t) ? (state(t).accepted === state(t).code ? 'Верно' : 'Ранее решено') : state(t).status || '';
  const review = (n) => link(url(pad(n)), number(pad(n)) + '  ' + (titles[pad(n)] || lessons[pad(n)].title));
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
    const last = all.find((x) => x.id === db.last);
    const total = all.filter(x => complete(x) || previouslyCompleted(x.id)).length;
    return `<h1>Python. От алгоритма к программе</h1>
      <div class="row">${btn('path:full', 'Полный курс (24)', selected(!db.short))}${btn('path:short', 'Краткий курс (14)', selected(db.short))}</div>
      <p>${db.short ? 'Для тех, кто уже знаком с алгоритмами.' : 'Начни с команд робота и дойди до самостоятельной обработки данных.'} На каждое занятие отведено 45 минут.</p>
      <div class="row">${link(last ? url(last.id, db[last.id].tab) : url(all[0].id), (last ? 'Продолжить — ' + last.title : 'Начать') + arrow, 'primary')}
      <strong>Завершено ${total} из ${all.length}</strong><progress value="${total}" max="${all.length}" aria-label="Прогресс курса"></progress>${btn('notes', 'Весь конспект')}</div>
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
      <a class="portal" href="${url(x.id, db[x.id]?.tab)}"><b>${number(x.id)}</b><span><strong>${x.title}</strong><small>${x.goal}</small>${db[x.id] ? '<small>' + [db[x.id].seen ? 'Разбор открыт' : '', db[x.id].conceptOK ? 'Понятие усвоено' : '', x.practice?.[2] && solved(x.practice[2]) ? 'Самостоятельная задача решена' : '', x.check?.every(solved) ? 'Проверка пройдена' : ''].filter(Boolean).join(' / ') + '</small>' : ''}</span><em>${complete(x) ? 'Завершено' : previouslyCompleted(x.id) ? 'Пройдено ранее' : db[x.id] ? 'Начато' : 'Не начато'}</em>${arrow}</a>`,
        )
        .join('')}`;
  }
  function lesson() {
    db.last = id;
    local = db[id] ??= {};
    local.tab = tab;
    if (final) local.started ??= Date.now();
    variant = local.variant || 'A';
    const previousEdition = previouslyCompleted(id);
    const keys = intro ? ['learn', 'practice', 'check'] : Object.keys(labels),
      next = keys[keys.indexOf(tab) + 1];
    let body;
    if (tab === 'notes')
      body =
        `<details open><summary>Запись для тетради</summary>${summary(l)}</details>` +
        btn('print', 'Распечатать запись') +
        `<h2>Закрой запись и проверь себя</h2>${concept()}<label>Свой пример и план решения<textarea id="plan" rows="4" placeholder="Что дано? Что нужно получить? Как проверить ответ?">${esc(local.plan)}</textarea></label>`;
    else if (final && tab !== 'practice') body = finalPage() + (tab === 'check' ? concept() : '');
    else if (intro && tab === 'learn') {
      local.seen = true;
      body = (workshop ? `<h2>${esc(workshop.problem)}</h2>
        <p>${esc(workshop.steps[0])}</p>${pre(l.sample)}
        <ol>${workshop.steps.slice(1).map(step => '<li>' + esc(step) + '</li>').join('')}</ol>
        <p><strong>Где можно ошибиться</strong><br>${esc(workshop.error)}</p>
        <div class="note"><h3>В тетрадь</h3>${esc(l.note)}</div>
        ${concept()}` : theory(id, diagram, esc)) + '<details class="experiment"><summary>Опыт для самопроверки</summary>' + experiment(id, local) + '</details>';
    }
    else if (tab === 'learn' || tab === 'steps') body = example();
    else body = exercise();
    const exam = {
      15: 5,
      16: 5,
      21: 3,
      '05': 3,
      '04': 6,
      '06': 6,
      '08': 16,
      '09': 16,
      10: 16,
      11: 16,
      12: 16,
      13: 16,
      14: 16,
    }[id];
    if (exam && tab === 'check')
      body += `<div class="row">${link('#/oge/sections/' + exam, 'Попробовать задание ОГЭ № ' + exam + arrow)}</div>`;
    const prev = all[+number(id) - 2],
      following = all[+number(id)];
    if (intro) {
      const destination = tab === 'check' ? (complete(l) ? link(url(following.id), following.title + arrow, 'next') : '')
        : tab === 'practice' && !solved(l.practice[2]) ? '' : link(url(id, next), labels[next] + arrow, 'next');
      return `<div class="row">${link(base, 'Карта курса')}<span>Занятие ${number(id)} · 45 минут</span>
        ${complete(l) ? '<strong>Завершено</strong>' : ''}</div>
        <h1>${l.title}</h1>
        ${previousEdition && !complete(l) ? '<p>Предыдущая версия пройдена. Новые задачи можно решить отдельно.</p>' : ''}
        ${tab === 'learn' ? '<p>' + esc(l.goal) + '</p>' : ''}
        <div class="row tabs">${keys.map(k => link(url(id, k), labels[k], selected(tab === k))).join('')}</div>
        <section>${workshop && keys.includes(tab) ? '<small>' + labels[tab] + ' · ' + ({ learn: 12, practice: 23, check: 10 })[tab] + ' мин</small>' : ''}${body}</section><div class="row">${destination}</div>
        <details><summary>Конспект и дополнительные материалы</summary><div class="row">
        ${link(url(id, 'notes'), labels.notes)}${link(url(id, 'steps'), labels.steps)}
        ${btn('sheet', 'Рабочий лист')}${btn('notes', 'Весь конспект')}
        ${btn('board', db.board ? 'Обычный вид' : 'Для проектора')}</div></details>`;
    }
    return `<div class="row">${link(base, 'Карта курса')}<span>Занятие ${number(id)} / 45 минут</span><strong>${complete(l) ? 'Завершено' : ''}</strong>
      ${btn('notes', 'Весь конспект')}${btn('sheet', 'Рабочий лист')}${btn('board', db.board ? 'Обычный вид' : 'Для проектора', selected(db.board))}</div><h1>${l.title}</h1>
      <p>${l.goal}</p>${tab === 'learn' ? `<details><summary>Весь конспект для тетради</summary>${summary(l)}</details>` : ''}
      <div class="row tabs">${keys.map((k) => link(url(id, k), labels[k], selected(tab === k))).join('')}</div>
      ${final ? `<div class="row">${sets()}<span>Прошло <time id="elapsed">${elapsed()}</time></span>${btn('clock', 'Обнулить время')}</div>` : ''}
      ${prev && tab === 'learn' && !final ? `<details><summary>Вспомни занятие ${number(prev.id)}</summary>Предскажи вывод для ввода${pre(prev.examples[0].runs[0][0].rest || 'Без ввода')}${pre(prev.examples[0].code)}<details><summary>Сверить</summary>${pre(prev.examples[0].runs[0].at(-1).output || 'Нет вывода')}${review(prev.id)}</details></details>` : ''}
      <section>${body}</section><div class="row">${next ? link(url(id, next), labels[next] + arrow, 'next') : final ? link(base, 'Карта курса') : link(url(following.id), 'Далее — ' + following.title + arrow, 'next')}</div>
      `;
  }
  function concept() {
    const [, , prompt, a, b, correct, why] = guide[id];
    return `<div class="concept"><h3>${esc(prompt)}</h3><div class="row">${[a, b].map((x, i) => btn('concept:' + i, esc(x), selected(local.choice === i))).join('')}</div><div role="status">${local.choice === undefined ? '' : (local.choice === correct ? 'Верно! ' : 'Проверь ещё раз. ') + esc(why)}</div></div>`;
  }
  function worksheet() {
    const sample = final ? lessons['08'].examples[0] : workshop ? l.examples.find(e => e.code === l.sample) : l.examples[0];
    const tasks = final ? l[variant].slice(0, 3) : [l.practice[2], l.check[2]];
    const [terms, , question, a, b] = guide[id];
    return `<dialog><form method="dialog"><button>Закрыть</button> ${btn('print', 'Печать или PDF', '', 'type="button"')}</form>
      <article><h2>${number(id)} ${esc(l.title)} ${final ? (variant === 'A' ? '(А)' : '(Б)') : ''}</h2>
      <p>Имя _______________________ Дата __________</p>
      <h3>Сформулируй своими словами</h3><p>${esc(terms)}</p><div class="ruled"></div>
      <h3>Выбери вариант и обоснуй</h3><p>${esc(question)}<br>А) ${esc(a)}<br>Б) ${esc(b)}</p>
      <h3>Проследи выполнение</h3><p>${sample.runs[0][0].rest ? 'Входные данные по строкам — ' + esc(sample.runs[0][0].rest.split('\n').join(', ')) : 'Ввод не требуется'}. Запиши значения переменных и вывод.</p>${pre(sample.code)}<div class="ruled"></div>
      <h3>Реши самостоятельно</h3>${tasks.map((t, i) => `<p>${i + 1}) ${esc(t.text)} ${esc(t.limits)}</p>`).join('')}
      <p>Запиши план, проверь решение на двух примерах. Для одного из них выбери граничное значение.</p></article></dialog>`;
  }
  function notebook() {
    return `<dialog><form method="dialog"><button>Закрыть</button> ${btn('print', 'Печать или PDF', '', 'type="button"')}</form>${all.map((x) => '<article><h2>' + number(x.id) + ' ' + esc(x.title) + '</h2>' + summary(x) + '</article>').join('')}</dialog>`;
  }
  function traceQuiz(index) {
    const next = states[index + 1];
    if (!next) return '<p>Сравни первую и последнюю строки таблицы. Объясни, откуда взялся результат.</p>';
    const variable = Object.keys(next.variables).find(
      (k) => next.variables[k] !== states[index].variables[k],
    );
    const decision = /Условие (истинно|ложно)/.test(next.msg);
    const output = next.output.slice(states[index].output.length).trim();
    if (!variable && !decision && !output)
      return '<p>Какая строка выполнится следующей? Проверь кнопкой «Следующий шаг».</p>';
    const key = 'trace-' + [local.example || 0, local.run || 0, index].join('-');
    const label = variable
      ? 'Значение ' + variable + ' после следующего шага (без кавычек)'
      : decision
        ? 'Результат следующего условия (да или нет)'
        : 'Какой текст добавится к выводу?';
    const value = variable
      ? String(next.variables[variable])
      : decision
        ? /истинно/.test(next.msg)
          ? 'да'
          : 'нет'
        : output;
    const draft = local[key] || '';
    const correct = decision ? draft.trim().toLowerCase() === value : draft.trim() === value;
    return `<label>${esc(label)}<input data-trace="${key}" autocomplete="off" value="${esc(draft)}"></label>${btn('trace:' + key, 'Сверить прогноз')}<p role="status">${local.tested === key ? (correct ? 'Верно! Сделай шаг и сверь таблицу.' : draft.trim() ? 'Пока не совпадает. Проследи строку ' + next.line + ' с текущими значениями.' : 'Сначала введи прогноз.') : ''}</p>`;
  }
  function example() {
    if (tab === 'learn') local.seen = true;
    ex = l.examples[local.example || 0];
    states = ex.runs[local.run || 0];
    const index = Math.min(local[tab + 'Step'] || 0, states.length - 1),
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
    return `${tab === 'learn' ? experiment(id, local) + '<h2>Проверь на Python</h2>' : '<p>' + esc(guide[id][1]) + '</p>'}<div class="row">${l.examples.map((e, i) => btn('example:' + i, e.title, selected(ex === e))).join('')}</div>
      <p>${ex.intro}</p>${visual}<div class="row">Ввод ${id === '05' ? input : ex.runs.map((r, i) => btn('run:' + i, esc(r[0].rest || 'Не нужен'), selected(states === r))).join('')}</div>
      ${tab === 'learn' ? `<label>Что появится в выводе? Можно записать догадку<textarea id="guess" rows="2">${esc(local['guess' + ex.title + input])}</textarea></label><div class="row">${choices}</div>${choices && index === end ? '<p>' + (Array.from({ length: +input }, (_, i) => marked.includes(i) === ((i + 1) % (id === '08' ? 3 : 2) === 0)).every(Boolean) ? 'Верно, отмечены все подходящие числа.' : 'Сверь отмеченные числа с теми, на которых меняется k.') + '</p>' : ''}` : ''}
      <div class="grid trace"><pre class="source">${lines}</pre><div>
      <strong>Осталось прочитать</strong>${pre(s.rest || '—')}
      <strong>Переменные</strong><div class="row">${
        Object.entries(s.variables)
          .map(
            ([k, v]) =>
              `<code class="${before?.variables[k] !== v ? 'changed' : ''}">${k} = ${esc(JSON.stringify(v))}</code>`,
          )
          .join('') || 'Пока не заданы'
      }</div>
      <strong>Вывод</strong>${pre(s.output || '—')}</div></div>
      <div class="row">${tab === 'learn' ? btn('step:' + end, 'Запустить', 'primary') + link(url(id, 'steps'), 'По шагам') : btn('first', 'Сначала') + btn('prev', 'Шаг назад', '', disabled(!index)) + btn('next', 'Следующий шаг', 'primary', disabled(index === end)) + btn('end', 'К концу') + btn('auto', play ? 'Пауза' : 'Автопоказ', '', disabled(index === end))}</div>
      <div role="status">${s.line ? 'Строка ' + s.line + (s.lap ? ' — Проход ' + s.lap : '') + ' — ' + esc(s.msg) : 'Начало. Ни одна строка ещё не выполнена.'}</div>
      ${index === end ? '<p>' + ex.why + '</p>' + btn('replay', 'Разобрать с начала') + (l.examples[(local.example || 0) + 1] ? btn('example:' + ((local.example || 0) + 1), 'Следующий опыт') : '') : ''}
      ${tab === 'steps' ? `<div class="study"><div><h3>Схема алгоритма</h3>${diagram(ex.code, s, esc)}</div><div>${traceTable(states, index, esc)}${traceQuiz(index)}</div></div>${table}${summary(l)}` : ''}`;
  }
  function sets() {
    return ['A', 'B']
      .map((v, i) => btn('variant:' + v, 'Комплект ' + (i ? 'Б' : 'А'), selected(variant === v)))
      .join('');
  }
  function finalPage() {
    if (tab === 'learn')
      return `<h2>Подбери способ — 5 минут</h2>${['Числа от 1 до N', 'Сначала длина, затем температуры', 'Измерения до нуля', 'Сумма цифр'].map((text, i) => `<label>${text}<select data-match="${i}"><option value="">Выбери действие</option>${[2, 0, 3, 1].map((j) => `<option value="${j}" ${local['m' + i] === String(j) ? 'selected' : ''}>${['Перебрать диапазон', 'Прочитать N значений', 'Читать до признака окончания', 'Удалять цифры по одной'][j]}</option>`).join('')}</select>${local['m' + i] ? (local['m' + i] === String(i) ? 'Верно' : 'Попробуй ещё') : ''}</label>`).join('')}`;
    return (
      '<h2>Исправление и повторение — 8 минут</h2>' +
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
    const nextTask = list.map((_, j) => (i + 1 + j) % list.length).find((j) => j !== i && !solved(list[j]));
    return `${!intro && tab === 'check' ? '<h2>Теория</h2>' + concept() + '<h2>Практика</h2>' : ''}
      ${final ? '<p>Три программы — 32 минуты. Работай в своём темпе.</p>' : ''}
      <div class="row numbers">${list.map((x, j) => btn('task:' + j, taskLabel(x, j), selected(j === i) + (solved(x) ? ' passed' : ''), `aria-label="Задание ${j + 1} ${status(x)}" ${j === i ? 'aria-current="step"' : ''}`)).join('')}</div>
      ${practice ? `<p>Для завершения занятия реши третье задание и пройди проверку. Звёздочкой отмечены дополнительные задачи.</p>` : ''}${practice && !workshop && list.length > 4 ? btn('task:4', esc(list[4].text.split('. ')[0]), selected(i === 4)) : ''}
      ${local.plan ? '<details><summary>Мой план</summary>' + pre(local.plan) + '</details>' : ''}
      ${intro ? '<p><strong>' + esc(t.text) + '</strong></p>' : '<h2>' + esc(t.text) + '</h2>'}
      ${t.snippet ? pre(t.snippet) : ''}
      ${predict ? `<label>Твой ответ<input id="code" value="${esc(d.code)}" autocomplete="off"></label>` : editor()}
      <div class="row">${predict ? '' : btn('start', workshop ? 'Запустить на своём вводе' : 'Запустить')}${btn('test', workshop && !predict ? 'Проверить на тестах' : 'Проверить', 'primary')}${intro ? '' : btn('skip', 'Пропустить')}</div>
      <div id="result" role="status">${result()}</div>
      <div class="row">${intro ? (!solved(t) && practice ? '<details><summary>Подсказка</summary>' + esc(t.hints[0]) + '</details>' : '') : (d.hints || 0) < 2 ? btn('hint', 'Подсказка ' + ((d.hints || 0) + 1)) : ''}${nextTask !== undefined && (!intro || (solved(t) && (!practice || nextTask < 3))) ? btn('task:' + nextTask, 'Следующее задание') : ''}</div>
      ${t.hints
        .slice(0, d.hints || 0)
        .map((x) => '<p>' + esc(x) + '</p>')
        .join('')}
      ${practice && (intro ? solved(t) : d.attempt) && t.solution ? `<details><summary>Разбор решения</summary>${esc(t.feedback)}${pre(t.solution)}</details>` : ''}
      ${practice && !predict ? '<p>В тетрадь запиши ключевую строку и пример, на котором ты её проверил.</p>' : ''}
      ${!practice && d.attempt && !solved(t) ? (final ? references(i) : review(id)) : ''}
      ${tab === 'check' ? '<details><summary>Самое главное</summary><p>' + esc(guide[id][1]) + '</p><p>' + esc(l.note) + '</p></details>' : ''}
      ${tab === 'check' && list.every(solved) ? `<p>С первой попытки решено ${list.filter((x) => state(x).firstTry).length} из ${list.length}${list.some((x) => state(x).tries === undefined) ? ' (для старых решений число попыток неизвестно)' : ''}</p>${btn('repeat', 'Пройти проверку ещё раз')}` : ''}
      ${tab === 'check' ? '<p>' + (complete(l) ? 'Занятие завершено.' : (!solved(l.practice[2]) ? btn('third', 'Реши третью задачу практики') : '') + (list.every(solved) ? 'Проверка пройдена.' : 'Вернись к номерам без отметки «Верно».')) + '</p>' : ''}`;
  }
  function taskLabel(x, j) {
    return (j >= 3 ? '★ ' : '') + (j + 1) + (solved(x) ? ' ✓' : state(x).status === 'Пропущено' ? ' ↷' : '');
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
    return `<p>${esc(t.limits)} ${t.start?.includes('?') ? 'Замени знак вопроса подходящим выражением.' : ''} ${workshop ? 'Каждое входное значение вводи с новой строки.' : 'Вводи по одному числу в строке.'}</p>
      <details open><summary>Пример</summary><div class="pair"><div>Ввод${pre(input)}</div><div>Вывод${pre(output)}</div></div>${workshop && tab === 'check' && !solved(t) ? '' : esc(t.feedback)}</details>
      ${
        t.type === 'order'
          ? `<details open><summary>Собери программу</summary><div id="order">${orderRows()}</div></details>`
          : ''
      }
      <div class="grid"><div><label>Код Python<textarea id="code" wrap="off" rows="${Math.max(8, d.code.split('\n').length + 1)}" autocapitalize="off" spellcheck="false" autocomplete="off" autocorrect="off">${esc(d.code)}</textarea></label>
      ${intro ? '' : `<div class="row">${btn('less', '− Отступ')}${btn('more', '+ Отступ')}${btn('undo', 'Отменить')}${btn('reset', 'Вернуть заготовку')}${btn('download', 'Скачать .py')}</div>`}</div>
      <div><label>Ввод<textarea rows="4" id="input" spellcheck="false">${esc(d.input)}</textarea></label>${intro ? '' : btn('sample', 'Вставить пример')}<h3>Вывод</h3><div id="output">${pre(d.result?.output ?? '—')}</div></div></div>`;
  }
  function result() {
    const r = d.result;
    return `${solved(t) && d.code !== d.accepted ? 'Ранее решено. ' : ''}${d.dirty ? 'Ответ ещё не проверен. ' : ''}
      ${r?.passed ? '<strong class="ok">Верно</strong> ' + esc(t.feedback) : ''}
      ${r?.test ? `<div class="pair"><div>Ввод${pre(r.test[0])}</div><div>Ожидалось${pre(r.test[1])}</div><div>Получено${pre(r.output || 'Нет вывода')}</div></div>` : ''}
      ${r?.message ? '<p class="error">Попробуй ещё. ' + esc(r.message) + '</p>' : ''}
      ${r?.detail ? '<details><summary>Ошибка Python</summary>' + pre(r.detail) + '</details>' : ''}
      ${r?.retry ? btn('retry', 'Повторить') : ''}`;
  }
  function render(focus) {
    db = load();
    routePlan();
    root.classList.toggle('board', !!db.board);
    const content = l ? lesson() : map();
    const settings = `${l ? btn('guest', guest ? 'Выйти из гостевого режима' : 'Гостевой режим') : ''}${btn('clear', 'Сбросить курс')}`;
    root.innerHTML =
      content +
      `<div class="row foot"><span id="py-storage"></span>${intro ? '<details><summary>Настройки курса</summary>' + settings + '</details>' : settings}</div>`;
    if (tab === 'steps' && l) {
      const h = $('.history');
      if (h) h.scrollTop = h.scrollHeight;
    }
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
        d.tries = (d.tries || 0) + 1;
        if (r.passed) {
          d.accepted = d.code;
          d.firstTry ??= d.tries === 1;
        }
        d.status = r.passed ? 'Верно' : 'Попробуй ещё';
      }
      render(test ? 'test' : 'start');
      $('#result').scrollIntoView({ block: 'nearest' });
    }
    if (!d.code.trim())
      return finish({ message: t.type === 'predict' ? 'Введи ответ.' : 'Напиши код в редакторе.' });
    if (t.machine) {
      const message = machineError(d.code.trim(), t.machine);
      return finish(message ? { message } : { passed: true });
    }
    if (t.type === 'predict')
      return finish(
        d.code.trim().toLowerCase().replace(/[,\s]+/g, ' ') === t.answer.toLowerCase()
          ? { passed: true }
          : { message: t.hints[0] },
      );
    root.querySelectorAll('button,textarea').forEach((x) => (x.disabled = true));
    const busy = (text) => ($('#result').innerHTML = text + ' ' + btn('stop', 'Остановить'));
    busy('Загрузка Python…');
    stop = execute(d.code, test ? t.tests.map((x) => x[0]) : [d.input], (r) => {
      if (r.loading) return busy('Загрузка Python — ' + r.loading);
      if (r.running) return busy('Программа выполняется…');
      if (r.error) {
        if (r.error.includes('3 секунды')) d.attempt = true;
        return finish({ message: r.error, retry: true });
      }
      const answer = judge(r.results, test ? t.tests : null, d.code);
      if (answer.test && !answer.detail) {
        if (workshop) answer.message = t.hints[0];
        const actual = answer.output.trim();
        if (!actual)
          answer.message = 'Вывод пуст. Проверь, выполняется ли print и на каком уровне отступа он стоит.';
        else if (/^-?\d+$/.test(actual) && /^-?\d+$/.test(answer.test[1]))
          answer.message = 'Проследи за значениями на этом вводе. ' + t.hints[0];
      }
      if (t.id === '08-practice-3' && answer.output?.trim() === '5' && answer.test?.[0] === '15')
        answer.message = t.feedback;
      if (answer.test && !answer.detail && answer.output?.trim()) {
        const [input, expected] = answer.test,
          got = answer.output.trim();
        if (t.id === '13-practice-4' && got === input[0] && got !== expected)
          answer.message = 'Старшая цифра совпала с твоим ответом. Проверь цифры в середине и справа.';
        else if (id === '11' && got === '0' && Number(expected) < 0)
          answer.message = 'Проверь начального кандидата. Встречался ли ноль во входных значениях?';
        else if (/^(YES|NO|True|False)$/.test(got) && /^(YES|NO|True|False)$/.test(expected))
          answer.message = 'Подставь данные в условие вручную. ' + t.hints[0];
        else if (
          expected.split('\n').length === got.split('\n').length + 1 &&
          expected.startsWith(got + '\n')
        )
          answer.message = workshop ? 'Не хватает последней строки. Проверь второй вызов print.' : 'Не хватает последней строки. Проверь предел диапазона и условие выхода.';
      }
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
    $('.numbers').children[pos].textContent = taskLabel(t, pos);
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
    if (x.dataset.trace) {
      local[x.dataset.trace] = x.value;
      local.tested = null;
      $('.study [role=status]').textContent = '';
      save();
    }
    if (x.id === 'plan') {
      local.plan = x.value;
      save();
    }
    if (x.dataset.var !== undefined) {
      local.model ??= {};
      local.model[x.dataset.var] = Number(x.value);
      if (x.previousElementSibling) x.previousElementSibling.textContent = x.value;
      const tmp = document.createElement('div');
      tmp.innerHTML = experiment(id, local);
      $('.display').innerHTML = tmp.querySelector('.display').innerHTML;
      save();
    }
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
    const wasPlaying = !!play;
    clearInterval(play);
    play = null;
    switch (a) {
      case 'trace':
        local.tested = v;
        break;
      case 'path':
        db.short = v === 'short';
        break;
      case 'move': {
        const to = (local.robot ?? 2) + i;
        local.edge = to < 1 || to > 6;
        if (!local.edge) {
          local.robot = to;
          local.moves = (local.moves || 0) + 1;
        }
        break;
      }
      case 'restore':
        Object.assign(local, { robot: 2, moves: 0, edge: false, model: {} });
        break;
      case 'board':
        db.board = !db.board;
        break;
      case 'concept':
        local.choice = i;
        if (i === guide[id][5]) local.conceptOK = true;
        break;
      case 'print':
        if (!$('dialog[open]') && $('section > details')) $('section > details').open = true;
        window.print();
        return;
      case 'repeat':
        if (!confirm('Сбросить ответы только этой проверки?')) return;
        for (const x of list) delete db[x.id];
        delete local.choice;
        delete local.conceptOK;
        local[tab + variant] = 0;
        history = [];
        break;
      case 'auto':
        if (!wasPlaying)
          play = setInterval(() => {
            local.stepsStep = (local.stepsStep || 0) + 1;
            if (local.stepsStep >= states.length - 1) {
              clearInterval(play);
              play = null;
            }
            render('auto');
          }, 1350);
        break;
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
      case 'sheet':
      case 'notes':
        $('dialog')?.remove();
        root.insertAdjacentHTML('beforeend', a === 'sheet' ? worksheet() : notebook());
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
        local[tab + variant] =
          list
            .map((_, j) => (list.indexOf(t) + j + 1) % list.length)
            .find((j) => j !== list.indexOf(t) && !solved(list[j])) ?? (list.indexOf(t) + 1) % list.length;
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
    if (intro && ['move', 'restore'].includes(a) && $('.experiment')) $('.experiment').open = true;
    if (a === 'trace') $('.study input')?.focus({ preventScroll: true });
    if (a === 'step' || a === 'replay') $('.trace')?.scrollIntoView({ block: 'nearest' });
    if (['task', 'skip', 'example'].includes(a)) $('section').scrollIntoView({ block: 'start' });
  };
  render();
  return () => {
    clearInterval(clock);
    clearInterval(play);
    stop?.();
    window.pythonUnmount = null;
  };
}
