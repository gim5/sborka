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

  const topicIcons = {
    'information-processes': 'graph', 'information-representation': 'binary', computer: 'chip',
    'programs-and-data': 'folder', 'text-documents': 'file', 'computer-graphics': 'grid',
    'multimedia-presentations': 'presentation',
    'internet-safety': 'shield', 'information-space': 'folder', modeling: 'graph',
    'algorithms-and-programs': 'code', control: 'sliders', spreadsheets: 'sheet',
    'it-in-society': 'globe', 'computer-hardware': 'chip', software: 'terminal',
    'computer-networks': 'globe', 'information-security': 'shield', information: 'file',
    'number-systems': 'binary', 'data-encoding': 'music', logic: 'circuit',
    'algorithm-theory': 'code', python: 'snake',
    'programming-language': 'terminal', 'algorithm-analysis': 'graph'
  };

  function vprLinks(grade, topic) {
    if (!topic.vpr?.length) return '';
    const links = topic.vpr.map(([number, label, taskId]) => {
      const path = taskId ? `tasks/${taskId}` : `sections/topic-${number}`;
      const name = `ВПР № ${number}`;
      return `<a class="topic-action topic-vpr" href="#/vpr/${grade}/${path}" title="${safe(label)}"
        aria-label="${safe(name + ' – ' + label)}">${name}</a>`;
    });
    return links.join('');
  }

  function catalogCard(grade, topic) {
    const items = materialLinks(grade, topic);
    const slides = items.find(({id}) => id === 'slides');
    const available = items.filter(({id}) => {
      if (id === 'slides') return false;
      if (id === 'practice' && topic.practice) return true;
      return topic[sections[id].field || id]?.length || topic.groups?.[id]?.some(group => group.items.length);
    });
    const lessons = available.find(({id}) => id === 'lessons');
    const vpr = vprLinks(grade, topic);
    const extra = available.filter(({id}) => id !== 'lessons');
    for (const lab of topic.labs || []) extra.push({...lab, iconName: 'terminal', external: true});
    if (topic.test) extra.unshift({...topic.test, iconName: 'questions'});
    const action = ({label, href, iconName, external}, modifier = '', content = icon(iconName) + label, hint = '') => `
      <a class="topic-action${modifier}" href="${safe(href)}" aria-label="${safe(label + ' – ' + topic.title)}"${hint ? ` title="${safe(hint)}"` : ''}${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
        ${content}
      </a>`;
    const powerpoint = '<img src="class-topics/powerpoint.svg" width="24" height="23" alt="">';
    const slidesHint = slides?.locked ? 'Презентация пока закрыта' : 'Презентация пока не добавлена';
    return `<article class="topic-card">
      <span class="topic-symbol">${icon(topicIcons[topic.id] || 'grid')}</span>
      <h3>${safe(topic.title)}</h3>
      ${slides && !slides.locked ? action(slides, ' topic-presentation', powerpoint, 'Презентация') : `
        <button class="topic-action topic-presentation" type="button" aria-label="${slidesHint}" title="${slidesHint}" disabled>${slides?.locked ? icon('lock') : powerpoint}</button>`}
      ${lessons ? action(lessons, ' topic-lessons') : `
        <button class="topic-action topic-lessons" type="button" title="Уроки пока не добавлены" disabled>${icon('lessons')}Уроки</button>`}
      ${extra.length || vpr ? `<details class="topic-extra">
        <summary class="topic-action topic-more">${icon('arrow')}Ещё</summary>
        <div>${extra.map(item => action(item)).join('')}${vpr}</div>
      </details>` : `<button class="topic-action topic-more" type="button" title="Дополнительных материалов пока нет" disabled>${icon('arrow')}Ещё</button>`}
    </article>`;
  }

  function catalog(grade) {
    const cards = classMaterials[grade].map(topic => catalogCard(grade, topic)).join('');
    return `<section class="shelf">
      <h2>Темы</h2>
      <div class="topic-list">${cards || '<p class="empty">Темы пока не добавлены.</p>'}</div>
    </section>`;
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
