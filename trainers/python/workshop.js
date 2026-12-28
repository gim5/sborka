import * as first from './first-lesson.js';
import * as second from './second-lesson.js';
import * as third from './third-lesson.js';
import * as fourth from './fourth-lesson.js';

// The original arrays remain the source of lesson text, notes and assessment IDs.
const routes = {
  '01': {
    order: 'program print world lines numbers input hello order repeat extra-reverse',
    changes: {
      program: [null, '', 'Сегодня ты напишешь программу, которая читает три строки и меняет порядок вывода.\n__Программа__ состоит из команд. Python выполняет их по порядку, начиная с первой строки. Правила записи команд называют __синтаксисом__.\nНа следующих шагах появится редактор. Нажми «Запустить», чтобы увидеть результат.'],
      world: ["print('Мир')", 'Измени только текст внутри кавычек.'],
      lines: [null, 'Запусти пример. Перенеси оба сообщения в один вызов print() и сравни расположение чисел.'],
      numbers: ['print(4)\nprint(8)', 'Продолжи программу. Для каждого нового числа добавь команду.'],
      hello: ['name = input()\nprint("Привет,", "name")', 'Сейчас вместо имени появляется слово name. Исправь вторую строку.'],
      order: [null, 'Поменяй местами только команды вывода. Проверь на двух разных словах.'],
    },
  },
  '02': {
    order: 'recall sep custom end hello breaks names assign style comments badge route',
    changes: {
      recall: [null, '', 'Соберём табло маршрута. Между остановками нужна стрелка, а после последней остановки восклицательный знак.\nСначала вспомни ввод и вывод. Измени название города и запусти пример. Найди пробел, который print() поставил между словом и городом.'],
      custom: ['s = input()\na = input()\nb = input()\nc = input()\nprint(a, b, c, sep="s")', 'Замени строку "s" значением, которое программа прочитала первым. Проверь с разделителем из двух символов.'],
      hello: ['name = input()\nprint("Привет", name)', 'Сначала расставь запятую и пробел. Затем задай окончание строки.'],
      end: [null, 'Сделай так, чтобы третья команда отделяла свои данные от четвёртой одним пробелом.'],
      style: [null, 'Приведи имена и пробелы в редакторе к правилам PEP 8. Сравни вывод до и после правки.'],
      comments: [null, 'Отключи одну команду знаком #. Запусти программу и верни команду в работу.'],
    },
  },
  '03': {
    order: 'numbers basic priority convert three sum power division meters remainder fruit mixed tens digits product four',
    changes: {
      numbers: [null, '', 'Чтобы выделить цифры числа, сначала научимся отличать число от строки.\nБез кавычек 7 и 10 являются целыми числами. Знак + складывает их. В кавычках это строки, и + соединяет их.\nЗапусти пример. Замени 10 на 0 в обоих выражениях и сравни результаты.'],
      three: ['n = int(input())\nprint(n)\nprint(n + 1)', 'Добавь последнюю команду. Проверь программу на числе −1.'],
      sum: ['a = int(input())\nb = int(input())\nc = input()\nprint(a + b + c)', 'Сравни три строки чтения. Исправь тип последнего слагаемого.'],
      meters: ['cm = int(input())\nprint(cm / 100)', 'При вводе 99 программа выдаёт дробь. Исправь операцию и проверь границу в 100 см.'],
      fruit: ['students = int(input())\nfruit = int(input())', 'Выведи два результата. Проверь случай, когда мандаринов меньше, чем школьников.'],
      digits: [null, 'Замени 754 на 705. Убедись, что ноль в середине сохраняет свой разряд.'],
    },
  },
  '04': {
    order: 'branch choice python password compare access independent count chain interval both either outside negate precedence segments leap',
    changes: {
      python: ["answer = input()\nif answer == 'python':\n    print('ДА')\nelse:\n    print('НЕТ')", 'Исправь сравнение. Проверь оба варианта написания слова.'],
      password: ['first = input()\nsecond = input()', 'Сравни значения двух переменных. Добавь ветви для совпадения и несовпадения.'],
      access: ['age = int(input())\nif age > 18:\n    print("Доступ разрешен")\nelse:\n    print("Доступ запрещен")', 'Найди ошибку на границе. Проверь 17, 18 и 19 лет.'],
      independent: [null, '', 'Каждый отдельный if проверяется независимо. Могут сработать сразу несколько блоков.\n__Счётчик__ хранит число совпадений. В начале он равен нулю. При каждом совпадении прибавляем единицу.\nОстаток 0 означает делимость без остатка. Запусти пример для 10, 9 и 15. Проследи, когда меняется счётчик.'],
      count: ['total = 0\na = int(input())\nb = int(input())\nc = int(input())\nif a % 2 == 0:\n    total = total + 1', 'Допиши проверки для двух остальных чисел. Выведи счётчик один раз после всех проверок.'],
      both: [null, 'Проверь пары 12 и 6, 11 и 7, 12 и 7. Затем измени минимальный класс на восьмой.'],
      either: [null, 'Добавь ещё один город. Проверь, что прежние два города по-прежнему подходят.'],
    },
  },
};

function arrange(item) {
  const { order, changes } = routes[item.number];
  const ids = order.split(' ');
  const original = [...item.cards, ...item.reserve];
  const cards = ids.map((id, i) => {
    const source = original.find(c => c.id === id);
    const [starter, action, explanationText] = changes[id] ?? [];
    return {
      ...source,
      text: (explanationText ?? source.text).replaceAll(' × ', ' · ') + (action ? '\n' + action : ''),
      code: starter ?? source.code,
      solo: i >= ids.length - 2,
    };
  });
  return { ...item, original: item.cards, oldReserve: item.reserve, cards,
    reserve: original.filter(c => !ids.includes(c.id)) };
}

const logo=`<svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true"><path fill="#9c523c" d="M4 12 24 2l20 10v24L24 46 4 36Z"/><path fill="#ffb182" d="M4 12 24 2l20 10-20 11Z"/><path fill="#e88057" d="M4 12 24 23v23L4 36Z"/><path d="M17 18l7 6-7 6m10 1h7" fill="none" stroke="#43281f" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const fileLabel = '<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="#79bdff" d="M6 4Q6 1 12 1t6 3v6H9q-4 0-4 6H2Q0 16 0 11t3-5h9V5H6Z"/><path fill="#ffd476" transform="rotate(180 12 12)" d="M6 4Q6 1 12 1t6 3v6H9q-4 0-4 6H2Q0 16 0 11t3-5h9V5H6Z"/><circle cx="9" cy="3" r="1"/><circle cx="15" cy="21" r="1"/></svg>main.py';
const kind = c => c.solo ? 'Самостоятельная работа' : c.questions || c.cases ? 'Практика' : c.code ? 'Разбор' : 'Теория';

const modules = [
  {
    title: 'Основы программирования',
    lessons: [
      { ...first, number: '01', title: 'Знакомство с Python' },
      { ...second, number: '02', title: 'Параметры вывода и переменные' },
      { ...third, number: '03', title: 'Работа с целыми числами' },
    ],
  },
  {
    title: 'Условный оператор',
    lessons: [{ ...fourth, number: '04', title: 'Ветвление и логические операции' }],
  },
];
for (const group of modules) group.lessons = group.lessons.map(arrange);
const lessons = modules.flatMap(group => group.lessons);
import { execute } from './runner.js';
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./workshop.css?v=4', import.meta.url);
document.head.append(css);
function progressKey(item) {
  return 'sborka.python.senior.' + item.number + '.v1';
}
function load(item) {
  try {
    return JSON.parse((window.sborkaStudy?.storage ?? localStorage).getItem(progressKey(item))) || {};
  } catch {
    return {};
  }
}
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const paths = {
  theory: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  quiz: 'M3 6l1 1 2-3M10 6h11M3 12l1 1 2-3M10 12h11M3 18l1 1 2-3M10 18h11',
  code: 'M4 5l7 7-7 7M13 19h8',
  restart: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  full: 'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
};
function icon(type) {
  return (
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
    paths[type] +
    '"/></svg>'
  );
}
const btn = (action, label, primary = false) =>
  '<button data-do="' + action + '" class="' + (primary ? 'hot' : '') + '">' + label + '</button>';
function highlight(code) {
  return esc(code).replace(
    /(#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:print|input|int|if|else|and|or|not|for|in|with|as|open|range|len|set|continue|break|True|False|\d+)\b)/g,
    (t) =>
      '<span class="' +
      (/^['"]/.test(t) ? 'literal' : t.startsWith('#') ? 'comment' : 'token') +
      '">' +
      t +
      '</span>',
  );
}
function illustrations(items) {
  if (!items) return '';
  return '<div class="lesson-art">' + items.map(([file, alt, label]) => {
    const src = new URL(file, import.meta.url);
    return '<figure><img src="' + src + '" alt="' + esc(alt) + '">' +
      (label ? '<figcaption>' + esc(label) + '</figcaption>' : '') + '</figure>';
  }).join('') + '</div>';
}

function profiles(items) {
  if (!items) return '';
  return '<div class="team-profiles">' + items.map(([name, description]) =>
    '<figure><div class="portrait" aria-hidden="true"></div><figcaption><b>' +
    esc(name) + '</b>' + esc(description) + '</figcaption></figure>'
  ).join('') + '</div>';
}

// Only lesson prose supports __emphasis__ and inline Python in backticks.
// Escape before adding markup. Examples, solutions and student input stay literal.
function prose(text) {
  return esc(text).replace(/__([^\n]+?)__|`([^`\n]+)`/g, (_, term, code) =>
    term ? '<strong>' + term + '</strong>' : '<code>' + code + '</code>',
  );
}

function paragraphs(c) {
  return profiles(c.profiles) + c.text.split('\n').map((line) => {
    const step = line.match(/^(\d+\)) (.+)$/);
    return step
      ? '<p class="instruction"><b>' + step[1] + '</b><span>' + prose(step[2]) + '</span></p>'
      : '<p>' + prose(line) + '</p>';
  }).join('');
}

function truthTable(op) {
  const values = [false, true];
  const unary = op === 'not';
  const columns = unary ? ['a', 'not a'] : ['a', 'b', 'a ' + op + ' b'];
  const rows = values.flatMap(a => unary ? [[a, !a]] :
    values.map(b => [a, b, op === 'and' ? a && b : a || b]));
  return '<table class="truth"><thead><tr>' +
    columns.map(label => '<th scope="col">' + esc(label) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' +
      row.map(value => '<td>' + (value ? 'True' : 'False') + '</td>').join('') +
    '</tr>').join('') + '</tbody></table>';
}

function explanation(part) {
  if (part.truth) return truthTable(part.truth);
  if (typeof part === 'string') return '<p>' + prose(part) + '</p>';
  const input = part.input ? '<b>Ввод</b><pre>' + esc(part.input) + '</pre>' : '';
  return (
    '<div class="sample">' +
    input +
    '<b>Программа</b><pre>' +
    highlight(part.code) +
    '</pre><b>Вывод</b><pre>' +
    esc(part.out) +
    '</pre></div>'
  );
}

function supplement(c, { topics, reading }) {
  const ids = topics[c.id] ?? [c.id];
  const sections = ids.flatMap((id) => reading[id] ?? []);
  if (!sections.length) return '';
  if (reading.startNote && sections.length === 1)
    return '<details class="reading"><summary>Теория к заданию</summary>' +
      sections[0].slice(1).map(explanation).join('') + '</details>';
  const label = topics[c.id] ? 'Теория к заданию' : 'Подробнее о теме';
  return (
    '<details class="reading"><summary>' +
    label +
    '</summary>' +
    sections
      .map(
        ([title, ...parts]) =>
          '<details><summary>' + esc(title) + '</summary>' + parts.map(explanation).join('') + '</details>',
      )
      .join('') +
    '</details>'
  );
}

function editor(c, d, winter) {
  return (
    '<section class="bench"><div class="row"><b>' + (winter ? 'main.py' : fileLabel) + '</b>' +
    (!winter || c.code ? btn('reset', 'Восстановить') : '') +
    '</div><div class="source"><pre aria-hidden="true"></pre><textarea aria-label="Код Python" wrap="off" spellcheck="false" autocapitalize="off">' +
    esc(d.code ?? c.code ?? '') +
    '</textarea></div>' +
    (c.input || c.cases?.[0][0]
      ? '<label>Ввод<textarea class="stdin" rows="3">' +
        esc(d.input ?? c.input ?? c.cases[0][0]) +
        '</textarea></label>'
      : '') +
    '<div class="row">' +
    btn('run', '▷ Запустить', winter && !c.cases) +
    (winter && c.cases ? btn('check', 'Проверить', true) : '') +
    '</div><b>Вывод</b><pre role="status">' +
    esc(winter && d.code === undefined ? (c.output ?? '') : '') +
    '</pre></section>'
  );
}
const startsWithCode = (text) => /^(?:if\s|else:|print\(|#|\w+\s*=)/i.test(text);

function promptText(text) {
  const [prompt, ...lines] = text.split('\n');
  if (lines.length && startsWithCode(lines[0])) {
    return prose(prompt) + '<code class="question-code">' + highlight(lines.join('\n')) + '</code>';
  }
  if (/^(?:print\(|\d+ (?:\*\*|\/\/|%) )/.test(text)) return '<code>' + esc(text) + '</code>';
  return prose(text);
}

function question(q, i, d) {
  const answer = d.answers?.[i],
    checked = d.checked?.[i],
    right = checked && answer === q[2];
  return (
    '<fieldset><legend>' +
    (i + 1) +
    ') ' +
    promptText(q[0]) +
    '</legend>' +
    (q[1] === null
      ? '<input class="short" aria-label="Ответ ' + (i + 1) + '" name="' + i +
        '" autocomplete="off" spellcheck="false" value="' + esc(answer ?? '').replaceAll('"', '&quot;') +
        '"' + (right ? ' disabled' : '') + '>'
      : q[1]
      .map(
        (s, j) =>
          '<label><input type="radio" name="' +
          i +
          '" value="' +
          j +
          '" ' +
          (answer === j ? 'checked ' : '') +
          (right ? 'disabled' : '') +
          '>' +
          (startsWithCode(s) ? '<code>' + esc(s) + '</code>' : esc(s)) +
          '</label>',
      )
      .join('')) +
    '<strong class="' +
    (right ? 'yes' : 'no') +
    '">' +
    (checked ? (right ? 'Верно' : answer == null ? (q[1] ? 'Выбери ответ' : 'Введи ответ') : esc(q[3] || 'Неверно')) : '') +
    '</strong></fieldset>'
  );
}
// The adjacent task text describes the same endpoints for screen readers.
function numberLine(intervals) {
  if (!intervals) return '';
  const endpoints = intervals.flatMap(([a, b]) => [a, b]).filter(n => n !== null);
  const min = Math.min(...endpoints);
  const max = Math.max(...endpoints);
  const x = n => 48 + 232 * (n - min) / (max - min);
  const point = (n, closed) => n === null ? '' :
    '<circle cx="' + x(n) + '" cy="36" r="5" fill="' + (closed ? 'var(--orange)' : 'var(--panel)') +
    '" stroke="var(--orange)" stroke-width="2"/><text x="' + x(n) + '" y="61">' + n + '</text>';
  return '<svg class="intervals" viewBox="0 0 336 70" aria-hidden="true">' +
    '<path d="M6 36H330l-8 -5m8 5-8 5" stroke="currentColor" fill="none" stroke-width="2"/>' +
    intervals.map(([a, b, left, right]) => {
      const start = a === null ? 6 : x(a);
      const end = b === null ? 315 : x(b);
      return '<rect x="' + start + '" y="12" width="' + (end - start) +
        '" height="24" fill="var(--orange)" fill-opacity=".26" stroke="var(--orange)"/>' +
        point(a, left) + point(b, right);
    }).join('') + '</svg>';
}

function task(c) {
  const [input, output] = c.cases[0];
  return (
    paragraphs(c) +
    numberLine(c.intervals) +
    (c.diagram ? '<img class="task-diagram" src="' + new URL(c.diagram[0], import.meta.url) +
      '" alt="' + esc(c.diagram[1]) + '">' : '') +
    '<h3>Входные данные</h3>' +
    prose(c.format) +
    '<h3>Выходные данные</h3>' +
    prose(c.result) +
    (!input && c.cases.length === 1 ? '' : '<h3>Пример</h3><div class="example">' +
    (input ? '<div>Ввод<pre>' + esc(input) + '</pre></div>' : '') +
    '<div>Вывод<pre>' +
    esc(output) +
    '</pre></div></div>')
  );
}
export function mount(root, standalone) {
  root.dataset.ready = 'true';
  let data = {},
    index = -1,
    stop,
    card,
    d;
  let active, lesson, reserve, cards;
  function select(item) {
    active = item;
    lesson = item.cards;
    reserve = item.reserve;
    cards = lesson;
    data = load(item);
    if (!standalone && !data.byId) {
      const current = item.original[data.last]?.id;
      const extra = item.oldReserve[data.lastReserve]?.id;
      data.last = Math.max(0, lesson.findIndex(c => c.id === current));
      data.lastReserve = Math.max(0, reserve.findIndex(c => c.id === extra));
      data.byId = {};
    }
    if (standalone && !data.winterOrder) {
      if (data.last === 9 || data.last === 10) data.last = 19 - data.last;
      data.winterOrder = 2;
    }
  }
  const get = (s) => root.querySelector(s);
  const done = (c) => data[c.id]?.done;
  const count = () => cards.filter(done).length;
  const save = () => {
    try {
      (window.sborkaStudy?.storage ?? localStorage).setItem(progressKey(active), JSON.stringify(data));
    } catch {
      get('.warning').textContent = 'Браузер не сохраняет прогресс.';
    }
  };
  const notes = btn('notes', 'Конспект');
  function extraControls(item, progress) {
    const label = item ? 'Доп. задания (' + item.reserve.filter((c) => progress[c.id]?.done).length + ' из ' + item.reserve.length + ')' : 'Доп. задания';
    return (
      '<div class="row">' +
      (!item && cards === reserve ? btn('resume', 'К уроку') : btn('reserve', label)) +
      '</div>'
    );
  }
  function position(list, key) {
    const id = data.byId?.[key];
    return id ? Math.max(0, list.findIndex(c => c.id === id)) : data[key] ?? 0;
  }
  const state = c => done(c) ? '✓ Выполнено' : data[c.id] ? 'Начато' : 'Не начато';
  function footer() {
    if (standalone || !get('.foot') || !get('article h2')) return;
    const pending = !d.done && (card.questions || card.cases);
    get('.foot').innerHTML = (index ? btn('prev', '← Назад') : '') +
      (pending ? btn('next', 'Пропустить') + btn(card.questions ? 'grade' : 'check', 'Проверить', true) :
        btn('next', index === cards.length - 1 ? 'Итоги →' : 'Далее →', true));
  }
  function navigation() {
    if (!standalone) {
      get('.steps').innerHTML = cards.map((c, i) => {
        const label = esc((i + 1) + '. ' + kind(c) + '. ' + c.title + '. ' + state(c)).replaceAll('"', '&quot;');
        return '<button data-do="' + i + '" title="' + label + '" aria-label="' + label +
          '" data-kind="' + kind(c) + '" class="' + (done(c) ? 'done' : data[c.id] ? 'seen' : '') +
          '" ' + (i === index ? 'aria-current="step"' : '') + '></button>';
      }).join('');
      footer();
    } else get('.steps').innerHTML = cards
      .map(
        (c, i) =>
          '<button data-do="' +
          i +
          '" title="' +
          (i + 1) +
          '. ' +
          c.title +
          '" aria-label="' +
          (i + 1) +
          '. ' +
          c.title +
          (done(c) ? ', выполнено' : '') +
          '" class="' +
          (done(c) ? 'done' : data[c.id] ? 'seen' : '') +
          '" ' +
          (i === index ? 'aria-current="step"' : '') +
          '>' +
          (standalone ? (i + 1) + (done(c) ? ' ✓' : '') : icon(c.questions ? 'quiz' : c.cases ? 'code' : 'theory')) +
          '</button>',
      )
      .join('');
    const current = get('.steps [aria-current]');
    const strip = get('.steps');
    strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + 20;
    const jobs = cards.filter(c => c.cases || c.questions);
    get('.progress').textContent = standalone ? 'Решено ' + jobs.filter(done).length + ' из ' + jobs.length : 'Выполнено ' + count() + ' из ' + cards.length;
  }
  function updateFullscreenLabel() {
    const button = get('[data-do="full"]');
    if (!button) return;
    button.title = document.fullscreenElement === root || root.classList.contains('expanded') ? 'Свернуть' : 'На весь экран';
    button.setAttribute('aria-label', button.title);
  }
  document.addEventListener('fullscreenchange', updateFullscreenLabel);
  function draw(i) {
    stop?.();
    index = i;
    root.classList.toggle('guided', !standalone && i >= 0);
    if (i < 0) root.classList.remove('expanded');
    root.innerHTML =
      '<div class="warning"></div><dialog><div class="row"><b>Конспект</b>' +
      btn('close', 'Закрыть') +
      '</div><div class="notes-body"></div></dialog><div class="panel"></div>';
    const panel = get('.panel');
    if (i < 0) {
      function lessonRow(item) {
        const n = lessons.indexOf(item);
        const progress = load(item);
        const completed = item.cards.filter((c) => progress[c.id]?.done).length;
        return (
          '<div class="row lesson" data-lesson="' + n + '"><b>' + item.number + '　' + item.title +
          '</b><span>' + completed + ' из ' + item.cards.length + '</span>' +
          '<div class="lesson-actions">' + btn('resume', 'Открыть урок', true) + notes + extraControls(item, progress) + '</div>' + '</div>'
        );
      }
      panel.innerHTML =
        '<h1>Практикум по Python</h1>' +
        modules.map(group =>
          '<details open><summary>' + esc(group.title) + '</summary>' +
          group.lessons.map(lessonRow).join('') + '</details>'
        ).join('');
      return;
    }
    card = cards[i];
    if (!standalone) (data.byId ??= {})[cards === reserve ? 'lastReserve' : 'last'] = card.id;
    d = data[card.id] ??= {};
    if (cards === reserve) data.lastReserve = i;
    else data.last = i;
    if (standalone && !card.questions && !card.cases) d.done = true;
    save();
    panel.innerHTML =
      '<div class="row bar">' +
      btn('back', standalone ? '← К урокам' : '← К курсу') +
      (cards === reserve ? '<b>Доп</b>' : '<b>' + (standalone ? '❄ ' : logo + active.number + ' ') + active.title + '</b>') +
      (standalone ? extraControls() + notes : btn('contents', 'Содержание')) +
      '<button data-do="full" aria-label="На весь экран" title="На весь экран">' +
      icon('full') +
      '</button></div>' + '<div class="steps"></div><div class="row meta"><span>' + (standalone ? 'Карточка ' : kind(card) + ', шаг ') +
      (i + 1) +
      ' из ' +
      cards.length +
      '</span><span class="progress"></span></div><article><section><h2>' +
      card.title +
      '</h2>' +
      (!card.solo && (card.questions || card.cases) ? supplement(card, active) : '') +
      (card.questions
        ? card.questions.map((q, n) => question(q, n, d)).join('') + (standalone ? btn('grade', 'Проверить', true) : '')
        : card.cases
          ? task(card)
          : paragraphs(card) + (standalone?.diagram?.(card.id) ?? '') + supplement(card, active)) +
      '</section>' +
      (card.cases || card.code ? editor(card, d, standalone) : illustrations(card.illustrations)) +
      '</article><div class="row foot">' +
      (i ? btn('prev', '← Назад') : '') +
      btn('next', i === cards.length - 1 ? (standalone ? 'Итоги →' : 'К курсу →') : 'Далее →', !card.questions && !card.cases) +
      '</div>';
    if (standalone) panel.insertAdjacentHTML('beforeend', '<details class="lesson-settings"><summary>Настройки урока</summary>' +
      btn('restart', 'Сбросить прогресс урока') + '</details>');
    updateFullscreenLabel();
    navigation();
    const area = get('.source textarea');
    if (area) {
      const pre = get('.source pre');
      const sync = () => {
        pre.scrollTop = area.scrollTop;
        pre.scrollLeft = area.scrollLeft;
      };
      const paint = () => {
        pre.innerHTML =
          area.value
            .split('\n')
            .map((line, i) => '<i>' + (i + 1) + '</i>' + highlight(line))
            .join('\n') + ' ';
        sync();
      };
      area.onscroll = sync;
      {
        if (!standalone) {
          const mark = () => {
            const line = area.value.slice(0, area.selectionStart).split('\n').length - 1;
            pre.querySelector('.current')?.classList.remove('current');
            pre.querySelectorAll('i')[line]?.classList.add('current');
          };
          for (const event of ['keyup', 'click', 'input', 'select', 'focus']) area.addEventListener(event, mark);
          get('[data-do=run]').title = 'Ctrl + Enter';
        }
        area.rows = Math.max(5, (card.code || '').split('\n').length);
        const input = get('.stdin');
        if (input) input.rows = Math.min(5, input.value.split('\n').length);
        area.onkeydown = e => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          if (e.ctrlKey || e.metaKey) return run(false);
          const line = area.value.slice(0, area.selectionStart).split('\n').pop();
          const indent = line.match(/^\s*/)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
          area.setRangeText('\n' + indent, area.selectionStart, area.selectionEnd, 'end');
          area.dispatchEvent(new Event('input'));
        };
      }
      area.oninput = () => {
        if (card.cases && d.done) {
          d.done = false;
          navigation();
        }
        d.code = area.value;
        paint();
        if (!standalone) area.dispatchEvent(new Event('select'));
        clearOutput();
        save();
      };
      paint();
      if (get('.stdin'))
        get('.stdin').oninput = (e) => {
          d.input = e.target.value;
          clearOutput();
          save();
        };
    }
  }
  function clearOutput() {
    stop?.();
    get('[role=status]').textContent = '';
  }
  function run(check) {
    clearOutput();
    const out = get('[role=status]'),
      source = get('.source textarea').value;
    out.className = '';
    if (!source.trim()) {
      out.textContent = 'Введи программу.';
      return;
    }
    out.textContent = 'Загрузка Python…';
    const checkId = active.number + ':' + card.id;
    const inputs = check ? card.cases.map(([s]) => s) : [get('.stdin')?.value ?? ''];
    stop = execute(
      source,
      inputs.map((s) => (s ? s + '\n' : '')),
      (r) => {
        if (r.loading || r.running) return;
        if (r.error) {
          out.textContent = r.error;
          return;
        }
        if (check) window.sborkaStudy?.record('python',checkId,source,r.results.length===card.cases.length &&
          r.results.every((res,n)=>!res.kind && !res.missingParameter && res.output.replace(/\n$/, '') === card.cases[n][1]));
        out.className = 'no';
        for (const [n, res] of r.results.entries()) {
          if (res.kind) {
            const guidance = {
              SyntaxError: 'Проверь скобки, кавычки и двоеточия в этой и предыдущей строках.',
              NameError: 'Проверь имя переменной, регистр букв и порядок команд.',
              TypeError: 'Сверь типы значений в выражении. input() возвращает строку.',
              ValueError: 'Проверь формат введённого значения.',
              EOFError: 'Проверь, хватает ли строк в поле ввода для всех вызовов input().',
              ZeroDivisionError: 'Проверь делитель. На ноль делить нельзя.',
            };
            const detail = res.kind === 'TabError'
              ? 'В отступах смешаны пробелы и табуляция. Используй только пробелы.'
              : res.kind === 'IndentationError'
                ? 'Проверь отступы. Внутри блока добавь четыре пробела, а после блока вернись к прежнему отступу.'
                : guidance[res.kind] ?? res.detail;
            out.textContent = 'Ошибка в строке ' + res.line + ' (' + res.kind + ')\n' + detail;
            return;
          }
          if (!check) {
            out.className = '';
            out.textContent = res.output || 'Нет вывода';
            return;
          }
          if (res.output.replace(/\n$/, '') !== card.cases[n][1]) {
            out.textContent = 'Неверный вывод на тесте ' + (n + 1) + (!card.solo && card.cases[n][2] ? '\n' + card.cases[n][2] : '');
            return;
          }
        }
        if (r.results.some((res) => res.missingParameter)) {
          out.textContent = 'Вывод верный. Используй параметр ' + card.parameter + ' в print().';
          return;
        }
        out.className = 'yes';
        out.textContent = card.cases.length === 1 ? 'Вывод совпадает с образцом.' : 'Верно! Пройдены все тесты.';
        d.done = true;
        save();
        navigation();
      },
      check ? card.parameter : null,
    );
  }
  function move(i) {
    if (get('dialog').open) get('dialog').close();
    if (!standalone && i >= cards.length) {
      stop?.();
      const jobs = cards.filter(c => c.cases || c.questions);
      const left = cards.filter(c => !done(c));
      get('article').innerHTML = '<section><h2>Итоги' + (cards === reserve ? ' дополнительных заданий' : ' урока') +
        '</h2><p>Решено заданий ' + jobs.filter(done).length + ' из ' + jobs.length + '</p>' +
        (left.length ? '<h3>Осталось пройти</h3>' + left.map(c => btn(cards.indexOf(c), esc(c.title))).join(' ') :
          '<p>Все шаги завершены.</p>') + '</section>';
      get('.foot').innerHTML = btn(index, '← Назад') + extraControls() + btn('back', 'К курсу', true);
      get('.meta span').textContent = 'Итоги';
      get('.steps [aria-current]')?.removeAttribute('aria-current');
      root.scrollTop = 0;
      if (!document.fullscreenElement) window.scrollTo(0, 0);
      return;
    }
    if (standalone && i >= cards.length) {
      stop?.();
      const jobs = cards.filter(c => c.cases || c.questions);
      const left = jobs.filter(c => !done(c));
      get('article').innerHTML = '<section><h2>' +
        (left.length ? 'Осталось заданий – ' + left.length : cards === reserve ? 'Все огни зажглись!' : 'Почта отправлена. С Новым годом!') +
        '</h2><p>Решено заданий – ' + jobs.filter(done).length + ' из ' + jobs.length + '</p>' +
        (cards === lesson ? '<p>Просмотрено разборов – ' + cards.filter(c => !jobs.includes(c) && done(c)).length + ' из 4</p>' : '') +
        left.map(c => btn(cards.indexOf(c), c.title)).join(' ') + '</section>';
      get('.foot').innerHTML = btn(index, '← Назад') + btn(cards === reserve ? 'resume' : 'back', cards === reserve ? 'К уроку' : 'К урокам', true);
      root.scrollTop = 0;
      if (!document.fullscreenElement) window.scrollTo(0,0);
      return;
    }
    if (i >= cards.length) i = -1;
    if (i < 0 && document.fullscreenElement === root) document.exitFullscreen();
    if (standalone && i < 0) {
      location.hash = standalone.back;
      return;
    }
    draw(i);
    root.scrollTop = 0;
    if (!document.fullscreenElement) window.scrollTo(0, 0);
  }
  function advance() {
    if (!card.questions && !card.cases) {
      d.done = true;
      save();
      if (!standalone) navigation();
    }
    move(index + 1);
  }
  root.oninput = (e) => {
    if (!e.target.matches('fieldset input')) return;
    const n = e.target.name;
    (d.answers ??= {})[n] = e.target.type === 'radio' ? Number(e.target.value) : e.target.value || undefined;
    if (!standalone && d.done) { d.done = false; navigation(); }
    (d.checked ??= {})[n] = false;
    e.target.closest('fieldset').querySelector('strong').textContent = '';
    save();
  };
  root.onclick = (e) => {
    const action = e.target.closest('button')?.dataset.do;
    if (!action) return;
    const row = e.target.closest('[data-lesson]');
    if (row) select(lessons[row.dataset.lesson]);
    switch (action) {
      case 'restart':
        if (
          !confirm(
            'Сбросить прогресс урока «' + active.title + '»? Ответы, код и результаты урока и раздела «Доп» будут сброшены. История проверок в кабинете останется. Отменить сброс нельзя.',
          )
        )
          return;
        try {
          (window.sborkaStudy?.storage ?? localStorage).removeItem(progressKey(active));
        } catch {
          get('.warning').textContent = 'Не удалось удалить сохранённые данные. Проверь настройки браузера.';
          return;
        }
        data = standalone ? { winterOrder: 2 } : {};
        cards = lesson;
        move(standalone ? 0 : -1);
        break;
      case 'reserve':
        cards = reserve;
        move(position(reserve, 'lastReserve'));
        break;
      case 'resume':
        cards = lesson;
        move(position(lesson, 'last'));
        break;
      case 'back':
        move(-1);
        break;
      case 'prev':
        move(index - 1);
        break;
      case 'next':
        advance();
        break;
      case 'grade':
        if (standalone && d.answers) {
          for (const key of Object.keys(d.answers)) {
            const v = d.answers[key];
            if (typeof v === 'string') d.answers[key] = v.trim().replace(/\s+/g,' ') || undefined;
          }
        }
        card.questions.forEach((q,n)=>{
          const value = d.answers?.[n];
          window.sborkaStudy?.record('python',active.number+':'+card.id+':'+(n+1), q[1]?.[value] ?? value, value===q[2]);
        });
        d.checked = card.questions.map(() => true);
        d.done = card.questions.every((q, n) => d.answers?.[n] === q[2]);
        save();
        draw(index);
        break;
      case 'run':
      case 'check':
        run(action === 'check');
        break;
      case 'reset':
        if ((d.code !== undefined || d.input !== undefined) &&
            !confirm('Вернуть исходный код и ввод этой карточки? Правки будут потеряны.')) return;
        if (card.cases) d.done = false;
        delete d.code;
        delete d.input;
        draw(index);
        break;
      case 'full':
        if (!standalone) {
          const expand = () => {
            if (!root.isConnected || index < 0) return;
            root.classList.toggle('expanded');
            updateFullscreenLabel();
          };
          if (document.fullscreenElement === root) document.exitFullscreen();
          else if (root.classList.contains('expanded') || !document.fullscreenEnabled || !root.requestFullscreen) expand();
          else root.requestFullscreen().catch(expand);
          break;
        }
        if (document.fullscreenElement === root) document.exitFullscreen();
        else if (!document.fullscreenEnabled || !root.requestFullscreen) get('.warning').textContent = 'Полный экран недоступен.';
        else root.requestFullscreen().catch(() => (get('.warning').textContent = 'Полный экран недоступен.'));
        break;
      case 'contents': {
        const dialog = get('dialog');
        delete dialog.dataset.notesFor;
        dialog.querySelector('b').textContent = 'Содержание';
        dialog.querySelector('.notes-body').innerHTML =
          '<div class="row">' + notes + extraControls() + btn('restart', 'Сбросить прогресс') + '</div>' +
          cards.map((c, i) => btn(i, (i + 1) + '. ' + esc(c.title) +
            '<small>' + kind(c) + ', ' + state(c) + '</small>')).join('') + btn(cards.length, 'Итоги');
        dialog.showModal();
        dialog.scrollTop = 0;
        break;
      }
      case 'notes': {
        const dialog = get('dialog');
        if (dialog.dataset.notesFor !== active.number) {
          dialog.querySelector('b').textContent = 'Конспект';
          dialog.dataset.notesFor = active.number;
          dialog.querySelector('.notes-body').innerHTML = (active.original ?? lesson)
            .filter((c) => !c.questions && !c.cases)
            .map(
              (c) =>
                '<h3>' + c.title + '</h3>' + paragraphs(c) +
                (c.code ? '<pre>' + highlight(c.code) + '</pre>' : '') +
                supplement(c, active),
            )
            .join('');
          dialog.scrollTop = 0;
        }
        if (!dialog.open) dialog.showModal();
        break;
      }
      case 'close':
        get('dialog').close();
        break;
      default:
        if (/^\d+$/.test(action)) move(Number(action));
    }
  };
  function keys(e) {
    if (e.key === 'Escape' && root.classList.contains('expanded') && !get('dialog').open) {
      root.classList.remove('expanded');
      updateFullscreenLabel();
      return;
    }
    if (e.key === 'Escape' && document.fullscreenElement === root && !get('dialog').open) {
      document.exitFullscreen();
      return;
    }
    if (
      index < 0 ||
      get('dialog').open ||
      e.target.closest('input,textarea,[contenteditable]') ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey
    )
      return;
    if (!standalone && !get('.steps [aria-current]')) {
      if (e.key === 'ArrowLeft') move(index);
      return;
    }
    if (e.key === 'ArrowRight' && index < cards.length - 1) advance();
    if (e.key === 'ArrowLeft' && index > 0) move(get('article h2').textContent === card.title ? index - 1 : index);
  }
  if (standalone) {
    select(standalone);
    if (!document.querySelector('link[data-winter]')) {
      const sheet = document.createElement('link');
      sheet.dataset.winter = '1';
      sheet.rel = 'stylesheet';
      sheet.href = new URL('./winter.css', import.meta.url);
      document.head.append(sheet);
    }
  }
  draw(standalone ? data.last ?? 0 : -1);
  document.addEventListener('keydown', keys);
  return () => {
    stop?.();
    document.removeEventListener('keydown', keys);
    document.removeEventListener('fullscreenchange', updateFullscreenLabel);
  };
}
