export function mount(host) {
  const root = host.attachShadow({
    mode: 'open'
  });
  root.innerHTML = `
<link rel="stylesheet" href="practice/virtual-pc.css?v=2">
<header class="top">
<h1>Виртуальный компьютер</h1>
<div class="tools">
<progress id="progress" max="6" value="0" aria-label="Выполнено этапов"></progress>
<span id="progressText" aria-live="polite"></span>
<button id="reset" title="Начать заново" aria-label="Начать заново"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg></button>
<button id="full" title="На весь экран" aria-label="На весь экран"><svg viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg></button>
</div></header>
<div class="switch" role="group" aria-label="Режим работы">
<button id="instructions" aria-pressed="true">Задания</button>
<button id="computer" aria-pressed="false">Компьютер</button>
</div>
<main class="layout" id="workspace">
<details id="pcTask"><summary>Задание</summary><ul></ul></details>
<section class="desktop" id="desktop" aria-label="Учебный рабочий стол">
<div class="shortcuts" id="shortcuts">
</div>
<div class="wall" aria-hidden="true">
</div>
<div class="start-menu" id="startMenu" hidden>
<h3>Приложения</h3>
<div id="startApps">
</div>
</div>
<div class="boot" id="boot" hidden>
<div>
<h2>Операционная система не загружена</h2>
<p>Аппаратные устройства есть. В этой модели обычные приложения пока недоступны.</p>
<button id="tryWithout">Попробовать открыть редактор</button>
<button id="bootOS">Загрузить ОС</button>
<div class="status" id="bootStatus" aria-live="polite">
</div>
</div>
</div>
<div class="taskbar">
<button class="start" id="start">
<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
<path d="M1 1h8v8H1zm10 0h8v8h-8zM1 11h8v8H1zm10 0h8v8h-8z"/>
</svg>Пуск</button>
<div class="tasks-open" id="running">
</div>
<div class="clock" id="clock">
</div>
</div>
</section>
<aside class="guide">
<div class="guidehead">Этапы работы</div>
<nav id="steps" class="step-dots" aria-label="Этапы работы">
</nav>
<div id="guideBody">
</div>
<div class="guide-actions">
<button id="prev">Назад</button>
<button class="primary" id="next">Далее</button>
</div>
</aside>
</main>
`;
  const $ = id => root.getElementById(id),
    E = (tag, cls) => {
      let e = document.createElement(tag);
      if (cls) e.className = cls;
      return e;
    };
  function switchView(computer) {
    $('workspace').classList.toggle('computing', computer);
    $('instructions').setAttribute('aria-pressed', String(!computer));
    $('computer').setAttribute('aria-pressed', String(computer));
  }
  $('instructions').onclick = () => switchView(false);
  $('computer').onclick = () => switchView(true);
  $('full').hidden = !document.fullscreenEnabled;
  $('full').onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();else await host.requestFullscreen();
  };
  host.onfullscreenchange = () => {
    const label = document.fullscreenElement ? 'Выйти из полноэкранного режима' : 'На весь экран';
    $('full').title = label;
    $('full').setAttribute('aria-label', label);
  };
  const apps = {
    system: {
      name: 'Система',
      color: '#635ec5',
      path: '<circle cx="12" cy="12" r="3"/><path d="M10 3h4l.6 2.5 2 .9 2.3-1.3 2 3.5-2 1.8v2.8l2 1.8-2 3.5-2.3-1.3-2 .9L14 21h-4l-.6-2.4-2-.9-2.3 1.3-2-3.5 2-1.8v-2.8l-2-1.8 2-3.5L7.4 7l2-.9z"/>'
    },
    files: {
      name: 'Проводник',
      color: '#e88922',
      path: '<path d="M3 7V5h7l2 2h9v12H3z"/><path d="M3 10h18"/>'
    },
    text: {
      name: 'Текстовый редактор',
      color: '#307cdf',
      path: '<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h8"/>'
    },
    calc: {
      name: 'Калькулятор',
      color: '#13817f',
      path: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h1m6 0h1m-8 4h1m6 0h1m-8 3h1m6 0h1"/>'
    },
    paint: {
      name: 'Графический редактор',
      color: '#db537d',
      path: '<path d="M12 3a9 9 0 0 0 0 18h2a2 2 0 0 0 1-3.8 2 2 0 0 1 1-3.8h2a3 3 0 0 0 3-3c0-4-4-7.4-9-7.4z"/><circle cx="7" cy="10" r=".8"/><circle cx="11" cy="7" r=".8"/><circle cx="16" cy="8" r=".8"/><circle cx="7" cy="15" r=".8"/>'
    },
    code: {
      name: 'Среда программирования',
      color: '#8850bd',
      path: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m9 9-3 3 3 3m6-6 3 3-3 3m-2-7-2 10"/>'
    },
    security: {
      name: 'Антивирус',
      color: '#218667',
      path: '<path d="M12 3 4 6v6c0 5 5 8 8 10 3-2 8-5 8-10V6z"/><path d="m8 12 3 3 5-6"/>'
    },
    sort: {
      name: 'Группы программ',
      color: '#c15a35',
      path: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
    }
  };
  function icon(id, size = '') {
    let a = apps[id] || apps.files;
    return `<span class="ico ${size}" style="background:${a.color}" aria-hidden="true"><svg viewBox="0 0 24 24">${a.path}</svg></span>`;
  }
  const state = {
    os: true,
    attempt: false,
    booted: false,
    sysAnswer: false,
    doc: false,
    calc: false,
    paint: false,
    openedDoc: false,
    openedImage: false,
    code: false,
    scanned: false,
    quarantine: false,
    sorted: false,
    step: 0
  };
  const fs = new Map([['Инструкция.txt', {
    type: 'text',
    content: 'Учебные файлы хранятся на виртуальном накопителе.'
  }], ['Обновление.exe', {
    type: 'threat',
    content: 'Условная угроза для учебной проверки. Это не настоящая программа.'
  }]]);
  const key = 'sborka:7:virtual-pc:v1';
  let saved;
  try {
    saved = JSON.parse(sessionStorage.getItem(key));
    if (saved) {
      Object.assign(state, saved.state);
      fs.clear();
      for (const [name, file] of saved.files) fs.set(name, file);
      $('boot').hidden = state.os;
    }
  } catch {
    saved = null;
  }
  const win = new Map();
  let active = null;
  function showStatus(id, msg, kind = '') {
    let el = $(id);
    el.textContent = msg;
    el.className = 'status ' + kind;
  }
  function focusWin(id) {
    let w = win.get(id);
    if (!w) return;
    w.hidden = false;
    // Keep windows below the taskbar and boot screen, even after repeated focus changes.
    const windows = [...win.values()].filter(item => item !== w);
    windows.sort((a, b) => a.style.zIndex - b.style.zIndex);
    windows.push(w);
    windows.forEach((item, index) => item.style.zIndex = index + 2);
    active = id;
    taskbar();
  }
  function minimize(id) {
    let w = win.get(id);
    if (w) w.hidden = true;
    active = null;
    taskbar();
  }
  function closeWin(id) {
    minimize(id);
    win.get(id).dataset.closed = '1';
    taskbar();
  }
  function openApp(id) {
    $('startMenu').hidden = true;
    if (!state.os) {
      $('boot').hidden = false;
      return;
    }
    if (!win.has(id)) createWin(id);
    let w = win.get(id);
    w.dataset.closed = '0';
    focusWin(id);
    if (id === 'files') renderFiles();
    if (id === 'security') renderScan();
  }
  function createWin(id) {
    let w = E('section', 'window');
    w.id = 'win-' + id;
    w.dataset.closed = '0';
    w.setAttribute('aria-label', apps[id].name);
    w.innerHTML = `<div class="titlebar">${icon(id, 'sm')}<strong>${apps[id].name}</strong><div class="win-controls"><button data-act="min" aria-label="Свернуть">−</button><button data-act="max" aria-label="Развернуть или восстановить">□</button><button data-act="close" class="close" aria-label="Закрыть">×</button></div></div><div class="winbody" id="body-${id}"></div>`;
    $('desktop').appendChild(w);
    w.addEventListener('focusin', () => {
      if (active !== id) focusWin(id);
    });
    win.set(id, w);
    w.addEventListener('pointerdown', () => {
      if (active !== id) focusWin(id);
    });
    const bar = w.querySelector('.titlebar');
    bar.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || w.classList.contains('max') || innerWidth <= 900) return;
      e.preventDefault();
      let r = w.getBoundingClientRect(),
        d = $('desktop').getBoundingClientRect(),
        ox = e.clientX - r.left,
        oy = e.clientY - r.top;
      bar.setPointerCapture(e.pointerId);
      const move = ev => {
        w.style.left = Math.max(0, Math.min(d.width - w.offsetWidth, ev.clientX - d.left - ox)) + 'px';
        w.style.top = Math.max(0, Math.min(d.height - w.offsetHeight - 54, ev.clientY - d.top - oy)) + 'px';
      };
      const stop = () => {
        bar.removeEventListener('pointermove', move);
        bar.removeEventListener('pointerup', stop);
        bar.removeEventListener('pointercancel', stop);
      };
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', stop);
      bar.addEventListener('pointercancel', stop);
    });
    bar.querySelector('[data-act=min]').onclick = () => minimize(id);
    bar.querySelector('[data-act=max]').onclick = () => w.classList.toggle('max');
    bar.querySelector('[data-act=close]').onclick = () => closeWin(id);
    buildApp(id, $('body-' + id));
  }
  function taskbar() {
    let b = $('running');
    $('start').disabled = !state.os;
    b.replaceChildren();
    if (!state.os) return;
    for (let [id, w] of win) {
      if (w.dataset.closed === '1') continue;
      let x = E('button', 'running' + (active === id && !w.hidden ? ' active' : ''));
      x.setAttribute('aria-label', apps[id].name);
      x.title = apps[id].name;
      x.innerHTML = icon(id, 'sm') + '<span>' + apps[id].name + '</span>';
      x.onclick = () => active === id && !w.hidden ? minimize(id) : focusWin(id);
      b.append(x);
    }
  }
  for (let [id, a] of Object.entries(apps)) {
    let b = E('button', 'shortcut');
    b.id = 'app-' + id;
    b.innerHTML = icon(id) + '<span>' + ({
      paint: 'Редактор рисунков',
      code: 'Среда Python'
    }[id] || a.name) + '</span>';
    b.onclick = () => openApp(id);
    $('shortcuts').append(b);
    let m = E('button');
    m.innerHTML = icon(id, 'md') + ' ' + a.name;
    m.onclick = () => openApp(id);
    $('startApps').append(m);
  }
  $('start').onclick = () => $('startMenu').hidden = !$('startMenu').hidden;
  function buildApp(id, b) {
    if (id === 'system') {
      b.innerHTML = `<h2>О системе</h2><table class="sys-table"><tr><td>Операционная система</td><td><strong>Учебная ОС</strong></td></tr><tr><td>Процессор</td><td>4 ядра</td></tr><tr><td>Оперативная память</td><td>8 Гбайт</td></tr><tr><td>Накопитель</td><td>SSD, 256 Гбайт</td></tr></table><div class="muted">Условные характеристики модели, не вашего компьютера.</div><div class="notice"><strong>Эксперимент</strong><p>Что произойдёт с запуском обычного приложения, если ОС не загружена?</p><button id="offOS">Остановить ОС в модели</button></div><h3>За что отвечает ОС?</h3><div class="question-options" id="osOptions"><button data-os="no">Только хранит фотографии</button><button data-os="yes">Управляет устройствами и запуском программ</button><button data-os="no">Заменяет процессор</button></div><div id="osFeedback" class="status" aria-live="polite"></div>`;
      $('offOS').onclick = () => {
        state.os = false;
        state.attempt = false;
        state.booted = false;
        $('bootStatus').textContent = '';
        $('boot').hidden = false;
        for (let [k, w] of win) w.hidden = true;
        active = null;
        taskbar();
        update();
      };
      b.querySelectorAll('[data-os]').forEach(x => x.onclick = () => {
        if (x.dataset.os === 'yes') {
          state.sysAnswer = true;
          showStatus('osFeedback', 'Верно. ОС координирует работу компьютера.', 'ok');
        } else {
          state.sysAnswer = false;
          showStatus('osFeedback', 'Подумайте, кто управляет устройствами и помогает запускать приложения.', 'bad');
        }
        b.querySelectorAll('[data-os]').forEach(y => y.classList.toggle('selected', y === x));
        update();
      });
    }
    if (id === 'text') {
      b.innerHTML = `<div class="toolbar"><button id="newDoc">Новый</button><button id="boldDoc"><b>Ж</b></button><button class="primary" id="saveDoc">Сохранить</button></div><label class="muted" for="docName">Имя файла</label><input id="docName" class="field" value="Заметка" maxlength="40"><label class="muted" for="docText">Текст документа</label><textarea id="docText" class="field" rows="7" placeholder="Введите текст…"></textarea><div id="docStatus" class="status" aria-live="polite"></div>`;
      $('docText').value = fs.get('Заметка.txt')?.content || '';
      $('newDoc').onclick = () => {
        $('docText').value = '';
        $('docName').value = 'Заметка';
        showStatus('docStatus', 'Новый документ');
      };
      $('boldDoc').onclick = () => {
        $('docText').style.fontWeight = $('docText').style.fontWeight === 'bold' ? 'normal' : 'bold';
      };
      $('saveDoc').onclick = () => {
        let t = $('docText').value.trim(),
          n = $('docName').value.trim().replace(/\.txt$/i, '');
        if (n.toLowerCase() === 'заметка') n = 'Заметка';
        if (!n || !t) {
          showStatus('docStatus', 'Введите имя и текст.', 'bad');
          return;
        }
        if (n === 'Инструкция' || n === 'Обновление') {
          showStatus('docStatus', 'Выберите другое имя.', 'bad');
          return;
        }
        fs.set(n + '.txt', {
          type: 'text',
          content: t
        });
        if (n === 'Заметка') {
          state.doc = t.length >= 12;
          state.openedDoc = false;
        }
        if (state.doc && n === 'Заметка') {
          state.doc = true;
          state.openedDoc = false;
          showStatus('docStatus', 'Заметка.txt сохранён в папке «Документы».', 'ok');
        } else showStatus('docStatus', 'Файл сохранён. Для задания нужно имя «Заметка» и не менее 12 символов.');
        renderFiles();
        update();
      };
    }
    if (id === 'calc') {
      b.innerHTML = `<input id="calcDisplay" class="calc-display" aria-label="Выражение калькулятора" placeholder="0" inputmode="text" autocomplete="off"><div class="calc-grid" id="calcKeys"></div><div id="calcStatus" class="status" aria-live="polite"></div>`;
      ['C', '⌫', '(', ')', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+'].forEach(k => {
        let x = E('button', k === '=' ? 'equals' : /[÷×−+()]/.test(k) ? 'op' : '');
        x.textContent = k;
        x.onclick = () => {
          let d = $('calcDisplay');
          if (k === 'C') {
            d.value = '';
            showStatus('calcStatus', '');
          } else if (k === '⌫') d.value = d.value.slice(0, -1);else if (k === '=') calc();else d.value += k;
        };
        $('calcKeys').append(x);
      });
      $('calcDisplay').addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          calc();
        }
      });
    }
    if (id === 'paint') {
      b.innerHTML = `<div class="toolbar" id="paintTools"><span class="muted">Цвет:</span><button id="clearPaint">Очистить</button><button class="primary" id="savePaint">Сохранить рисунок</button></div><canvas id="canvas" width="620" height="310" class="paintcanvas" aria-label="Полотно для рисования"></canvas><div class="status" id="paintStatus" aria-live="polite">Рисуйте мышью или пальцем.</div>`;
      let c = $('canvas'),
        ctx = c.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, c.width, c.height);
      let color = '#2e694e',
        drawing = false,
        dirty = false;
      for (let col of ['#2e694e', '#262c35', '#b54f41', '#5078ac', '#dfb545']) {
        let sw = E('button', 'swatch' + (col === color ? ' sel' : ''));
        sw.style.background = col;
        sw.setAttribute('aria-label', 'Цвет ' + col);
        sw.onclick = () => {
          color = col;
          b.querySelectorAll('.swatch').forEach(x => x.classList.toggle('sel', x === sw));
        };
        $('paintTools').insertBefore(sw, $('clearPaint'));
      }
      function point(e) {
        let r = c.getBoundingClientRect();
        return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height];
      }
      c.addEventListener('pointerdown', e => {
        e.preventDefault();
        c.setPointerCapture(e.pointerId);
        drawing = true;
        let [x, y] = point(e);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x, y);
        dirty = true;
      });
      c.addEventListener('pointermove', e => {
        if (drawing) {
          let p = point(e);
          ctx.lineTo(...p);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(...p);
        }
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => c.addEventListener(t, () => drawing = false));
      $('clearPaint').onclick = () => {
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        dirty = false;
        showStatus('paintStatus', 'Полотно очищено');
      };
      $('savePaint').onclick = () => {
        if (!dirty) {
          showStatus('paintStatus', 'Сначала нарисуйте что-нибудь.', 'bad');
          return;
        }
        fs.set('Рисунок.png', {
          type: 'image',
          content: c.toDataURL('image/png')
        });
        state.paint = true;
        state.openedImage = false;
        showStatus('paintStatus', 'Рисунок.png сохранён в папке «Документы».', 'ok');
        renderFiles();
        update();
      };
    }
    if (id === 'files') {
      b.innerHTML = `<div class="toolbar"><span>${icon('files', 'sm')}</span><strong>Этот компьютер / Документы</strong><button id="refreshFiles">Обновить</button></div><div id="fileGrid" class="file-grid"></div><div id="filePreview" class="box file-preview" aria-live="polite">Выберите файл, чтобы посмотреть его содержимое.</div><div id="fileStatus" class="status"></div>`;
      $('refreshFiles').onclick = renderFiles;
      renderFiles();
    }
    if (id === 'code') {
      b.innerHTML = `<h3>Учебная мини-среда Python</h3><p class="muted">Команда print выводит результат. Это модель, поддерживающая только print и простые арифметические выражения.</p><textarea id="codeText" class="field codearea" rows="3" spellcheck="false">print(7 * 3)</textarea><div class="toolbar" style="margin-top:10px"><button class="primary" id="runCode">▶ Выполнить программу</button></div><div class="muted">Консоль</div><div id="console" class="console">Готово к запуску.</div><div id="codeStatus" class="status" aria-live="polite"></div>`;
      $('runCode').onclick = () => {
        try {
          let m = $('codeText').value.trim().match(/^print\s*\(\s*([\d+\-*/().\s]+)\s*\)$/);
          if (!m) throw Error('Используйте print(число * число).');
          let r = evaluate(m[1]);
          $('console').textContent = String(r);
          if (r === 63) {
            state.code = true;
            showStatus('codeStatus', 'Отлично! Вы изменили и выполнили программу.', 'ok');
          } else showStatus('codeStatus', 'Программа работает. Получите результат 63.');
          update();
        } catch (e) {
          $('console').textContent = 'Ошибка: ' + e.message;
          showStatus('codeStatus', 'Исправьте команду и запустите снова.', 'bad');
        }
      };
    }
    if (id === 'security') {
      b.innerHTML = `<h2>Защита компьютера</h2><p class="muted">Безопасная имитация. Проверяются только файлы виртуальной папки.</p><div class="toolbar" style="margin-top:12px"><button class="primary" id="scan">Проверить «Документы»</button><button id="quarantine" disabled>В карантин</button></div><progress class="scanprogress" id="scanProgress" max="100" value="0"></progress><ul class="scanlist" id="scanList"></ul><div id="scanStatus" class="status" aria-live="polite">Проверка ещё не выполнялась.</div>`;
      $('scan').onclick = () => {
        if (scanning) return;
        scanning = true;
        $('scan').disabled = true;
        $('quarantine').disabled = true;
        let p = 0;
        $('scanProgress').value = 0;
        showStatus('scanStatus', 'Проверяем файлы…');
        let timer = setInterval(() => {
          p = Math.min(100, p + 20);
          $('scanProgress').value = p;
          if (p === 100) {
            clearInterval(timer);
            scanning = false;
            state.scanned = true;
            $('scan').disabled = false;
            renderScan();
            showStatus('scanStatus', state.quarantine ? 'Угроз в папке не обнаружено.' : 'Обнаружена условная угроза. Выберите безопасное действие.', state.quarantine ? 'ok' : 'bad');
            update();
          }
        }, 160);
      };
      $('quarantine').onclick = () => {
        if (!state.scanned || state.quarantine) return;
        fs.delete('Обновление.exe');
        state.quarantine = true;
        renderFiles();
        renderScan();
        showStatus('scanStatus', 'Условная угроза изолирована в карантине.', 'ok');
        update();
      };
      renderScan();
    }
    if (id === 'sort') {
      b.innerHTML = `<h2>Классификация ПО</h2><p class="muted">Перетащите программу в группу или нажмите на значок, затем на группу. Нажмите на размещённую карточку, чтобы вернуть её.</p><div id="sortCards" class="sortcards"></div><div class="sortbins" id="sortBins"></div><div class="toolbar" style="margin-top:12px"><button class="primary" id="checkSort">Проверить</button><button id="resetSort">Очистить</button></div><div id="sortStatus" class="status" aria-live="polite"></div>`;
      $('checkSort').onclick = () => {
        checkedSort = true;
        let correct = sortItems.filter(x => placement[x.id] === x.group).length;
        state.sorted = correct === sortItems.length;
        renderSort();
        showStatus('sortStatus', state.sorted ? '9 из 9. Все программы распределены верно.' : `${correct} из 9. Исправьте отмеченные карточки.`, state.sorted ? 'ok' : 'bad');
        update();
      };
      $('resetSort').onclick = () => {
        placement = {};
        picked = null;
        checkedSort = false;
        state.sorted = false;
        renderSort();
        showStatus('sortStatus', '');
        update();
      };
      renderSort();
    }
  }
  // Arithmetic parser: numeric tokens and operators only, no execution of arbitrary code.
  function evaluate(s) {
    s = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/\s/g, '');
    if (s.length > 100 || !/^[0-9+*/().-]+$/.test(s)) throw Error('Введите арифметическое выражение.');
    let tokens = s.match(/\d+(?:\.\d*)?|\.\d+|[+*/().-]/g) || [],
      i = 0;
    if (tokens.join('') !== s) throw Error('Некорректное выражение.');
    function factor() {
      let t = tokens[i++];
      if (t === '(') {
        let x = expr();
        if (tokens[i++] !== ')') throw Error('Закройте скобку.');
        return x;
      }
      if (t === '-') return -factor();
      if (t === '+') return factor();
      if (!t || !/^\d|^\.\d/.test(t)) throw Error('Ожидается число.');
      return Number(t);
    }
    function term() {
      let x = factor();
      while (tokens[i] === '*' || tokens[i] === '/') {
        let o = tokens[i++],
          y = factor();
        x = o === '*' ? x * y : x / y;
      }
      return x;
    }
    function expr() {
      let x = term();
      while (tokens[i] === '+' || tokens[i] === '-') {
        let o = tokens[i++],
          y = term();
        x = o === '+' ? x + y : x - y;
      }
      return x;
    }
    let x = expr();
    if (i !== tokens.length || !Number.isFinite(x)) throw Error('Проверьте выражение.');
    return Number(x.toPrecision(12));
  }
  function calc() {
    let d = $('calcDisplay'),
      s = d.value;
    try {
      let r = evaluate(s);
      d.value = String(r);
      if (r === 126 && /^(18[×*]7|7[×*]18)$/.test(s.replace(/\s/g, ''))) {
        state.calc = true;
        showStatus('calcStatus', 'Результат 126 получен.', 'ok');
      } else showStatus('calcStatus', 'Результат: ' + r);
      update();
    } catch (e) {
      showStatus('calcStatus', e.message, 'bad');
    }
  }
  function renderFiles() {
    if (!$('fileGrid')) return;
    let g = $('fileGrid');
    g.replaceChildren();
    for (let [name, f] of fs) {
      let x = E('button', 'file');
      x.innerHTML = icon(f.type === 'image' ? 'paint' : f.type === 'threat' ? 'security' : 'text');
      let label = E('span');
      label.textContent = name;
      x.append(label);
      x.onclick = () => {
        let p = $('filePreview');
        p.replaceChildren();
        let h = E('h3');
        h.textContent = name;
        p.append(h);
        if (f.type === 'image') {
          let im = E('img');
          im.src = f.content;
          im.alt = 'Сохранённый рисунок';
          p.append(im);
          if (name === 'Рисунок.png') state.openedImage = true;
        } else {
          let t = E('p');
          t.textContent = f.type === 'threat' ? 'Исполняемый файл из неизвестного источника. Не запускайте. Проверьте антивирусом.' : f.content;
          p.append(t);
          if (name.toLowerCase() === 'заметка.txt' && state.doc) state.openedDoc = true;
        }
        update();
      };
      g.append(x);
    }
    if (state.quarantine) $('fileStatus').textContent = 'Обновление.exe перемещён в карантин.';
  }
  let scanning = false;
  function renderScan() {
    if (!$('scanList')) return;
    let l = $('scanList');
    l.replaceChildren();
    for (let [name, f] of fs) {
      let li = E('li');
      let a = E('span');
      a.textContent = name;
      let s = E('span', state.scanned ? f.type === 'threat' ? 'threat' : 'safe' : '');
      s.textContent = state.scanned ? f.type === 'threat' ? 'Угроза' : 'Без угроз' : 'Не проверен';
      li.append(a, s);
      l.append(li);
    }
    if (state.quarantine) {
      let li = E('li');
      li.textContent = 'Карантин: Обновление.exe (изолирован)';
      l.append(li);
    }
    $('quarantine').disabled = !state.scanned || state.quarantine;
  }
  const sortItems = [{
    id: 'os',
    label: 'Операционная система',
    app: 'system',
    group: 'sys'
  }, {
    id: 'edit',
    label: 'Текстовый редактор',
    app: 'text',
    group: 'app'
  }, {
    id: 'python',
    label: 'Интерпретатор Python',
    app: 'code',
    group: 'dev'
  }, {
    id: 'ant',
    label: 'Антивирус',
    app: 'security',
    group: 'sys'
  }, {
    id: 'calc',
    label: 'Калькулятор',
    app: 'calc',
    group: 'app'
  }, {
    id: 'ide',
    label: 'Среда программирования',
    app: 'code',
    group: 'dev'
  }, {
    id: 'driver',
    label: 'Драйвер принтера',
    app: 'system',
    group: 'sys'
  }, {
    id: 'paint',
    label: 'Графический редактор',
    app: 'paint',
    group: 'app'
  }, {
    id: 'compiler',
    label: 'Компилятор',
    app: 'code',
    group: 'dev'
  }];
  const groups = {
    sys: 'Системное ПО',
    app: 'Прикладное ПО',
    dev: 'Системы программирования'
  };
  let placement = saved?.placement || {},
    picked = null,
    checkedSort = state.sorted;
  function assign(id, g) {
    if (!sortItems.some(x => x.id === id)) return;
    placement[id] = g;
    picked = null;
    checkedSort = false;
    state.sorted = false;
    renderSort();
    showStatus('sortStatus', '');
    update();
  }
  function renderSort() {
    if (!$('sortCards')) return;
    let pool = $('sortCards'),
      bins = $('sortBins');
    pool.replaceChildren();
    bins.replaceChildren();
    for (let x of sortItems.filter(x => !placement[x.id])) {
      let b = E('button', 'sortcard' + (picked === x.id ? ' picked' : ''));
      b.draggable = true;
      b.innerHTML = icon(x.app, 'sm') + '<span>' + x.label + '</span>';
      b.dataset.sort = x.id;
      b.onclick = () => {
        picked = picked === x.id ? null : x.id;
        renderSort();
      };
      b.ondragstart = e => {
        e.dataTransfer.setData('text/plain', x.id);
        e.dataTransfer.effectAllowed = 'move';
      };
      pool.append(b);
    }
    for (let [g, label] of Object.entries(groups)) {
      let bin = E('div', 'bin');
      bin.dataset.group = g;
      bin.tabIndex = 0;
      bin.setAttribute('role', 'group');
      let title = E('h3');
      title.textContent = label;
      bin.append(title);
      bin.onclick = () => {
        if (picked) assign(picked, g);
      };
      bin.onkeydown = e => {
        if ((e.key === 'Enter' || e.key === ' ') && picked) {
          e.preventDefault();
          assign(picked, g);
        }
      };
      bin.ondragover = e => {
        e.preventDefault();
        bin.classList.add('over');
      };
      bin.ondragleave = () => bin.classList.remove('over');
      bin.ondrop = e => {
        e.preventDefault();
        bin.classList.remove('over');
        assign(e.dataTransfer.getData('text/plain'), g);
      };
      for (let x of sortItems.filter(x => placement[x.id] === g)) {
        let b = E('button', checkedSort ? x.group === g ? 'right' : 'wrong' : '');
        b.textContent = x.label;
        b.onclick = e => {
          e.stopPropagation();
          delete placement[x.id];
          picked = null;
          checkedSort = false;
          state.sorted = false;
          renderSort();
          update();
        };
        bin.append(b);
      }
      bins.append(bin);
    }
  }
  $('tryWithout').onclick = () => {
    state.attempt = true;
    $('bootStatus').textContent = 'Приложение недоступно: ОС не загружена.';
    update();
  };
  $('bootOS').onclick = () => {
    state.os = true;
    state.booted = state.attempt;
    $('boot').hidden = true;
    openApp('system');
    update();
  };
  const stages = [{
    title: 'Запуск компьютера',
    theory: 'Программное обеспечение (ПО) – совокупность программ компьютера. Операционная система (ОС) управляет устройствами и запуском программ.',
    tasks: [['Откройте приложение «Система». Остановите ОС в модели и попробуйте открыть редактор.', () => state.attempt], ['Загрузите ОС обратно.', () => state.booted], ['В окне «Система» ответьте на вопрос о её назначении.', () => state.sysAnswer]],
    hint: 'Нажмите на значок «Система» на рабочем столе.'
  }, {
    title: 'Прикладные программы',
    theory: 'Прикладное ПО помогает выполнять задачи пользователя: писать текст, считать, рисовать.',
    tasks: [['В текстовом редакторе напишите, для чего нужны программы (не менее 12 символов). Сохраните файл с именем «Заметка».', () => state.doc], ['В калькуляторе вычислите 18 × 7.', () => state.calc]],
    hint: 'Окна можно сворачивать, перемещать и закрывать. Сохранённые файлы не исчезают при закрытии окна.'
  }, {
    title: 'Создаём и открываем файлы',
    theory: 'Редактор – программа, а созданный документ или рисунок – данные. Файлы сохраняются на накопителе.',
    tasks: [['В приложении «Редактор рисунков» нарисуйте простой значок компьютера и сохраните рисунок.', () => state.paint], ['В «Проводнике» откройте «Заметка.txt» и «Рисунок.png».', () => state.openedDoc && state.openedImage]],
    hint: 'Чтобы посмотреть содержимое файла, нажмите на него в папке «Документы».'
  }, {
    title: 'Как создают программы',
    theory: 'Системы программирования нужны для создания и выполнения новых программ. Команды задаёт программист.',
    tasks: [['Откройте «Среда Python» (среда программирования). Запустите пример, затем измените команду print так, чтобы результат был 63, и снова запустите.', () => state.code]],
    hint: 'Используйте умножение: в коде знак * означает умножить.'
  }, {
    title: 'Защищаем компьютер',
    theory: 'Антивирус – служебная программа системного ПО. Он помогает находить и изолировать угрозы.',
    tasks: [['В антивирусе запустите проверку папки «Документы».', () => state.scanned], ['Обнаруженную условную угрозу переместите в карантин.', () => state.quarantine]],
    hint: 'Карантин изолирует подозрительный файл. Не запускайте неизвестные программы.'
  }, {
    title: 'Три группы ПО',
    theory: 'Системное ПО обеспечивает работу компьютера; прикладное решает задачи пользователя; системы программирования служат для создания программ.',
    tasks: [['Откройте «Группы программ». Распределите девять значков по трём группам и нажмите «Проверить».', () => state.sorted]],
    hint: 'Используйте назначение каждой программы, а не внешний вид значка.'
  }];
  function stageDone(s) {
    return s.tasks.every(t => t[1]());
  }
  let final = false;
  function update() {
    if (!host.isConnected) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({
        state,
        files: [...fs],
        placement
      }));
    } catch {}
    $('bootOS').disabled = !state.attempt;
    let total = stages.filter(stageDone).length;
    $('instructions').textContent = stageDone(stages[state.step]) ? 'Задания ✓' : 'Задания';
    $('progress').value = total;
    $('progressText').textContent = total + ' / 6';
    let nav = $('steps');
    nav.replaceChildren();
    stages.forEach((s, i) => {
      let b = E('button', (stageDone(s) ? 'done ' : '') + (i === state.step && !final ? 'current' : ''));
      b.textContent = stageDone(s) ? '✓' : String(i + 1);
      if (i === state.step && !final) b.setAttribute('aria-current', 'step');
      b.setAttribute('aria-label', 'Этап ' + (i + 1) + ': ' + s.title);
      b.onclick = () => {
        state.step = i;
        final = false;
        update();
      };
      nav.append(b);
    });
    const prompt = $('pcTask');
    const stage = stages[state.step];
    prompt.querySelector('summary').textContent = (state.step + 1) + '. ' + stage.title;
    prompt.querySelector('ul').replaceChildren(...stage.tasks.map(([label, test]) => {
      const row = E('li');
      row.textContent = (test() ? 'Выполнено: ' : '') + label;
      return row;
    }));
    let body = $('guideBody');
    if (final && total === 6) {
      body.innerHTML = '<div class="finish"><strong>6 из 6</strong><p>Практическая работа выполнена.</p></div><h2>Запишите главное</h2><p><b>ПО</b> – совокупность программ компьютера.</p><div class="theory"><b>Системное ПО</b> – ОС, драйверы, антивирусы.<br><br><b>Прикладное ПО</b> – редакторы, калькуляторы, браузеры.<br><br><b>Системы программирования</b> – средства создания программ.</div><p><b>ОС</b> управляет устройствами и выполнением программ.</p><button class="primary" id="downloadReport" style="margin-top:12px;width:100%">Скачать результат</button>';
      $('downloadReport').onclick = () => {
        let b = new Blob(['Практическая работа «Виртуальный компьютер»\nВыполнено 6 из 6 этапов.\n' + stages.map((s, i) => i + 1 + '. ' + s.title + ' – выполнено').join('\n')], {
            type: 'text/plain;charset=utf-8'
          }),
          url = URL.createObjectURL(b),
          a = E('a');
        a.href = url;
        a.download = 'Результат_практической.txt';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      };
      $('next').disabled = true;
      $('prev').disabled = false;
      return;
    }
    final = false;
    let s = stages[state.step];
    body.innerHTML = `<h2>${s.title}</h2><div class="theory">${s.theory}</div><div class="checklist"></div><div class="guidehint"><b>Подсказка</b> ${s.hint}</div>`;
    let list = body.querySelector('.checklist');
    s.tasks.forEach(([label, test]) => {
      let item = E('div', 'checkitem' + (test() ? ' done' : '')),
        c = E('span', 'check');
      c.textContent = test() ? '✓' : '';
      let txt = E('span');
      txt.textContent = label;
      item.append(c, txt);
      list.append(item);
    });
    $('prev').disabled = state.step === 0;
    $('next').textContent = state.step === 5 ? 'Итог' : 'Далее';
    $('next').disabled = !stageDone(s) || state.step === 5 && total !== 6;
    if (stageDone(s)) {
      let x = E('div', 'status ok');
      x.textContent = 'Этап выполнен.';
      body.append(x);
    }
    if (state.step === 5 && stageDone(s) && total !== 6) {
      let x = E('p', 'muted');
      x.textContent = 'Завершите предыдущие этапы для итогового результата.';
      body.append(x);
    }
  }
  $('prev').onclick = () => {
    if (final) {
      final = false;
      state.step = 5;
    } else state.step = Math.max(0, state.step - 1);
    update();
  };
  $('next').onclick = () => {
    if (!stageDone(stages[state.step])) return;
    if (state.step === 5) final = true;else state.step++;
    update();
  };
  $('reset').onclick = () => {
    if (confirm('Начать заново? Все учебные файлы и выполненные задания будут сброшены.')) {
      try {
        sessionStorage.removeItem(key);
      } catch {}
      location.reload();
    }
  };
  function clock() {
    let d = new Date();
    $('clock').innerHTML = d.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    }) + '<br>Учебная ОС';
  }
  clock();
  taskbar();
  const clockTimer = setInterval(() => host.isConnected ? clock() : clearInterval(clockTimer), 30000);
  update();
}
