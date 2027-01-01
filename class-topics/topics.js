const classTopics = (() => {
  const sections = {
    practice: {label: 'Практика', empty: 'Задачи для практики пока не добавлены.', iconName: 'terminal', field: 'practiceTasks'},
    questions: {label: 'Вопросы и задания', empty: 'Вопросы и задания пока не добавлены.'},
    reports: {iconName: 'talk', label: 'Сообщения', empty: 'Темы для коротких сообщений пока не добавлены.'},
    lessons: {label: 'Уроки', empty: 'Уроки по этой теме пока не добавлены.'}
  };
  let slideSession;

  function sectionHref(grade, topic, section) {
    return (section === 'practice' && topic.practice) || `#/class/${grade}/${section}/${topic.id}`;
  }

  function materialLinks(grade, topic) {
    const items = Object.entries(sections).map(([id, {label, iconName = id}]) => ({
      id, label: id === 'practice' && topic.practiceTitle ? topic.practiceTitle : label, iconName, href: sectionHref(grade, topic, id)
    }));
    if (topic.slidesLocked || topic.slides) {
      items.unshift({
        id: 'slides', label: topic.slidesPdf ? 'Открыть презентацию' : 'Скачать PPT', iconName: 'presentation',
        href: topic.slidesLocked || topic.slidesPdf ? sectionHref(grade, topic, 'slides') : topic.slides,
        locked: topic.slidesLocked, external: !topic.slidesLocked && !topic.slidesPdf
      });
    }
    return items;
  }

  const artwork = [
    'information-processes information it-in-society', 'information-representation number-systems',
    'computer', 'programs-and-data software', 'computer-networks information-space',
    'text-documents', 'computer-graphics', 'internet-safety information-security',
    'computer-hardware algorithms-and-programs', 'programming-language python',
    'modeling', 'logic', 'spreadsheets', 'multimedia-presentations data-encoding',
    'control', 'algorithm-analysis algorithm-theory'
  ];
  const kinds = {
    lessons: 'Уроки', slides: 'Презентации', labs: 'Лабораторные работы',
    trainers: 'Тренажёры', practice: 'Практика', test: 'Тесты',
    questions: 'Вопросы и задания', reports: 'Сообщения', vpr: 'Подготовка к ВПР'
  };

  // Row-major order in class-art/lessons.webp. New standalone icons go in lessonImages.
  const lessonTiles = [
    'logic-operations', 'logic-expressions', 'logic-laws', 'logic-synthesis',
    'logic-equations', 'logic-venn', 'logic-predicates', 'logic-gates',
    'sound', 'new-year', 'directed-weighted-graph', 'algorithms-and-programs',
    'list-comprehensions', 'dictionaries', 'winter-python', 'sieve'
  ];
  const lessonImages = new Map([
    ['10/lessons/network', 'net-switch.webp'],
    ['9/lessons/count-paths', 'count-paths.webp'],
    ['9/lessons/model-math', 'model-math.webp'],
    ['9/lessons/model-stages', 'model-stages.webp'],
    ['11/lessons/list-comprehensions', 'python-lists.webp'],
    ['11/lessons/dictionaries', 'python-dictionary.webp'],
    ['11/lessons/winter-python', 'python-winter.webp'],
    ['11/lessons/sieve', 'python-sieve.webp'],
    ['11/lessons/sieve-41', 'python-prime-search.webp'],
    ['11/lessons/turtle', 'python-turtle.webp'],
    ['11/lessons/files', 'python-files.webp'],
    ['11/lessons/product', 'python-product.webp'],
    ['11/lessons/permutations', 'python-permutations.webp'],
    ['11/lessons/recursion', 'python-recursion.webp']
  ]);

  function applyLessonArt(box) {
    for (const link of box.querySelectorAll('.course-body a[href^="#/class/"][href*="/lessons/"]')) {
      const path = link.hash.slice('#/class/'.length);
      const file = lessonImages.get(path);
      const tile = lessonTiles.indexOf(path.split('/').pop());
      if (!file && tile < 0) continue;
      const direct = link.closest('.course-links');
      if (!direct && !link.matches('.sl-card,.o6-launch')) continue;
      const art = document.createElement('span');
      art.className = 'lesson-art';
      art.setAttribute('aria-hidden', 'true');
      if (file) {
        art.style.backgroundImage = 'url(class-art/' + file + ')';
        art.style.backgroundSize = 'contain';
      } else {
        art.style.backgroundPosition = (tile % 4 * 100 / 3) + '% ' + (Math.floor(tile / 4) * 100 / 3) + '%';
      }
      const old = link.querySelector(':scope > .sl-logo, :scope > .work-art, :scope.ll-card > span:first-child');
      if (old) old.replaceWith(art);
      else link.prepend(art);
    }
  }

  function resources(grade, topic) {
    const rows = [];
    for (const item of materialLinks(grade, topic)) {
      const id = item.id;
      if (item.locked) continue;
      if (id !== 'slides' && !(id === 'practice' && topic.practice) &&
          !topic[sections[id].field || id]?.length && !topic.groups?.[id]?.some(g => g.items.length)) continue;
      const lesson = id === 'lessons' && topic.lessons?.length === 1 && topic.lessons[0];
      if (lesson?.route && lesson.title && !topic.groups?.lessons?.length) {
        item.href = '#' + lesson.route;
        item.label = lesson.title;
      }
      if (id === 'lessons' && !lesson && topic.lessons?.length) {
        const count = topic.lessons.reduce((sum, item) => sum + (item.cardCount || 1), 0) + (grade === '10' && topic.id === 'logic' ? 1 : 0);
        item.hint = count + (count < 5 ? ' материала' : ' материалов');
      }
      rows.push({...item, kind: id});
    }
    for (const trainer of topic.trainers || []) rows.push({...trainer, kind: 'trainers'});
    for (const lab of topic.labs || []) rows.push({...lab, kind: 'labs', external: !lab.href.startsWith('#/')});
    if (topic.test) rows.push({...topic.test, kind: 'test'});
    for (const [number, hint, task] of topic.vpr || []) {
      const path = task ? 'tasks/' + task : 'sections/topic-' + number;
      rows.push({kind: 'vpr', label: 'ВПР № ' + number, hint, href: '#/vpr/' + grade + '/' + path});
    }
    return rows.map(row => ({...row, topic}));
  }

  // Map the warm midtones to the grade palette and keep cream highlights.
  function gradeTint(grade) {
    const colors = {
      8: ['382b45','69517b','9778b4','c7b5df'],
      9: ['213548','375e80','638fb8','a6d1f8'],
      10: ['29382d','48634c','799568','b8d2a6'],
      11: ['502f21','8e4727','d57239','f0a181']
    }[grade];
    if (!colors) return '';
    const ramp = [...colors,'fff0d6','fff8eb'];
    const curves = ['R','G','B'].map((channel, i) => {
      const values = ramp.map(hex => parseInt(hex.slice(2*i,2*i+2),16)/255);
      return `<feFunc${channel} type="table" tableValues="${values.join(' ')}"/>`;
    });
    return `<svg width="0" height="0" aria-hidden="true" style="position:absolute">
      <filter id="grade-tint" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>${curves.join('')}</feComponentTransfer>
      </filter></svg>`;
  }

  function topicArt(id) {
    const i = artwork.findIndex(ids => ids.split(' ').includes(id));
    if (i < 0) return '';
    return `<i style="background-position:${i % 4 * 100 / 3}% ${Math.floor(i / 4) * 100 / 3}%" aria-hidden="true"></i>`;
  }

  function catalog(grade, topic = '', kind = '', content = '') {
    return `<section class="course" data-course="${grade}" data-topic="${topic}" data-kind="${kind}" aria-label="Материалы класса">${content}</section>`;
  }

  function detail(grade, topic, kind, content) {
    return classPage(String(grade), catalog(grade, topic, kind, content));
  }

  const quizRoute = '/class/10/lessons/new-year';
  const quizTitle = 'Своя игра. Новогодний выпуск';
  const quizIcon = `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor"
    stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M22 14h36v20a18 18 0 0 1-36 0zM22 20H8q0 23 16 21M58 20h14q0 23-16 21M40 52v13m-13 3h26"/>
    <path fill="currentColor" stroke="none" d="M40 19l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1z"/>
  </svg>`;

  function quizEntrance(entry) {
    entry.innerHTML = `<div class="ui-row"><span style="width:56px;color:var(--accent)">${quizIcon}</span>
      <h2 style="flex:1;min-width:0">${quizTitle}</h2></div>
      <form class="ui-stack" autocomplete="off">
        <label>Адрес с доски
          <input class="ui-field" name="address" placeholder="192.168.1.15:8080" spellcheck="false"
            style="width:100%;min-width:0;box-sizing:border-box" aria-describedby="quiz-status">
        </label>
        <div id="quiz-status" role="status">Введите адрес компьютера учителя в сети кабинета. На пульте укажите имя.</div>
        <div class="ui-row"><button type="submit" class="ui-button">Открыть пульт</button></div>
      </form>
      <details class="ui-hint">
        <summary>Ведущему</summary>
        <p>Распакуйте архив на компьютере с Windows и Python 3.8 или новее. Запустите START.bat и покажите классу адрес из окна игры. Не закрывайте окно сервера до конца занятия.</p>
        <div class="ui-row"><a class="ui-button secondary" href="./files/class-10/Quiz2027.zip" download="Quiz2027.zip">Скачать игру для ведущего</a></div>
        <p>В архиве есть вопросы, ответы и инструкция.</p>
      </details>`;
    const field = entry.querySelector('input');
    const status = entry.querySelector('[role=status]');
    entry.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const raw = field.value.trim();
      const parts = /^(?:http:\/\/)?((?:\d{1,3}\.){3}\d{1,3}):(80(?:8\d|9\d)|8100)\/?$/i.exec(raw);
      const ip = parts ? parts[1].split('.').map(Number) : [];
      const local = ip[0] === 10 || (ip[0] === 192 && ip[1] === 168) ||
        (ip[0] === 172 && ip[1] >= 16 && ip[1] <= 31);
      if (!local || ip.some(n => n > 255) || ip.join('.') !== parts[1]) {
        field.setAttribute('aria-invalid', 'true');
        status.className = 'ui-error';
        status.textContent = raw ? 'Проверьте адрес и порт. Например, 192.168.1.15:8080' : 'Введите адрес с доски.';
        field.focus();
        return;
      }
      field.removeAttribute('aria-invalid');
      status.className = '';
      status.textContent = 'Если пульт не открылся, проверьте сеть и адрес с доски.';
      location.assign('http://' + ip.join('.') + ':' + parts[2] + '/');
    });
  }

  function mountCatalog(box) {
    const grade = box.dataset.course;
    const topics = classMaterials[grade];
    const rows = topics.flatMap(t => resources(grade, t));
    const types = Object.keys(kinds).filter(k => rows.some(r => r.kind === k));
    const key = 'sborka.catalog.' + grade;
    let state = {};
    try { state = JSON.parse(sessionStorage.getItem(key)) || {}; } catch {}
    const {topic, kind} = box.dataset;
    if (!topic && history.state?.catalog?.grade === grade) state = {...history.state.catalog};
    const content = box.innerHTML;
    if (topic) {
      state.topic = topic;
      state.type = kind;
      if (!types.includes(kind)) state.mode = 'topic';
    }
    const save = () => {
      if (!topic) history.replaceState({...history.state, catalog: {...state, grade}}, '');
      try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
    };
    const draw = () => {
      const byType = state.mode === 'type' && types.length > 0;
      const mode = byType ? 'type' : 'topic';
      const workArt = id => {
        const i = Object.keys(kinds).indexOf(id);
        return `<i class="work-art" aria-hidden="true" style="background-position:${i % 3 * 50}% ${Math.floor(i / 3) * 50}%"></i>`;
      };
      const art = byType ? workArt : topicArt;
      const options = byType ? types.map(id => ({id, title: kinds[id]})) : topics;
      const closed = o => !byType && o.slidesLocked && !rows.some(r => r.topic === o);
      const optionLabel = o => o.title + (closed(o) ? ' (пока закрыто)' : '');
      const current = options.find(o => o.id === state[mode]) ||
        options.find(o => byType || rows.some(r => r.topic === o)) || options[0];
      if (!current) { box.textContent = 'Темы пока не добавлены.'; return; }
      state[mode] = current.id;
      save();
      function link({topic, label, href, external, hint, kind, number, subjects}) {
        const generic = byType && (label === kinds[kind] || kind === 'slides');
        const title = generic ? topic.title : label;
        const caption = [kind === 'slides' && byType ? label : hint,
          byType && !generic ? (subjects || topic.title) : null].filter(Boolean).join(' / ');
        const prefix = number ? '№ ' + number : '';
        return `<a href="${safe(href)}" aria-label="${safe([...new Set([prefix, title, caption, subjects || topic.title].filter(Boolean))].join(', '))}"
          ${external ? (kind === 'slides' ? 'download' : 'target="_blank" rel="noopener noreferrer"') : ''}>
          ${!byType && (label === kinds[kind] || kind === 'slides') ? workArt(kind) : ''}
          ${prefix ? '<b>' + prefix + '</b>' : ''}
          <span>${safe(title)}${caption ? '<small>' + safe(caption) + '</small>' : ''}</span>
          ${icon('arrow')}</a>`;
      }
      const groups = (byType ? [current.id] : types).map(k => {
        let list = rows.filter(r => r.kind === k && (byType || r.topic === current));
        if (!list.length) return '';
        if (byType && k === 'vpr') {
          const unique = new Map();
          for (const row of list) {
            const previous = unique.get(row.href);
            if (previous) previous.subjects += ' / ' + row.topic.title;
            else unique.set(row.href, {...row, subjects:row.topic.title});
          }
          list = [...unique.values()];
        }
        if (byType) list.sort((a,b) => (a.number || 0) - (b.number || 0) || a.label.localeCompare(b.label, 'ru', {numeric:true}));
        const heading = !byType && (list.length > 1 || (k !== 'slides' && list[0].label !== kinds[k]));
        return `<div class="${byType ? '' : 'work-group'}">
          ${heading ? '<h3>' + workArt(k) + kinds[k] + '</h3>' : ''}
          <div class="course-links ${k === 'vpr' && !byType ? 'course-vpr' : ''}">${list.map(link).join('')}</div></div>`;
      }).join('');
      const heading = byType ? topics.find(t => t.id === topic)?.title : kinds[kind];
      const panel = topic ? `<div><a class="course-back" href="#/class/${grade}">${icon('arrow')}${safe(current.title)}</a>
          <h2>${safe(heading)}</h2></div>${content}` :
        `<h2>${safe(current.title)}</h2>
          ${groups || (current.slidesLocked ? '' : '<p>Материалы пока не добавлены.</p>')}
          ${!byType && current.slidesLocked ? '<small class="locked-material">' + icon('lock') + ' Презентация пока закрыта</small>' : ''}`;
      box.innerHTML = `${gradeTint(grade)}<div class="course-mode" role="group" aria-label="Группировка материалов">
        <button data-mode="topic" aria-pressed="${!byType}">По темам</button>
        <button data-mode="type" aria-pressed="${byType}" ${types.length ? '' : 'disabled'}>По видам работ</button></div>
        <div class="course-picker">${art(current.id)}<label class="picker-label"><span aria-hidden="true">${safe(current.title)}</span><select aria-label="${byType ? 'Вид работы' : 'Тема'}">${options.map(o =>
          `<option value="${o.id}" ${o === current ? 'selected' : ''}>${safe(optionLabel(o))}</option>`).join('')}</select></label></div>
        <div class="course-layout"><div class="course-menu">${options.map(o => {
          return `<button data-choice="${o.id}" aria-pressed="${o === current}">${art(o.id)}<span>${safe(o.title)}${closed(o) ? '<small class="ui-caption" style="display:block">Пока закрыто</small>' : ''}</span></button>`;
        }).join('')}</div>
        <div class="course-body" aria-live="polite">${panel}
        </div></div>`;
      applyLessonArt(box);
      box.querySelector('select').onchange = e => {
        state[mode] = e.target.value;
        if (topic) return leave();
        draw();
        box.querySelector('select').focus({preventScroll:true});
      };
    };
    function leave() {
      save();
      location.hash = '/class/' + grade;
    }
    box.onkeydown = e => {
      const button = e.target.closest('button[data-choice],button[data-mode]');
      if (!button) return;
      const keys = button.dataset.mode ? ['ArrowLeft','ArrowRight'] : ['ArrowUp','ArrowDown'];
      const buttons = [...button.parentElement.querySelectorAll('button:enabled')];
      const index = buttons.indexOf(button);
      if (!keys.includes(e.key) || index < 0) return;
      e.preventDefault();
      buttons[(index + (e.key === keys[0] ? -1 : 1) + buttons.length) % buttons.length].focus();
    };
    box.onclick = e => {
      const button = e.target.closest('button[data-mode],button[data-choice]');
      if (!button) return;
      const {mode, choice} = button.dataset;
      if (mode) state.mode = mode;
      else state[state.mode === 'type' ? 'type' : 'topic'] = choice;
      if (topic) return leave();
      draw();
      box.querySelector(mode ? '[data-mode="' + mode + '"]' : '[data-choice="' + choice + '"]').focus({preventScroll:true});
    };
    draw();
  }

  function entryList(entries, tag, lettered) {
    return `<${tag} class="topic-entries${lettered ? ' topic-entries--lettered' : ''}">${entries.map(entry => `<li>${safe(entry)}</li>`).join('')}</${tag}>`;
  }

  function page(route) {
    if (route === quizRoute) return {
      title: quizTitle,
      html: `<div class="grade-10 ui-stack" style="max-width:760px;margin:auto">
        <a class="course-back" href="#/class/10/lessons/logic">${icon('arrow')}Уроки логики</a>
        <section class="ui-card ui-stack" data-quiz-entry></section></div>`
    };
    const match = /^\/class\/(7|8|9|10|11)\/(practice|questions|reports|lessons|slides)\/([a-z0-9-]+)$/.exec(route);
    if (!match) return null;

    const [, grade, section, topicId] = match;
    const topic = classMaterials[grade].find(({id}) => id === topicId);
    if (!topic) return null;
    if (route === '/class/7/practice/programs-and-data') {
      return {
        title: topic.trainers.find(item => item.href === '#' + route).label,
        html: crumb(history.state?.trainerFrom === '#/train'
          ? [['Тренажёры', '#/train'], ['Виртуальный компьютер']]
          : [[`${grade} класс`, `#/class/${grade}`], [topic.title], ['Виртуальный компьютер']]) +
          '<div data-virtual-pc>Загрузка тренажёра…</div>'
      };
    }
    if (section === 'slides' && topic.slidesLocked) {
      return {
        title: `Презентация – ${topic.title}, ${grade} класс`,
        html: detail(grade, topic.id, section, `<p>${icon('lock')} Тема ещё не изучена</p>`)
      };
    }
    if (section === 'slides') return topic.slidesPdf ? slidesPage(grade, topic) : null;

    const {label, empty, field = section} = sections[section];
    const entries = topic[field] ?? [];
    const groups = topic.groups?.[section];
    const lettered = section === 'reports' && topic.letteredReports;
    const tag = section === 'reports' && !lettered ? 'ul' : 'ol';
    let content = `<p class="empty">${empty}</p>`;
    if (entries.length && route !== '/class/10/lessons/logic') {
      content = section === 'lessons'
        ? `<div class="entries">${entries.map(lesson => lesson.card()).join('')}</div>`
        : entryList(entries, tag, lettered);
    }
    if (route === '/class/10/lessons/logic') {
      const card = `<a class="sl-card ll-card" href="#${quizRoute}"><span>${quizIcon}</span>
        <span style="display:grid;gap:5px;min-width:0"><small class="ui-caption">Сетевая игра</small><strong>${quizTitle}</strong></span>${icon('arrow')}</a>`;
      content = `<div class="entries">${entries.map(lesson => lesson.card()).join('')}${card}</div>`;
    }
    if (groups?.length) {
      content = `<div class="topic-entry-groups">${groups.map(({title, items}) =>
        `<section><h3>${safe(title)}</h3>${entryList(items, tag, lettered)}</section>`
      ).join('')}</div>`;
    }
    return {
      title: `${label} – ${topic.title}, ${grade} класс`,
      html: detail(grade, topic.id, section, `<div class="topic-page">${content}</div>`)
    };
  }

  function slidesPage(grade, topic) {
    const title = `${topic.title}, ${grade} класс`;
    return {
      title: `Презентация – ${title}`,
      html: `<div class="slides-page grade-${grade}">
          <a class="course-back" href="#/class/${grade}">${icon('arrow')}К материалам класса</a>
          <h1>${safe(topic.title)}</h1>
          <section class="slides-viewer" data-slides-pdf="${safe(topic.slidesPdf)}" aria-label="${safe(`Слайды – ${title}`)}">
            <div class="slides-toolbar">
              <form class="slides-tools" aria-label="Номер слайда">
                <button type="button" data-action="previous" aria-label="Предыдущий слайд" disabled>←</button>
                <input type="text" inputmode="numeric" enterkeyhint="go" pattern="[0-9]*" aria-label="Номер слайда" value="1" disabled>
                <span data-slide-count></span>
                <button type="button" data-action="next" aria-label="Следующий слайд" disabled>→</button>
              </form>
              <div class="slides-tools" role="group" aria-label="Масштаб">
                <button type="button" data-action="out" aria-label="Уменьшить масштаб" disabled>−</button>
                <button type="button" data-action="in" aria-label="Увеличить масштаб" disabled>+</button>
                <button type="button" data-action="fit" disabled>Вписать</button>
              </div>
              <div class="slides-tools slides-tools-end">
                <button type="button" data-action="fullscreen" disabled>На весь экран</button>
                <a href="${safe(topic.slides)}" download>Скачать PPT</a>
              </div>
            </div>
            <div class="slides-frame">
              <div class="slides-scroll" role="region" aria-label="Слайды презентации" tabindex="0">
                <div class="pdfViewer"></div>
              </div>
              <p class="slides-status" role="status">Загрузка презентации…</p>
              <p class="slides-error" hidden>Не удалось загрузить просмотрщик. <a href="${safe(topic.slidesPdf)}" target="_blank" rel="noopener noreferrer">Открыть PDF</a></p>
            </div>
          </section>
          <dialog class="slides-dialog" aria-label="Полноэкранный просмотр слайдов"></dialog>
        </div>`
    };
  }

  function mount(root) {
    root.querySelectorAll("[data-quiz-entry]").forEach(quizEntrance);
    root.querySelectorAll("[data-course]").forEach(mountCatalog);
    const computer = root.querySelector('[data-virtual-pc]');
    if (computer) {
      import('../practice/virtual-pc.js?v=2').then(({mount}) => {
        if (computer.isConnected) mount(computer);
      }).catch(error => {
        console.error(error);
        computer.textContent = 'Не удалось загрузить тренажёр. Обновите страницу.';
      });
    }

    const brand = document.querySelector('.brand');
    brand.classList.toggle('grade-seven', /^#\/class\/7(?:\/|$)/.test(location.hash));
    brand.classList.toggle('grade-ten', /^#\/class\/10(?:\/|$)/.test(location.hash));

    slideSession?.abort();
    slideSession = undefined;
    const viewer = root.querySelector('[data-slides-pdf]');
    if (!viewer) return;

    slideSession = new AbortController();
    const {signal} = slideSession;
    import('./slides.mjs?v=2')
      .then(({mountSlides}) => mountSlides(viewer, signal))
      .catch(error => {
        if (signal.aborted) return;
        viewer.querySelector('.slides-status').hidden = true;
        viewer.querySelector('.slides-error').hidden = false;
        console.error('Ошибка просмотра презентации', error);
      });
  }

  return {catalog, page, detail, mount};
})();
