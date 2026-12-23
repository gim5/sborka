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
        id: 'slides', label: 'Презентация', iconName: 'presentation',
        href: topic.slidesLocked || topic.slidesPdf ? sectionHref(grade, topic, 'slides') : topic.slides,
        locked: topic.slidesLocked, external: !topic.slidesLocked && !topic.slidesPdf
      });
    }
    return items;
  }

  function links(grade, topic, current, currentValue) {
    return materialLinks(grade, topic).map(({id, label, iconName, href, external, locked}) =>
      `<a class="topic-link topic-link--${id}${locked ? ' topic-locked' : ''}" href="${safe(href)}"
        aria-label="${safe(`${label} – ${topic.title}${locked ? ', тема ещё не изучена' : ''}`)}"${id === current ? ` aria-current="${currentValue}"` : ''}${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="topic-icon">${icon(iconName)}</span><span>${label}</span>${locked ? icon('lock') : ''}
      </a>`
    ).join('');
  }

  function navigation(grade, topic, current, currentValue = 'page') {
    return `<nav class="topic-links" aria-label="Материалы по теме">${links(grade, topic, current, currentValue)}</nav>`;
  }

  function practiceNavigation(grade, href, currentValue) {
    const topic = classMaterials[grade]?.find(topic => sectionHref(grade, topic, 'practice') === href);
    return topic ? navigation(grade, topic, 'practice', currentValue) : '';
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

  function resources(grade, topic) {
    const rows = [];
    for (const item of materialLinks(grade, topic)) {
      const id = item.id;
      if (item.locked) continue;
      if (id !== 'slides' && !(id === 'practice' && topic.practice) &&
          !topic[sections[id].field || id]?.length && !topic.groups?.[id]?.some(g => g.items.length)) continue;
      rows.push({...item, kind: id === 'practice' && topic.practiceTitle ? 'trainers' : id});
    }
    for (const lab of topic.labs || []) rows.push({...lab, kind: 'labs', external: !lab.href.startsWith('#/')});
    if (topic.test) rows.push({...topic.test, kind: 'test'});
    for (const [number, hint, task] of topic.vpr || []) {
      const path = task ? 'tasks/' + task : 'sections/topic-' + number;
      rows.push({kind: 'vpr', label: 'ВПР № ' + number, hint, href: '#/vpr/' + grade + '/' + path});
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

  function catalog(grade) {
    return `<section class="course" data-course="${grade}" aria-label="Материалы класса"></section>`;
  }

  function mountCatalog(box) {
    const grade = box.dataset.course;
    const topics = classMaterials[grade];
    const rows = topics.flatMap(t => resources(grade, t));
    const types = Object.keys(kinds).filter(k => rows.some(r => r.kind === k));
    const key = 'sborka.catalog.' + grade;
    let state = {};
    try { state = JSON.parse(sessionStorage.getItem(key)) || {}; } catch {}
    const draw = () => {
      const byType = state.mode === 'type' && types.length > 0;
      const mode = byType ? 'type' : 'topic';
      const workArt = id => {
        const i = Object.keys(kinds).indexOf(id);
        return `<i class="work-art" aria-hidden="true" style="background-position:${i % 3 * 50}% ${Math.floor(i / 3) * 50}%"></i>`;
      };
      const art = byType ? workArt : topicArt;
      const options = byType ? types.map(id => ({id, title: kinds[id]})) : topics;
      const current = options.find(o => o.id === state[mode]) ||
        options.find(o => byType || rows.some(r => r.topic === o)) || options[0];
      if (!current) { box.textContent = 'Темы пока не добавлены.'; return; }
      state[mode] = current.id;
      try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
      function link({topic, label, href, external, hint, kind}) {
        const match = label.match(/^Лабораторная работа №\s*(\d+)\.\s*/);
        const title = match ? label.slice(match[0].length) : label;
        const caption = byType ? topic.title : hint;
        return `<a href="${safe(href)}" aria-label="${safe([label, hint, topic.title].filter(Boolean).join(' — '))}"
          ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
          ${!byType && label === kinds[kind] ? workArt(kind) : ''}
          ${match ? '<b>№ ' + match[1] + '</b>' : ''}
          <span>${safe(title)}${caption ? '<small>' + safe(caption) + '</small>' : ''}</span>
          ${icon('arrow')}</a>`;
      }
      const groups = (byType ? [current.id] : types).map(k => {
        const list = rows.filter(r => r.kind === k && (byType || r.topic === current));
        if (!list.length) return '';
        if (byType) list.sort((a,b) => a.label.localeCompare(b.label, 'ru', {numeric:true}));
        const heading = !byType && (list.length > 1 || list[0].label !== kinds[k]);
        return `<div class="${byType ? '' : 'work-group'}">
          ${heading ? '<h3>' + workArt(k) + kinds[k] + '</h3>' : ''}
          <div class="course-links ${k === 'vpr' && !byType ? 'course-vpr' : ''}">${list.map(link).join('')}</div></div>`;
      }).join('');
      box.innerHTML = `${gradeTint(grade)}<div class="course-mode">
        <button data-mode="topic" aria-pressed="${!byType}">По темам</button>
        <button data-mode="type" aria-pressed="${byType}" ${types.length ? '' : 'disabled'}>По видам работ</button></div>
        <div class="course-picker">${art(current.id)}<select aria-label="${byType ? 'Вид работы' : 'Тема'}">${options.map(o =>
          `<option value="${o.id}" ${o === current ? 'selected' : ''}>${safe(o.title)}</option>`).join('')}</select></div>
        <div class="course-layout"><div class="course-menu">${options.map(o => {
          return `<button data-choice="${o.id}" aria-pressed="${o === current}">${art(o.id)}${safe(o.title)}</button>`;
        }).join('')}</div>
        <div class="course-body" aria-live="polite"><h2>${safe(current.title)}</h2>
          ${groups || '<p>Материалы пока не добавлены.</p>'}
          ${!byType && current.slidesLocked ? '<small>' + icon('lock') + ' Презентация пока закрыта</small>' : ''}
        </div></div>`;
      box.querySelector('select').onchange = e => {
        state[mode] = e.target.value;
        draw();
        box.querySelector('select').focus({preventScroll:true});
      };
    };
    box.onclick = e => {
      const button = e.target.closest('button');
      if (!button) return;
      const {mode, choice} = button.dataset;
      if (mode) state.mode = mode;
      else state[state.mode === 'type' ? 'type' : 'topic'] = choice;
      draw();
      box.querySelector(mode ? '[data-mode="' + mode + '"]' : '[data-choice="' + choice + '"]').focus({preventScroll:true});
    };
    draw();
  }

  function entryList(entries, tag, lettered) {
    return `<${tag} class="topic-entries${lettered ? ' topic-entries--lettered' : ''}">${entries.map(entry => `<li>${safe(entry)}</li>`).join('')}</${tag}>`;
  }

  function page(route) {
    const match = /^\/class\/(7|8|9|10|11)\/(practice|questions|reports|lessons|slides)\/([a-z0-9-]+)$/.exec(route);
    if (!match) return null;

    const [, grade, section, topicId] = match;
    const topic = classMaterials[grade].find(({id}) => id === topicId);
    if (!topic) return null;
    if (route === '/class/7/practice/programs-and-data') {
      return {
        title: topic.practiceTitle,
        html: crumb([[`${grade} класс`, `#/class/${grade}`], [topic.title]]) +
          '<div data-virtual-pc>Загрузка практической работы…</div>'
      };
    }
    if (section === 'slides' && topic.slidesLocked) {
      return {
        title: `Презентация – ${topic.title}, ${grade} класс`,
        html: `${crumb([[`${grade} класс`, `#/class/${grade}`], ['Презентация']])}
          <div class="topic-page">
            <h1>${safe(topic.title)}</h1>
            ${navigation(grade, topic, section)}
            <section class="shelf"><h2>${icon('lock')} Тема ещё не изучена</h2></section>
          </div>`
      };
    }
    if (section === 'slides') return topic.slidesPdf ? slidesPage(grade, topic) : null;

    const {label, empty, iconName = section, field = section} = sections[section];
    const entries = topic[field] ?? [];
    const groups = topic.groups?.[section];
    const lettered = section === 'reports' && topic.letteredReports;
    const tag = section === 'reports' && !lettered ? 'ul' : 'ol';
    let content = `<p class="empty">${empty}</p>`;
    if (entries.length) {
      content = section === 'lessons'
        ? `<div class="entries">${entries.map(lesson => lesson.card()).join('')}</div>`
        : entryList(entries, tag, lettered);
    }
    if (groups?.length) {
      content = `<div class="topic-entry-groups">${groups.map(({title, items}) =>
        `<section><h3>${safe(title)}</h3>${entryList(items, tag, lettered)}</section>`
      ).join('')}</div>`;
    }
    return {
      title: `${label} – ${topic.title}, ${grade} класс`,
      html: `${crumb([[`${grade} класс`, `#/class/${grade}`], [label]])}
        <div class="topic-page">
          <h1>${safe(topic.title)}</h1>
          ${navigation(grade, topic, section)}
          <section class="shelf"><h2><span class="topic-icon topic-link--${section}">${icon(iconName)}</span>${label}</h2>${content}</section>
        </div>`
    };
  }

  function slidesPage(grade, topic) {
    const title = `${topic.title}, ${grade} класс`;
    return {
      title: `Презентация – ${title}`,
      html: `${crumb([[`${grade} класс`, `#/class/${grade}`], ['Презентация']])}
        <div class="slides-page">
          <h1>${safe(topic.title)}</h1>
          ${navigation(grade, topic, 'slides')}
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
                <button type="button" data-action="fit" disabled>Вписать слайд</button>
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
    root.querySelectorAll("[data-course]").forEach(mountCatalog);
    const computer = root.querySelector('[data-virtual-pc]');
    if (computer) {
      import('../practice/virtual-pc.js').then(({mount}) => {
        if (computer.isConnected) mount(computer);
      }).catch(error => {
        console.error(error);
        computer.textContent = 'Не удалось загрузить практическую работу. Обновите страницу.';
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
    import('./slides.mjs')
      .then(({mountSlides}) => mountSlides(viewer, signal))
      .catch(error => {
        if (signal.aborted) return;
        viewer.querySelector('.slides-status').hidden = true;
        viewer.querySelector('.slides-error').hidden = false;
        console.error('Ошибка просмотра презентации', error);
      });
  }

  return {catalog, page, practiceNavigation, mount};
})();
