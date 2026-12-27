import { execute } from '../python/runner.js';
import { course } from './course.mjs';
import { trace, check } from './geometry.mjs';
import { plot } from './plot.mjs';
import { editor } from './editor.mjs';

const icons = {
  menu: 'M4 6h1m4 0h12M4 12h1m4 0h12M4 18h1m4 0h12',
  full: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  back: 'M19 12H5m7-7-7 7 7 7',
  run: 'M6 4l13 8-13 8z',
  pause: 'M8 5v14M16 5v14',
  stop: 'M5 5h14v14H5z',
  reset: 'M4 10a8 8 0 1 1 2 8M4 4v6h6',
  first: 'M5 5v14M19 5 9 12l10 7z',
  prev: 'M16 5l-7 7 7 7',
  next: 'M8 5l7 7-7 7',
  end: 'M19 5v14M5 5l10 7-10 7z',
  in: 'M5 12h14M12 5v14',
  out: 'M5 12h14',
  home: 'M12 3v3m0 12v3M3 12h3m12 0h3M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0',
  more: 'M5 12h.1m6.9 0h.1m6.9 0h.1',
  close: 'M6 6l12 12M6 18 18 6',
};
const svg = (name) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === 'more' ? 4 : 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const button = (id, label, pic = id, words = '') =>
  `<button class="ui-button secondary ${words ? '' : 'icon-only'}" data-act="${id}" title="${label}" aria-label="${label}">${svg(pic)}${words}</button>`;
const types = ['Теория', 'Разбор', 'Практика', 'Самостоятельная работа', 'Итоги'];
const tones = ['#ffbb8c', '#cdb9ff', '#99d4ff', '#ffd079', '#9fe8c4'];
const previews = fetch(new URL('examples.json', import.meta.url))
  .then((r) => r.json())
  .catch(() => ({}));
let bridge;
function moduleSource() {
  return (bridge ??= fetch(new URL('bridge.py', import.meta.url))
    .then((r) => {
      if (!r.ok) throw Error();
      return r.text();
    })
    .catch(() => {
      bridge = null;
      throw Error('Не удалось загрузить модуль turtle. Повтори запуск.');
    }));
}
function diagnosis({ line, kind, detail }) {
  const messages = {
    NameError: 'Проверь имя и импорт команды.',
    TypeError: 'Проверь количество аргументов и их типы.',
    SyntaxError: 'Проверь скобки и двоеточие.',
    IndentationError: 'Проверь отступы внутри блока.',
    ZeroDivisionError: 'Деление на ноль.',
    ModuleNotFoundError: 'Этот модуль недоступен.',
    Limit: 'Слишком много текста в выводе.',
    ImportError: 'Этой команды нет в учебном модуле.',
    AttributeError: 'Проверь доступные команды модуля.',
  };
  return 'Строка ' + line + '. ' + (messages[kind] || 'Проверь значения в программе.') + ' ' + (detail || '');
}
export function mount(root, bank) {
  const lessons = course(bank),
    last = lessons.findIndex((l) => l.id === 'finish'),
    main = lessons.slice(0, last + 1);
  const hub = window.sborkaStudy,
    logged = !!hub?.active,
    prefix = 'turtle:v6:';
  const $ = (s) => root.querySelector(s),
    act = (id) => $('[data-act="' + id + '"]');
  const get = (key) => {
    try {
      return JSON.parse((logged ? hub.storage : sessionStorage).getItem(key));
    } catch {
      return null;
    }
  };
  let failed = false;
  function put(key, val) {
    try {
      if (!!hub?.active !== logged) return;
      (logged ? hub.storage : sessionStorage).setItem(prefix + key, JSON.stringify(val));
    } catch {
      failed = true;
      if ($('.t6-save')) $('.t6-save').hidden = false;
    }
  }
  const states = lessons.map((l) => {
    const saved = get(prefix + l.id);
    if (saved && typeof saved.code === 'string' && typeof saved.answer === 'string') return saved;
    const old = logged && l.legacy != null && get('turtle:' + l.legacy);
    const migrated = Array.isArray(old) && typeof old[0] === 'string';
    return {
      code: migrated ? 'from turtle import *\n' + old[0] : l.code || '',
      answer: migrated ? String(old[1] ?? '') : '',
      dirty: migrated,
    };
  });
  const previous = get(prefix + 'current');
  let index = lessons.findIndex((l) => l.id === previous);
  if (index < 0) {
    const legacy = logged ? get('turtle:selected') : null;
    const old = Number.isInteger(legacy) ? lessons.findIndex((l) => l.legacy === legacy) : -1;
    index = old >= 0 && states[old].dirty ? old : 0;
  }
  let cleanup = () => {},
    serial = 0;
  const state = (i) =>
    states[i].ok
      ? 'Решено'
      : states[i].attempt
        ? 'Была попытка'
        : states[i].dirty
          ? 'Начато'
          : states[i].seen
            ? 'Просмотрено'
            : 'Не открыто';
  const save = () => put(lessons[index].id, states[index]);
  function list(from, to) {
    return lessons
      .slice(from, to)
      .map(
        (l, j) =>
          `<button data-go="${from + j}" style="--tone:${tones[l.type]}" ${index === from + j ? 'aria-current="step"' : ''}><b>${from + j <= last ? from + j + 1 : ''}</b><span>${l.title}</span><small>${state(from + j)}</small></button>`,
      )
      .join('');
  }
  function exit() {
    if (history.state?.turtleFrom) location.hash = history.state.turtleFrom;
    else location.hash = '#/train';
  }
  function full(on) {
    root.classList.toggle('t6-full', on);
    act('full')?.setAttribute('aria-pressed', String(on));
    if (!on && document.fullscreenElement === root) document.exitFullscreen().catch(() => {});
    if (on) root.requestFullscreen?.().catch(() => {});
  }
  function key(e) {
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape' && root.classList.contains('t6-full')) full(false);
    if (e.altKey && e.code === 'KeyP') {
      e.preventDefault();
      e.stopImmediatePropagation();
      full(!root.classList.contains('t6-full'));
    }
  }
  const fs = () => {
    if (!document.fullscreenElement) full(false);
  };
  document.addEventListener('fullscreenchange', fs);
  document.addEventListener('keydown', key, true);
  function render(i) {
    cleanup();
    cleanup = () => {};
    index = i;
    const l = lessons[i],
      s = states[i],
      extra = i > last,
      task = !!l.goal || l.answer !== undefined;
    s.seen = true;
    save();
    put('current', l.id);
    if (logged && hub.active) hub.remember();
    const bar = () =>
      main
        .map(
          (entry, j) =>
            `<button data-go="${j}" aria-label="${j + 1}. ${entry.title}. ${state(j)}" title="${entry.title} – ${state(j)}" style="--tone:${tones[entry.type]}" class="${states[j].ok ? 'done' : states[j].dirty || states[j].attempt ? 'started' : states[j].seen ? 'seen' : ''}" ${i === j ? 'aria-current="step"' : ''}></button>`,
        )
        .join('');
    const checked = main.filter((q, j) => q.goal || q.answer !== undefined);
    const summary = () =>
      `<p>Решено ${checked.filter((q) => states[lessons.indexOf(q)].ok).length} из ${checked.length}. Самостоятельно – ${main.filter((q, j) => q.type === 3 && states[j].ok).length} из 2.</p><div class="t6-list">${main.map((q, j) => (checked.includes(q) ? list(j, j + 1) : '')).join('')}</div><a class="ui-button" href="#/ege/6">Банк ЕГЭ № 6</a>`;
    root.dataset.kind = l.views ? 'views' : l.exam ? 'exam' : 'work';
    root.style.setProperty('--tone', tones[l.type]);
    root.innerHTML = `
 <div class="t6-top"><button data-act="exit" title="Вернуться в раздел" aria-label="Вернуться в раздел"><img src="class-art/python-turtle.svg" alt="" width="50" height="50"></button><strong>Черепаха</strong><small>ЕГЭ № 6</small><span></span>${button('menu', 'Содержание', 'menu', '<span>Содержание</span>')}${button('full', 'На весь экран')}</div>
 <div class="t6-nav"><div>${bar()}</div><span>${extra ? 'Практика' : i + 1 + ' из ' + main.length}</span></div>
 <div class="t6-save ui-error" ${failed ? '' : 'hidden'}>Не удалось сохранить работу в браузере.</div>
 <div class="t6-title"><b>${types[l.type]}${l.exam ? ' / ' + l.exam.source : ''}</b><h1 tabindex="-1">${l.title}</h1></div>
 ${
   i === last
     ? summary()
     : `<div class="t6-work"><div class="t6-left">
 ${l.exam ? `<details class="t6-condition" ${l.type === 3 ? 'open' : ''}><summary>Условие задания</summary><div>${l.exam.body}</div></details>` : ''}
 <div class="t6-copy">${l.text
   .split('\n')
   .map((p) => '<p>' + p + '</p>')
   .join('')}</div>
 ${l.views ? `<div class="t6-choices">${l.views.map(([title], j) => `<button class="ui-button secondary" data-view="${j}">${title}</button>`).join('')}</div><div class="t6-formula"></div>` : ''}
 ${l.compare ? '<div class="t6-choices"><button class="ui-button secondary" data-repeat="2">2 повтора</button><button class="ui-button secondary" data-repeat="7">7 повторов</button></div>' : ''}
 ${l.views ? '<details class="t6-source"><summary>Программа построения</summary>' : ''}
 <div class="t6-editor">
 <div class="t6-file"><svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="#8fcbef" d="M5 8V5Q5 1 11 1t6 4v5q0 1-2 1H9q-5 0-5 6-4 0-4-5t4-5h8V6H5"/><path fill="#ffd385" transform="rotate(180 12 12)" d="M5 8V5Q5 1 11 1t6 4v5q0 1-2 1H9q-5 0-5 6-4 0-4-5t4-5h8V6H5"/><circle cx="8" cy="4" r="1"/><circle cx="16" cy="20" r="1"/></svg>main.py<span></span>${button('reset', 'Восстановить код')}${button('run', 'Запустить программу (Ctrl + Enter)', 'run', 'Запустить')}</div>
 <div class="t6-code ${l.map ? 'mapped' : ''}" style="--rows:${Math.min(11, Math.max(l.code ? 4 : 8, l.code.split('\n').length))}">
 <div class="t6-nums" aria-hidden="true"></div><div class="t6-mirror" aria-hidden="true"></div>
 <textarea aria-label="Код Python. Для выхода нажми Escape, затем Tab" wrap="off" spellcheck="false" autocapitalize="off" maxlength="16000"></textarea>
 ${l.map ? '<div class="t6-map">' + l.map.map((v, j) => `<button data-row="${j + 1}">${v}</button>`).join('') + '</div>' : ''}</div></div>
 <output class="t6-log"></output>${l.views ? '</details>' : ''}
 ${l.type === 3 ? '' : '<details class="t6-help"><summary>Команды и управление</summary><p>fd, bk – вперёд и назад. lt, rt – влево и вправо. up, down – поднять и опустить перо. goto(x, y), dot, color, pensize, seth, home, ht, st. Импортируй команды из turtle. Положительная переменная k задаёт размер клетки.</p><p>speed, tracer, screensize, setup, delay, update, done, mainloop и exitonclick принимаются для совместимости. Скорость и вид поля задаются на панели. Ctrl + Enter запускает код. Escape, затем Tab выводит фокус из редактора.</p><p>Перетаскивай поле, отмечай узлы нажатием или стрелками и Enter. Повторное нажатие снимает отметку.</p></details>'}
 </div>
 <div class="t6-right">
 <div class="t6-chart"><canvas tabindex="0" aria-label="Координатная плоскость. Стрелки выбирают узел, Enter ставит метку"></canvas>
 <div class="t6-zoom">${button('in', 'Приблизить')}${button('out', 'Отдалить')}${button('home', 'Вписать рисунок')}${button('more', 'Параметры поля')}</div>
 <div class="t6-options" hidden><label><input type="checkbox" data-act="hide"> Скрыть Черепаху</label><label><input type="checkbox" data-act="travel" ${l.travel ? 'checked' : ''}> Путь без пера</label><button class="ui-button secondary" data-act="clear">Убрать метки</button></div>
 </div>
 <div class="t6-read"></div>
 <div class="t6-play">${button('first', 'В начало')}${button('prev', 'Шаг назад')}${button('play', 'Воспроизвести', 'run')}${button('next', 'Шаг вперёд')}${button('end', 'К результату')}<span></span><select class="ui-field" aria-label="Скорость"><option value="900">0,5×</option><option value="450" selected>1×</option><option value="150">3×</option><option value="40">10×</option></select></div>
 <div class="t6-scrub"><input type="range" min="0" max="0" value="0" aria-label="Шаг программы"><span></span></div>
 <details class="t6-history"><summary>Ход программы</summary><ol></ol></details>
 </div></div>`
 }
 <div class="t6-bottom">${button('back', 'Назад', 'back', 'Назад')}<div class="t6-feedback" role="status"></div>${l.answer !== undefined ? '<label>Ответ <input class="ui-field" inputmode="numeric" maxlength="10" autocomplete="off"></label>' : ''}<button class="ui-button" data-act="primary"></button></div>
 <dialog aria-label="Содержание"><div class="t6-file">Содержание<span></span>${button('close', 'Закрыть')}</div><div class="t6-list"></div><a href="#/ege/6">Банк ЕГЭ № 6</a>${logged ? '' : '<button class="ui-button secondary" data-act="wipe">Завершить гостевую работу</button>'}</dialog>`;
    if (l.id === 'dots') root.querySelector('.t6-code').classList.add('dot-example');
    if (l.exam && l.type === 3) {
      const div = $('.t6-condition div');
      const task = document.createElement('div');
      const parts = [...div.children].slice(-2);
      task.append(...parts);
      if (parts.length) {
        const intro = $('.t6-condition');
        intro.open = false;
        intro.querySelector('summary').textContent = 'Исполнитель и команды';
        task.classList.add('t6-original');
        intro.after(task);
        if (matchMedia('(min-width:950px)').matches) {
          const question = task.lastElementChild;
          question.classList.add('t6-question');
          $('.t6-right').prepend(question);
        }
        $('.t6-bottom label').firstChild.textContent = 'Числовой ответ ';
      }
    }
    const dialog = $('dialog'),
      primary = act('primary'),
      feedback = $('.t6-feedback');
    function refresh() {
      primary.textContent =
        extra && (!task || s.ok)
          ? 'Содержание'
          : task && !s.ok
            ? 'Проверить'
            : i === last
              ? 'К урокам Python'
              : i === last - 1
                ? 'Итоги'
                : 'Далее →';
      $('.t6-nav>div').innerHTML = bar();
    }
    refresh();
    function menu() {
      dialog.querySelector('.t6-list').innerHTML =
        list(0, last + 1) + '<h3>Практика и свободное поле</h3>' + list(last + 1, lessons.length);
      dialog.showModal();
      dialog.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
    }
    root.onclick = (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.go !== undefined) {
        dialog.close();
        render(+b.dataset.go);
        return;
      }
      const a = b.dataset.act;
      if (a === 'menu') menu();
      if (a === 'close') dialog.close();
      if (a === 'exit') exit();
      if (a === 'back') extra ? menu() : i ? render(i - 1) : exit();
      if (a === 'full') full(!root.classList.contains('t6-full'));
      if (a === 'wipe') {
        dialog.close();
        confirmStudyChange('Удалить черновики Черепахи в этой вкладке?', 'Завершить', () => {
          for (const q of [...lessons, { id: 'current' }]) sessionStorage.removeItem(prefix + q.id);
          location.reload();
        });
      }
    };
    act('full').setAttribute('aria-pressed', String(root.classList.contains('t6-full')));
    root.scrollTop = 0;
    window.scrollTo(0, 0);
    $('h1').focus({ preventScroll: true });
    if (i === last) {
      primary.onclick = () => (location.hash = '#/class/11/lessons/python');
      return;
    }
    const area = $('textarea'),
      answer = $('.t6-bottom input'),
      log = $('.t6-log'),
      range = $('[type=range]');
    area.value = s.code;
    let frames = trace([1, []]),
      pos = 0,
      raf,
      stop,
      busy = false,
      valid = false,
      active = true;
    const ed = editor(area, $('.t6-mirror'), $('.t6-nums'), () => run(), changed);
    const graph = plot($('canvas'), $('.t6-read'), (f) => {
      ed.light(f.line, true);
      if (l.map)
        for (const b of root.querySelectorAll('[data-row]'))
          b.classList.toggle('hover', +b.dataset.row === f.line);
    });
    const setLog = (text, error = false) => {
      log.classList.toggle('ui-error', error);
      log.textContent = text;
    };
    function pause() {
      cancelAnimationFrame(raf);
      raf = 0;
      act('play').innerHTML = svg('run');
      act('play').setAttribute('aria-label', 'Воспроизвести');
    }
    function cancel() {
      ++serial;
      stop?.();
      stop = null;
      busy = false;
      pause();
      act('run').innerHTML = svg('run') + 'Запустить';
      act('run').setAttribute('aria-label', 'Запустить программу (Ctrl + Enter)');
    }
    cleanup = () => {
      active = false;
      cancel();
      graph.dispose();
    };
    function changed() {
      cancel();
      valid = false;
      s.code = area.value;
      s.dirty = true;
      s.mapOff = s.code !== l.code;
      if (l.goal) {
        s.ok = false;
        s.build = null;
      }
      $('.t6-code').classList.toggle('mapped', !!l.map && !s.mapOff);
      $('.t6-chart').classList.add('stale');
      setLog('Изменения не запущены.');
      feedback.textContent = '';
      save();
      refresh();
    }
    if (s.mapOff) $('.t6-code').classList.remove('mapped');
    function jump(j, t = 1) {
      pos = Math.max(0, Math.min(frames.length - 1, j));
      graph.step(pos, t);
      range.value = pos;
      $('.t6-scrub span').textContent = pos + ' / ' + (frames.length - 1);
    }
    function play() {
      if (raf) {
        pause();
        jump(pos);
        return;
      }
      if (pos === frames.length - 1) jump(0);
      if (frames.length < 2) return;
      act('play').innerHTML = svg('pause');
      act('play').setAttribute('aria-label', 'Пауза');
      let time = performance.now();
      function animate(now) {
        const duration = +$('.t6-play select').value;
        const t = Math.min(1, (now - time) / duration);
        if (t === 1 || !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const j = pos + 1;
          jump(j, t);
          if (t < 1) pos = j - 1;
        }
        if (t === 1) time = now;
        if (pos >= frames.length - 1) pause();
        else raf = requestAnimationFrame(animate);
      }
      raf = requestAnimationFrame(animate);
    }
    function historyList() {
      const ol = $('.t6-history ol');
      ol.replaceChildren();
      for (const f of frames.slice(1, 501)) {
        const li = document.createElement('li');
        li.textContent =
          'Строка ' +
          f.line +
          '   (' +
          f.x.toFixed(2).replace('.', ',') +
          '; ' +
          f.y.toFixed(2).replace('.', ',') +
          ')   ' +
          Math.round(f.a) +
          '°   ' +
          (f.pen ? 'перо внизу' : 'перо поднято');
        ol.append(li);
      }
      if (frames.length > 501) ol.append('Показаны первые 500 команд');
    }
    $('.t6-history').ontoggle = (e) => {
      if (e.target.open) historyList();
    };
    function record() {
      if (answer) s.numeric = Number(s.answer) === l.answer;
      const ok = !l.goal || s.build;
      s.ok = !!(ok && (answer ? s.numeric : true));
      s.attempt = true;
      const msg = [];
      if (l.goal) msg.push(s.build ? 'Построение верное.' : s.issue);

      if (answer) msg.push(s.numeric ? 'Число верное.' : l.hints?.[Number(s.answer)] || 'Ответ неверный.');
      feedback.textContent = msg.join(' ');
      feedback.className = 't6-feedback ' + (s.ok ? 'success' : 'ui-error');
      if (logged && hub.active)
        hub.record(
          'turtle',
          l.id,
          (answer ? 'Ответ ' + s.answer + ' ' + (s.numeric ? '✓' : '×') + '\n' : '') +
            (l.goal ? 'Построение ' + (s.build ? '✓' : '×') + '\n' + s.code : ''),
          s.ok,
        );
      save();
      refresh();
      feedback.scrollIntoView({ block: 'nearest' });
    }
    async function run(test = false, automatic = false, after) {
      cancel();
      const id = serial;
      if (automatic) {
        const cache = await previews;
        if (!active || id !== serial) return;
        if (Object.hasOwn(cache, area.value)) {
          frames = trace(cache[area.value]);
          valid = true;
          graph.set(frames, l);
          range.max = frames.length - 1;
          jump(frames.length - 1);
          if (l.id !== 'dots') area.scrollTop = 0;
          ed.light(0);
          setLog('');
          return;
        }
      }
      busy = true;
      valid = false;
      act('run').innerHTML = svg('stop') + 'Стоп';
      act('run').setAttribute('aria-label', 'Остановить');
      setLog('Запуск Python…');
      function failedRun(msg, line) {
        cancel();
        setLog(msg, true);
        $('.t6-chart').classList.add('stale');
        if (line) ed.light(line, true);
        if (test) {
          s.build = false;
          s.issue = 'Исправь программу.';
          record();
        }
      }
      try {
        const turtle = await moduleSource();
        if (!active || id !== serial) return;
        stop = execute({ turtle, source: area.value }, [''], (data) => {
          if (!active || id !== serial) return;
          if (data.loading || data.running) {
            setLog(data.loading ? 'Загрузка Python, ' + data.loading : 'Выполнение…');
            return;
          }
          if (data.error) return failedRun(data.error);
          const r = data.results[0];
          if (r.kind) return failedRun(diagnosis(r), r.line);
          try {
            frames = trace(r.trace);
            valid = true;
            cancel();
            graph.set(frames, area.value === l.code || l.compare ? l : {});
            $('.t6-chart').classList.remove('stale');
            range.max = frames.length - 1;
            jump(frames.length - 1);
            if ($('.t6-history').open) historyList();
            setLog(r.output || (!range.max || frames.length < 2 ? 'Нет команд рисования.' : ''));
            if (test) {
              s.issue = check(frames, l.goal);
              s.build = !s.issue;
              record();
            }
            if (!automatic && !test && matchMedia('(max-width:760px)').matches)
              $('.t6-right').scrollIntoView({ block: 'nearest' });
            after?.();
          } catch (err) {
            failedRun(err.message);
          }
        });
      } catch (err) {
        if (active && id === serial) failedRun(err.message);
      }
    }
    act('run').onclick = () => {
      if (busy) {
        cancel();
        setLog('Остановлено.');
      } else run();
    };
    act('reset').onclick = () => {
      const reset = () => {
        cancel();
        s.code = l.code;
        s.mapOff = false;
        s.dirty = false;
        s.answer = '';
        s.ok = false;
        s.attempt = false;
        s.build = s.numeric = null;
        save();
        render(i);
      };
      if (s.code !== l.code || s.answer || s.ok)
        confirmStudyChange('Вернуть исходный код и очистить ответ этого шага?', 'Восстановить', reset);
      else reset();
    };
    if (answer) {
      answer.value = s.answer;
      answer.oninput = () => {
        if (busy && l.goal) {
          cancel();
          setLog('Проверка остановлена.');
        }
        s.answer = answer.value;
        s.dirty = true;
        s.numeric = null;
        s.ok = false;
        feedback.textContent = '';
        save();
        refresh();
      };
      answer.onkeydown = (e) => {
        if (e.key === 'Enter') primary.click();
      };
    }
    function next() {
      if (extra) menu();
      else render(i + 1);
    }
    primary.onclick = () => {
      if (!task || s.ok) return next();
      if (answer && !/^\d+$/.test(s.answer.trim())) {
        feedback.textContent = 'Введи целое неотрицательное число.';
        answer.focus();
        return;
      }
      if (l.goal && !valid) return run(true);
      if (l.goal) {
        s.issue = check(frames, l.goal);
        s.build = !s.issue;
      }
      record();
    };
    if (s.ok) {
      feedback.textContent = l.goal
        ? answer
          ? 'Построение и ответ верны.'
          : 'Построение верное.'
        : 'Ответ верный.';
      feedback.classList.add('success');
    }
    for (const id of ['in', 'out', 'home', 'clear', 'hide', 'travel'])
      act(id).onclick = () => graph.control(id);
    act('more').onclick = () => ($('.t6-options').hidden = !$('.t6-options').hidden);
    range.oninput = () => {
      pause();
      jump(+range.value);
    };
    for (const id of ['first', 'prev', 'play', 'next', 'end']) {
      act(id).onclick = () => {
        const move = () => {
          if (l.views) $('.t6-source').open = true;
          if (id === 'play') return play();
          pause();
          jump({ first: 0, prev: pos - 1, next: pos + 1, end: frames.length - 1 }[id]);
        };
        if (!valid && !busy)
          run(false, false, () => {
            jump(0);
            move();
          });
        else if (valid) move();
      };
    }
    for (const b of root.querySelectorAll('[data-row]')) {
      const show = () => {
        const n = +b.dataset.row;
        ed.light(n);
        graph.light(n);
      };
      b.onfocus = b.onmouseenter = b.onclick = show;
      b.onmouseleave = b.onblur = () => graph.light(0);
    }
    area.addEventListener('scroll', () => {
      const map = $('.t6-map');
      if (map) map.scrollTop = area.scrollTop;
    });
    area.onmousemove = (e) => {
      if (!l.map || s.mapOff) return;
      const n = Math.floor((e.offsetY + area.scrollTop) / parseFloat(getComputedStyle(area).lineHeight)) + 1;
      for (const b of root.querySelectorAll('[data-row]')) b.classList.toggle('hover', +b.dataset.row === n);
      graph.light(n);
    };
    area.onmouseleave = () => {
      graph.light(0);
      root.querySelector('.hover')?.classList.remove('hover');
    };
    if (l.map) {
      const focusRow = () => {
        if (s.mapOff) return;
        const line = area.value.slice(0, area.selectionStart).split('\n').length;
        for (const b of root.querySelectorAll('[data-row]'))
          b.classList.toggle('hover', +b.dataset.row === line);
        graph.light(line);
      };
      area.addEventListener('click', focusRow);
      area.addEventListener('keyup', focusRow);
    }
    if (l.views) {
      const views = [...root.querySelectorAll('[data-view]')];
      views.forEach(
        (b, j) =>
          (b.onclick = () => {
            views.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === b)));
            $('.t6-formula').innerHTML = '<b>' + l.views[j][1] + '</b>' + l.views[j][2];
            if (!valid || area.value !== l.code) {
              area.closest('details').open = true;
              setLog('Для разбора восстанови исходную программу.');
              return;
            }
            pause();
            jump(frames.length - 1);
            graph.layer(j);
          }),
      );
      views[0].setAttribute('aria-pressed', 'true');
      $('.t6-formula').innerHTML = '<b>' + l.views[0][1] + '</b>' + l.views[0][2];
    }
    if (l.compare) {
      const buttons = [...root.querySelectorAll('[data-repeat]')];
      buttons.forEach((b) => {
        b.setAttribute('aria-pressed', String(area.value.includes('range(' + b.dataset.repeat + ')')));
        b.onclick = () => {
          const swap = () => {
            area.value = s.code = l.code.replace('range(2)', 'range(' + b.dataset.repeat + ')');
            ed.render();
            save();
            buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === b)));
            run(false, true);
          };
          if (s.code !== l.code && s.code !== l.code.replace('range(2)', 'range(7)'))
            confirmStudyChange('Заменить изменения примером?', 'Заменить', swap);
          else swap();
        };
      });
    }
    if (l.views && s.dirty) $('.t6-source').open = true;
    graph.set(frames, {});
    jump(0);
    if (l.auto && (!s.dirty || (l.compare && s.code === l.code.replace('range(2)', 'range(7)'))))
      run(false, true);
    else if (s.dirty && s.code.trim()) setLog('Черновик сохранён. Запусти код для построения.');
  }
  render(index);
  return () => {
    cleanup();
    document.removeEventListener('keydown', key, true);
    document.removeEventListener('fullscreenchange', fs);
  };
}
