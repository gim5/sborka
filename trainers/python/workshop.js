import * as first from './first-lesson.js';
import * as second from './second-lesson.js';
import * as third from './third-lesson.js';
import * as fourth from './fourth-lesson.js';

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
const lessons = modules.flatMap(group => group.lessons);
import { execute } from './runner.js';
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./workshop.css', import.meta.url);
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
    /(#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:print|input|int|if|else|and|or|not|True|False|\d+)\b)/g,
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

function editor(c, d) {
  return (
    '<section class="bench"><div class="row"><b>Python</b>' +
    (c.code ? btn('reset', 'Сбросить') : '') +
    '</div><div class="source"><pre aria-hidden="true"></pre><textarea aria-label="Код Python" wrap="off" spellcheck="false" autocapitalize="off">' +
    esc(d.code ?? c.code ?? '') +
    '</textarea></div>' +
    (c.input || c.cases?.[0][0]
      ? '<label>Ввод<textarea class="stdin" rows="3">' +
        esc(d.input ?? c.input ?? c.cases[0][0]) +
        '</textarea></label>'
      : '') +
    '<div class="row">' +
    btn('run', '▷ Запустить', !c.cases) +
    (c.cases ? btn('check', 'Проверить', true) : '') +
    '</div><b>Вывод</b><pre role="status">' +
    esc(d.code === undefined ? (c.output ?? '') : '') +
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
    '<h3>Пример</h3><div class="example">' +
    (input ? '<div>Ввод<pre>' + esc(input) + '</pre></div>' : '') +
    '<div>Вывод<pre>' +
    esc(output) +
    '</pre></div></div>'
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
    const label = item ? 'Доп (' + item.reserve.filter((c) => progress[c.id]?.done).length + ' из ' + item.reserve.length + ')' : 'Доп';
    return (
      '<div class="row">' +
      (!item && cards === reserve ? btn('resume', 'К уроку') : btn('reserve', label)) +
      '<button data-do="restart" aria-label="Сбросить прогресс урока" title="Сбросить прогресс урока">' +
      icon('restart') +
      '</button></div>'
    );
  }
  function navigation() {
    get('.steps').innerHTML = cards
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
          icon(c.questions ? 'quiz' : c.cases ? 'code' : 'theory') +
          '</button>',
      )
      .join('');
    if (standalone) {
      const lights = get('.winter-lights');
      lights.replaceChildren(...cards.map(c => {
        const bulb = document.createElement('i');
        bulb.classList.toggle('lit', Boolean(done(c)));
        return bulb;
      }));
      if (count() === cards.length) lights.append(cards === reserve ? 'Все огни зажглись!' : 'Почта отправлена. С Новым годом!');
    }
    const current = get('[aria-current]');
    const strip = get('.steps');
    strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + 20;
    get('.progress').textContent = 'Выполнено ' + count() + ' из ' + cards.length;
  }
  function updateFullscreenLabel() {
    const button = get('[data-do="full"]');
    if (!button) return;
    button.title = document.fullscreenElement === root ? 'Свернуть' : 'На весь экран';
    button.setAttribute('aria-label', button.title);
  }
  document.addEventListener('fullscreenchange', updateFullscreenLabel);
  function draw(i) {
    stop?.();
    index = i;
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
          btn('resume', 'Урок', true) + extraControls(item, progress) + notes + '</div>'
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
    d = data[card.id] ??= {};
    if (cards === reserve) data.lastReserve = i;
    else data.last = i;
    save();
    panel.innerHTML =
      '<div class="row bar">' +
      btn('back', standalone ? '← К урокам' : '← К курсу') +
      (cards === reserve ? '<b>Доп</b>' : '<b>' + (standalone ? '❄ ' : active.number + '　') + active.title + '</b>') +
      extraControls() +
      notes +
      '<button data-do="full" aria-label="На весь экран" title="На весь экран">' +
      icon('full') +
      '</button></div>' + (standalone ? '<div class="winter-lights" aria-live="polite"></div>' : '') + '<div class="steps"></div><div class="row meta"><span>Карточка ' +
      (i + 1) +
      ' из ' +
      cards.length +
      '</span><span class="progress"></span></div><article><section><h2>' +
      card.title +
      '</h2>' +
      (card.questions || card.cases ? supplement(card, active) : '') +
      (card.questions
        ? card.questions.map((q, n) => question(q, n, d)).join('') + btn('grade', 'Проверить', true)
        : card.cases
          ? task(card)
          : paragraphs(card) + supplement(card, active)) +
      '</section>' +
      (card.cases || card.code ? editor(card, d) : illustrations(card.illustrations)) +
      '</article><div class="row foot">' +
      (i ? btn('prev', '← Назад') : '') +
      btn('next', i === cards.length - 1 ? (standalone ? 'К урокам →' : 'К курсу →') : 'Далее →', !card.questions && !card.cases) +
      '</div>';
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
      area.oninput = () => {
        d.code = area.value;
        paint();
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
            const detail = res.kind === 'TabError'
              ? 'В отступах смешаны пробелы и табуляция. Используй только пробелы.'
              : res.kind === 'IndentationError'
                ? 'Проверь отступы. Внутри блока добавь четыре пробела, а после блока вернись к прежнему отступу.'
                : res.detail;
            out.textContent = 'Ошибка в строке ' + res.line + ' (' + res.kind + ')\n' + detail;
            return;
          }
          if (!check) {
            out.className = '';
            out.textContent = res.output || 'Нет вывода';
            return;
          }
          if (res.output.replace(/\n$/, '') !== card.cases[n][1]) {
            out.textContent = 'Неверный вывод на тесте ' + (n + 1) + (card.cases[n][2] ? '\n' + card.cases[n][2] : '');
            return;
          }
        }
        if (r.results.some((res) => res.missingParameter)) {
          out.textContent = 'Вывод верный. Используй параметр ' + card.parameter + ' в print().';
          return;
        }
        out.className = 'yes';
        out.textContent = 'Верно! Пройдены все тесты.';
        d.done = true;
        save();
        navigation();
      },
      check ? card.parameter : null,
    );
  }
  function move(i) {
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
    }
    move(index + 1);
  }
  root.oninput = (e) => {
    if (!e.target.matches('fieldset input')) return;
    const n = e.target.name;
    (d.answers ??= {})[n] = e.target.type === 'radio' ? Number(e.target.value) : e.target.value || undefined;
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
        data = {};
        cards = lesson;
        move(standalone ? 0 : -1);
        break;
      case 'reserve':
        cards = reserve;
        move(data.lastReserve ?? 0);
        break;
      case 'resume':
        cards = lesson;
        move(data.last ?? 0);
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
        delete d.code;
        delete d.input;
        draw(index);
        break;
      case 'full':
        if (document.fullscreenElement === root) document.exitFullscreen();
        else if (!document.fullscreenEnabled || !root.requestFullscreen) get('.warning').textContent = 'Полный экран недоступен.';
        else root.requestFullscreen().catch(() => (get('.warning').textContent = 'Полный экран недоступен.'));
        break;
      case 'notes': {
        const dialog = get('dialog');
        if (dialog.dataset.notesFor !== active.number) {
          dialog.dataset.notesFor = active.number;
          dialog.querySelector('.notes-body').innerHTML = lesson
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
        dialog.showModal();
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
    if (e.key === 'ArrowRight' && index < cards.length - 1) advance();
    if (e.key === 'ArrowLeft' && index > 0) move(index - 1);
  }
  if (standalone) select(standalone);
  draw(standalone ? data.last ?? 0 : -1);
  document.addEventListener('keydown', keys);
  return () => {
    stop?.();
    document.removeEventListener('keydown', keys);
    document.removeEventListener('fullscreenchange', updateFullscreenLabel);
  };
}
