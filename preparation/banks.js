'use strict';

const preparation = (() => {
  const banks = [
    { title: 'ЕГЭ', grade: '11', path: '/ege', description: 'Задания по номерам, тренировка и пробник' },
    { title: 'ОГЭ', grade: '9', path: '/oge', file: 'oge', description: 'Задания по номерам, тренировка и пробник' },
    { title: 'ВПР за 7 класс', grade: '7', path: '/vpr/7', file: 'vpr-7', description: 'Задания по 15 темам' },
    { title: 'ВПР за 8 класс', grade: '8', path: '/vpr/8', file: 'vpr-8', description: 'Задания по 12 темам' }
  ];
  const landing = '/preparation';
  const catalogCrumb = ['Подготовка', `#${landing}`];
  const requests = new Map();

  function routeBank(route) {
    return banks.find(bank => bank.file && (route === bank.path || route.startsWith(`${bank.path}/`)));
  }

  function portal(path, title, description) {
    return `<a class="portal" href="#${safe(path)}"><span class="tile blue">${icon('book')}</span>
      <span><strong>${safe(title)}</strong>${description ? `<small>${safe(description)}</small>` : ''}</span></a>`;
  }

  function examCard({ path, grade, title, description }) {
    return `<a class="portal preparation-card" data-grade="${grade}" href="#${safe(path)}">
      <svg class="grade-block" viewBox="0 0 56 60" aria-hidden="true">
        <path fill="currentColor" d="M2 14Q2 11 5 10L19 3Q21 2 24 3L51 12Q54 13 54 16V45Q54 48 51 49L37 57Q35 58 32 57L5 48Q2 47 2 44Z"/>
        <path fill="white" opacity=".34" d="M3 12 21 3 53 14 35 23Z"/>
        <path fill="black" opacity=".27" d="M35 23 54 14V45Q54 48 51 49L35 57Z"/>
        <path fill="none" stroke="white" opacity=".6" stroke-width="1.6" d="M4 13 35 23 52 15M35 23V55"/>
        <g transform="translate(6 17) skewY(18)">
          <rect width="25" height="27" rx="4" fill="var(--bg)" opacity=".88"/>
          <text x="12.5" y="20" text-anchor="middle" fill="currentColor" font-size="18" font-weight="750">${grade}</text>
        </g>
        <path stroke="var(--bg)" opacity=".45" stroke-width="2" stroke-linecap="round" d="M41 39l8-4m-8 9 8-4m-8 9 8-4"/>
      </svg>
      <span><strong>${safe(title)}</strong><small>${safe(description)}</small></span>
      ${icon('arrow')}
    </a>`;
  }

  function gradeLink(grade) {
    const bank = banks.find(entry => entry.file && entry.grade === grade);
    return bank ? `<a class="grade-exam" href="#${safe(bank.path)}">${icon('target')}Подготовка к ${safe(bank.title)}${icon('arrow')}</a>` : '';
  }

  function page(route) {
    const bank = routeBank(route);
    if (!bank) {
      return {
        title: 'Подготовка',
        html: `<h1>Подготовка</h1>
          <div class="portals">${banks.map(examCard).join('')}</div>`
      };
    }
    return {
      title: bank.title,
      html: `<div data-preparation-bank class="${bank.file === 'oge' ? 'oge' : bank.grade === '7' ? 'vpr-seven' : 'vpr-eight'}" aria-busy="true">${crumb([catalogCrumb, [bank.title]])}
        <h1>${bank.title}</h1><p class="empty" role="status">Загружаем банк заданий…</p></div>`
    };
  }

  function load(bank) {
    if (!requests.has(bank.file)) {
      const request = fetch(`preparation/${bank.file}.json${bank.file === "oge" ? "?v=2" : bank.file === "vpr-8" ? "?v=4" : ""}`).then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      }).catch(error => {
        requests.delete(bank.file);
        throw error;
      });
      requests.set(bank.file, request);
    }
    return requests.get(bank.file);
  }

  function empty(message) {
    return `<p class="empty">${message}</p>`;
  }

  function bankPage(bank, data, showVariants) {
    const { path, title, file } = bank;
    if (file.startsWith('vpr-') && (!showVariants || !data.variants.length)) {
      const topics = data.sections.map(section => `<a class="exam" href="#${path}/sections/${section.id}">
        <b>${safe(section.number)}</b><span class="exam-label"><span class="exam-name">${safe(section.title)}</span>
        <small class="exam-count">${exerciseCountLabel(section.taskIds.length, false)}</small></span>${icon('arrow')}</a>`).join('');
      return `${crumb([catalogCrumb, [title]])}<div class="exam-heading bank-heading">
        <h1>${title}</h1>
        </div><div class="exam-grid preparation-number-grid">${topics}</div>`;
    }
    if (file === 'oge' && !showVariants && data.sections.length) {
      const numbers = data.sections.map(section => `<a class="exam" href="#${path}/sections/${section.id}">
        <b>${safe(section.number.padStart(2, '0'))}</b><span class="exam-label"><span class="exam-name">${safe(section.title)}</span>
        <small class="exam-count">${exerciseCountLabel(section.taskIds.length, false)}</small></span>${icon('arrow')}</a>`).join('');
      return `${crumb([catalogCrumb, [title]])}<div class="exam-heading bank-heading">
        <h1>Задания ОГЭ</h1>
        ${station.launcher()}</div><div class="exam-grid preparation-number-grid">${numbers}</div>`;
    }
    const list = showVariants ? data.variants : data.sections;
    const mode = file === 'oge' ? 'По номерам' : 'По темам';
    const tab = (href, label, active) => `<a href="#${href}"${active ? ' aria-current="page"' : ''}>${label}</a>`;
    const cards = list.map(item => {
      const url = `${path}/${showVariants ? 'variants' : 'sections'}/${item.id}`;
      const count = showVariants ? item.items.length : item.taskIds.length;
      return portal(url, item.title, exerciseCountLabel(count, false));
    }).join('');
    const emptyText = showVariants ? 'Тренировочных вариантов пока нет.' : 'Заданий пока нет.';
    return `${crumb([catalogCrumb, [title]])}<h1>${title}</h1>
      <nav class="preparation-tabs" aria-label="Режим подготовки">
        ${tab(path, mode, !showVariants)}${tab(`${path}/variants`, 'Варианты', showVariants)}
      </nav>${cards ? `<div class="portals">${cards}</div>` : empty(emptyText)}`;
  }

  function sectionPage(bank, data, section) {
    const tasks = section.taskIds.map(id => portal(`${bank.path}/tasks/${id}`, data.tasks[id].title)).join('');
    return `${crumb([catalogCrumb, [bank.title, `#${bank.path}`], [safe(section.title)]])}
      <h1>${safe(section.title)}</h1>${tasks ? `<div class="portals">${tasks}</div>` : empty('Заданий пока нет.')}`;
  }

  function answerDetails(answer, hide) {
    if (answer.type === 'short') {
      return `<details class="exercise-answer"${hide ? ' hidden' : ''}>
        <summary>${answer.accepted?.length > 1 ? 'Показать один из ответов' : 'Показать ответ'}</summary><p class="answer-value">${safe(answer.accepted[0])}</p></details>`;
    }
    if (answer.type !== 'manual') return '';
    return `<details class="exercise-answer"${hide ? ' hidden' : ''}>
      <summary>Критерии самопроверки</summary><div class="exercise-content">${answer.criteria}</div></details>`;
  }

  function taskFiles(task) {
    const attachments = (task.files ?? []).map(({ name, path }) => {
      const attributes = path.startsWith('https://') ? 'target="_blank" rel="noopener"' : `download="${safe(name)}"`;
      return `<a class="exercise-download" href="${safe(path)}" ${attributes}>${icon('download')}<span>${safe(name)}</span></a>`;
    }).join('');
    return attachments ? `<div class="exercise-files" aria-label="Вложения к заданию">${attachments}</div>` : '';
  }

  function conversionTable() {
    const rows = Array.from({ length: 16 }, (_, i) => {
      const octal = i % 2 ? '' : `<td rowspan="2">${i / 2}</td><td rowspan="2">${(i / 2).toString(2).padStart(3, '0')}</td>`;
      return `<tr>${octal}<td>${i.toString(16).toUpperCase()}</td><td>${i.toString(2).padStart(4, '0')}</td></tr>`;
    });
    return `<details class="conversion-table"><summary>Таблица перевода чисел</summary>
      <table class="vpr-grid"><thead><tr><th>Цифра₈</th><th>Триада₂</th><th>Цифра₁₆</th><th>Тетрада₂</th></tr></thead>
      <tbody>${rows.join('')}</tbody></table></details>`;
  }

  function robotEditor(answer) {
    return `<div class="vpr-robot">
      ${answer.note ? '<p>' + safe(answer.note) + '</p>' : ''}
      <label>Часть задания <select name="part"><option value="0">12.1</option><option value="1">12.2</option></select></label>
      <label for="robot-program">Программа на языке КуМир</label>
      <textarea id="robot-program" name="program" rows="10" maxlength="16000" spellcheck="false" placeholder="алг&#10;нач&#10;  нц 7 раз&#10;    закрасить&#10;    вниз&#10;  кц&#10;кон"></textarea>
      <details><summary>Как работает проверка</summary>
        <p>Пишите каждую команду с новой строки. Поддерживаются движения, закрасить, нц … раз, нц пока, если … то … иначе … все, проверки стен и цвета клетки. Число повторений задайте целым числом. Переменные и подпрограммы не поддерживаются.</p>
        <p>Проверяется поле с рисунка. В части 12.2 дополнительно испытайте программу в КуМире на других допустимых полях.</p>
        <a target="_blank" rel="noopener" href="https://inf8-vpr.sdamgia.ru/problem?id=${answer.problem}">Разбор на «Решу ВПР»</a>
      </details>
      <button class="preparation-button" type="submit">Проверить на рисунке</button>
      <output aria-live="polite"></output>
    </div>`;
  }

  // Parse only the school Robot command set. Never execute submitted JavaScript.
  function runRobot(source, field, part) {
    const directions = new Map([['вверх',[0,-1]], ['вниз',[0,1]], ['влево',[-1,0]], ['вправо',[1,0]]]);
    const walls = new Set();
    for (const [x,y,u,v] of field.walls) {
      walls.add([x,y,u,v].join());
      walls.add([u,v,x,y].join());
    }
    let [x,y] = field.start;
    const painted = new Set();
    const blocked = ([dx,dy]) => walls.has([x,y,x+dx,y+dy].join());
    const lines = source.toLowerCase().split('\n').flatMap((raw,i) =>
      raw.split('|')[0].split(';').map(s => ({ line:i+1, text:s.trim().replace(/\s+/g,' ') })))
      .filter(({text}) => text && !/^(?:использовать робот|алг(?: .*)?|нач|кон)$/.test(text));
    if (!lines.length) return 'Введите команды Робота.';
    let index = 0, budget = 30000;
    const cycles = new Set();
    function condition(test,line) {
      const match = /^(сверху|снизу|слева|справа) (стена|свободно)$/.exec(test);
      if (match) {
        const move = {сверху:'вверх',снизу:'вниз',слева:'влево',справа:'вправо'}[match[1]];
        return () => blocked(directions.get(move)) === (match[2] === 'стена');
      }
      if (/^клетка (не )?закрашена$/.test(test)) return () => painted.has([x,y].join()) === (test === 'клетка закрашена');
      throw Error(`Строка ${line}. Не удалось разобрать условие.`);
    }
    function parse(depth) {
      if (depth > 40) throw Error('Слишком много вложенных блоков.');
      const commands = [];
      while (index < lines.length && !['кц','иначе','все'].includes(lines[index].text)) {
        const {line,text} = lines[index++];
        const loop = /^нц (?:(\d+) раз|пока (.+))$/.exec(text);
        if (loop) {
          const test = loop[2] ? condition(loop[2],line) : i => i < Number(loop[1]);
          const body = parse(depth+1);
          if (lines[index++]?.text !== 'кц') throw Error(`Строка ${line}. Для цикла нужен кц.`);
          if (!body.length) throw Error(`Строка ${line}. Цикл пуст.`);
          commands.push(() => {
            for (let i=0; test(i); i++) {
              cycles.add(body);
              execute(body);
            }
          });
        } else if (text.startsWith('если ')) {
          const test = condition(text.slice(5).replace(/ то$/, ''),line);
          if (!text.endsWith(' то') && lines[index++]?.text !== 'то') throw Error(`Строка ${line}. Ожидается то.`);
          const yes = parse(depth+1);
          let no = [];
          if (lines[index]?.text === 'иначе') { index++; no = parse(depth+1); }
          if (lines[index++]?.text !== 'все') throw Error(`Строка ${line}. Завершите условие словом «все».`);
          commands.push(() => execute(test() ? yes : no));
        } else if (text === 'закрасить') commands.push(() => painted.add([x,y].join()));
        else if (directions.has(text)) commands.push(() => {
          const move = directions.get(text);
          if (blocked(move)) throw Error(`Строка ${line}. Робот столкнулся со стеной.`);
          x += move[0]; y += move[1];
        });
        else throw Error(`Строка ${line}. Команда не поддерживается. Проверьте запись или используйте КуМир.`);
      }
      return commands;
    }
    function execute(commands) {
      for (const command of commands) {
        if (--budget < 0) throw Error('Превышен лимит шагов. Проверьте условия выхода из циклов.');
        command();
      }
    }
    try {
      const program = parse(0);
      if (index !== lines.length) return `Строка ${lines[index].line}. Лишнее завершение блока.`;
      execute(program);
    } catch (error) { return error.message; }
    const hits = field.target.filter(cell => painted.has(cell.join())).length;
    if (hits !== field.target.length || hits !== painted.size)
      return `Пропущено клеток — ${field.target.length-hits}. Закрашено лишних — ${painted.size-hits}.`;
    if (cycles.size < field.minimum[part]) return `Клетки закрашены верно. По условию нужно циклов — не менее ${field.minimum[part]}.`;
    return part === 1 ? 'Верно на рисунке. Проверьте в КуМире поля других размеров.' : 'Верно на рисунке.';
  }

  function taskCard(bank, task, { inputId, label, inVariant = false }) {
    const { answer } = task;
    const answerField = answer.type === 'robot' ? robotEditor(answer) : answer.type === 'short' ? `<div class="preparation-answer">
      ${answer.hint ? '<small>' + safe(answer.hint) + '</small>' : ''}
      <label for="${inputId}">Введи ответ</label><input id="${inputId}" name="${inputId}" autocomplete="off">
      ${inVariant ? '' : '<button class="preparation-button" type="submit" disabled>Проверить ответ</button>'}
      <output aria-live="polite" for="${inputId}"></output></div>` : '';
    return `<article class="exercise-card">
      <h2>${safe(label)}</h2>${task.source ? `<p class="exercise-meta">${safe(task.source)}</p>` : ''}
      <div class="exercise-content">${task.body}${task.reference === 'conversion' ? conversionTable() : ''}</div>
      ${taskFiles(task)}
      ${answerField}${bank.file === 'oge' ? '' : answerDetails(answer, true)}</article>`;
  }

  function exerciseNavigation(bank, data, section, id) {
    const index = section.taskIds.indexOf(id);
    const url = taskId => `#${bank.path}/tasks/${taskId}`;
    const step = (taskId, direction, label) => taskId ?
      `<a class="exercise-step ${direction}" href="${url(taskId)}" aria-label="${label}">${icon('arrow')}</a>` : '';
    const currentNumber = data.tasks[id].number ?? index + 1;
    const consecutive = section.taskIds.every((key, i) => (data.tasks[key].number ?? i + 1) === i + 1);
    const choices = section.taskIds.map((taskId, position) => {
      const { source, number = position + 1 } = data.tasks[taskId];
      const label = safe(source ? `Задача ${number} – ${source}` : `Задача ${number}`);
      return `<a href="${url(taskId)}" aria-label="${label}"${source ? ` title="${safe(source)}"` : ''}${position === index ? ' aria-current="page"' : ''}>${number}</a>`;
    }).join('');
    const controls = examUI.controls(consecutive ? `Задача ${currentNumber} из ${section.taskIds.length}` : `Задача ${currentNumber}`,
      `<div class="exercise-index" aria-label="Выбор задачи">${choices}</div>`,
      step(section.taskIds[index - 1], 'previous', 'Предыдущая задача') +
      step(section.taskIds[index + 1], 'next', 'Следующая задача'));
    const sectionIndex = data.sections.indexOf(section);
    const numberLink = (neighbor, direction) => {
      if (!neighbor) return '';
      const label = `Задание № ${safe(neighbor.number)}`;
      return `<a class="${direction}" href="#${bank.path}/sections/${neighbor.id}">
        ${direction === 'previous' ? `${icon('arrow')} ${label}` : `${label} ${icon('arrow')}`}</a>`;
    };
    const pager = `<nav class="exam-pager" aria-label="Соседние номера заданий">
      ${numberLink(data.sections[sectionIndex - 1], 'previous')}${numberLink(data.sections[sectionIndex + 1], 'next')}</nav>`;
    return { controls, pager };
  }

  function taskPage(bank, data, id) {
    const task = data.tasks[id];
    const section = data.sections.find(item => item.taskIds.includes(id));
    const trail = [catalogCrumb, [bank.title, `#${bank.path}`]];
    const numberedTask = section && (bank.file === 'oge' || bank.file.startsWith('vpr-'));
    if (section && !numberedTask) trail.push([safe(section.title), `#${bank.path}/sections/${section.id}`]);
    const card = taskCard(bank, task, { inputId: 'practice-answer', label: 'Условие' });
    const content = task.answer.type === 'robot' ? `<form data-task="${id}">${card}</form>` : task.answer.type === 'short' ? `<form data-task="${id}">${card}</form>` : card;
    if (numberedTask) {
      const trainer = bank.file === 'oge' && section.id === '6' ? ogeSix.launch(true)
        : bank.file === 'oge' && section.id === '9'
          ? `<a class="variant-launch" href="#/train/graph-paths"><img width="40" height="40" src="trainers/icons/graph.webp" alt=""><strong>Пути в графе</strong>${icon('arrow')}</a>` : '';
      const { controls, pager } = exerciseNavigation(bank, data, section, id);
      const links = data.sections.map(item => {
        const label = safe(`№ ${item.number} – ${item.title}`);
        return `<a href="#${bank.path}/sections/${item.id}" title="${label}" aria-label="${label}"${item === section ? ' aria-current="page"' : ''}>${safe(String(item.number))}</a>`;
      }).join('');
      return examUI.workspace({title:bank.title, path:bank.path, links, trainer, controls, content, tail:pager,
        number: section.number + (task.starred ? '*' : ''), name:section.title});
    }
    return `${crumb([...trail, [safe(task.title)]])}<div class="exam-task"><h1>${safe(task.title)}</h1>${content}</div>`;
  }

  function variantPage(bank, data, variant) {
    const cards = variant.items.map(({ taskId, number }, index) => taskCard(bank, data.tasks[taskId], {
      inputId: `answer-${index}`, label: `Задание № ${number ?? index + 1}`, inVariant: true
    })).join('');
    return `${crumb([catalogCrumb, [bank.title, `#${bank.path}`], ['Варианты', `#${bank.path}/variants`], [safe(variant.title)]])}
      <div class="exam-task"><h1>${safe(variant.title)}</h1><form class="preparation-variant" data-variant="${variant.id}">
      ${cards}<button class="preparation-button" type="submit">Проверить вариант</button>
      <p class="preparation-result" role="status" tabindex="-1"></p></form></div>`;
  }

  function view(bank, data, route) {
    const suffix = route.slice(bank.path.length);
    if (!suffix || suffix === '/variants') return bankPage(bank, data, Boolean(suffix));
    const match = /^\/(sections|tasks|variants)\/([a-z0-9-]+)$/.exec(suffix);
    if (match) {
      const [, collection, id] = match;
      if (collection === 'tasks' && Object.hasOwn(data.tasks, id)) return taskPage(bank, data, id);
      if (collection === 'sections') {
        const section = data.sections.find(item => item.id === id);
        if (section) {
          if ((bank.file === 'oge' || bank.file.startsWith('vpr-')) && section.taskIds.length) return taskPage(bank, data, section.taskIds[0]);
          return sectionPage(bank, data, section);
        }
      }
      if (collection === 'variants') {
        const variant = data.variants.find(item => item.id === id);
        if (variant) return variantPage(bank, data, variant);
      }
    }
    return `${crumb([catalogCrumb, [bank.title, `#${bank.path}`]])}<h1>Страница не найдена</h1>
      <a class="return" href="#${bank.path}">Вернуться к банку</a>`;
  }

  function normalize(value, ignoreCase) {
    const trimmed = value.trim().replace(/\s+/gu, ' ');
    return ignoreCase ? trimmed.toLocaleLowerCase('ru') : trimmed;
  }

  async function matchesOge(value, id, hashes) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(value), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
      name: 'PBKDF2', hash: 'SHA-256', iterations: 100000, salt: encoder.encode('oge:' + id)
    }, key, 256);
    const digest = Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
    return hashes.includes(digest);
  }

  async function check(input, answer, id) {
    const read = () => {
      const value = normalize(input.value, answer.ignoreCase);
      return id.startsWith('vpr8-') ? value.replace(/\s/g, '') : value;
    };
    const value = read();
    const correct = value !== '' && (answer.hashes
      ? await matchesOge(value, id, answer.hashes)
      : answer.accepted.some(expected => normalize(expected, answer.ignoreCase) === value));
    if (read() !== value) return false;
    window.sborkaStudy?.record('bank',id.startsWith('vpr')?id:'ОГЭ '+id,input.value,correct);
    const output = input.parentElement.querySelector('output');
    output.dataset.result = correct ? 'correct' : value ? 'retry' : 'empty';
    output.textContent = correct ? 'Верно' : value ? 'Неверно' : 'Ответ пропущен';
    return correct;
  }

  function bind(bank, target, data) {
    const form = target.querySelector('form');
    const hub = window.sborkaStudy;
    if (!form && hub?.active) {
      const card = target.querySelector('.exercise-card');
      if (!card) return;
      const task = location.hash.split('/').pop();
      const slot = 'manual:'+bank.file+':'+task;
      const area = document.createElement('form');
      area.className='study-form';
      area.innerHTML='<textarea aria-label="Ответ" placeholder="Ответ" maxlength="4000" required></textarea><button>Записать ответ</button><output>Без автоматической проверки</output>';
      const field = area.querySelector('textarea'), message = area.querySelector('output');
      field.value = hub.storage.getItem(slot) || '';
      field.oninput=()=>{hub.storage.setItem(slot,field.value);message.textContent='Без автоматической проверки';};
      area.onsubmit=async e=>{
        e.preventDefault();
        if (!field.value.trim()) return;
        hub.record('bank',bank.file+':'+task,field.value,null);
        message.textContent=await hub.flush()?'Ответ записан без проверки':'Ожидает отправки';
      };
      card.append(area);
      return;
    }
    if (!form) return;
    if (form.dataset.task) {
      const result = form.querySelector('output');
      result.setAttribute('aria-atomic', 'true');
      form.addEventListener('input', () => { result.textContent = ''; });
    }
    const draftKey = 'answers:'+bank.file+':'+(form.dataset.task || form.dataset.variant);
    if (hub?.active) {
      const fields = [...form.querySelectorAll('input[name="practice-answer"],input[name^="answer-"],textarea[name^="answer-"]')];
      const saved = JSON.parse(hub.storage.getItem(draftKey));
      if (Array.isArray(saved)) fields.forEach((f,i)=>{f.value=saved[i]??'';});
      if (fields.length) form.addEventListener('input',()=>hub.storage.setItem(draftKey,JSON.stringify(fields.map(f=>f.value))));
    }
    const response = form.elements.namedItem('practice-answer');
    if (form.dataset.task && response) examUI.bindAnswer(form, response, form.querySelector('output'));
    if (bank.file === 'vpr-8' && form.dataset.task) {
      const answer = data.tasks[form.dataset.task].answer;
      const output = form.querySelector('output');
      const report = message => {
        if (output.textContent !== message) output.textContent = message;
        lessonUI.reveal(output);
        output.dataset.result = message.startsWith('Верно') ? 'correct' : 'retry';
      };
      if (answer.type === 'robot') {
        const {program,part} = form.elements;
        const drafts = (hub?.active && JSON.parse(hub.storage.getItem(draftKey))) || ['', ''];
        if (drafts[part.value]) program.value = drafts[part.value];
        program.addEventListener('input', () => { drafts[part.value] = program.value; if (hub?.active) hub.storage.setItem(draftKey,JSON.stringify(drafts)); });
        part.addEventListener('change', () => { program.value = drafts[part.value]; });
        form.addEventListener('submit', event => {
          event.preventDefault();
          const message = runRobot(program.value, answer, Number(part.value));
          window.sborkaStudy?.record('bank',form.dataset.task+':'+part.value,program.value,message.startsWith('Верно'));
          report(message);
        });
        return;
      }
      form.addEventListener('submit', async event => {
        event.preventDefault();
        const input = form.elements.namedItem('practice-answer');
        await check(input,answer,form.dataset.task);
        report(output.textContent);
      });
      return;
    }
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (form.dataset.task) {
        const input = form.elements.namedItem('practice-answer');
        try {
          await check(input, data.tasks[form.dataset.task].answer, form.dataset.task);
        } catch {
          input.parentElement.querySelector('output').dataset.result = 'retry';
          input.parentElement.querySelector('output').textContent = 'Проверка недоступна. Откройте сайт по HTTPS.';
        }
        lessonUI.reveal(form.querySelector('output'));
        return;
      }
      const variant = data.variants.find(item => item.id === form.dataset.variant);
      let scored = 0;
      let maximum = 0;
      let manual = 0;
      for (const [index, { taskId, points = 1 }] of variant.items.entries()) {
        const { answer } = data.tasks[taskId];
        if (answer.type === 'short') {
          maximum += points;
          if (await check(form.elements.namedItem(`answer-${index}`), answer, taskId)) scored += points;
        } else {
          manual++;
        }
      }
      form.querySelectorAll('.exercise-answer').forEach(details => { details.hidden = false; });
      const result = form.querySelector('.preparation-result');
      const scoreText = maximum ? `Автоматическая проверка: ${scored} из ${maximum} баллов.` : '';
      result.textContent = [scoreText, manual ? `Задания для самопроверки: ${manual}. ${bank.file === 'oge' ? 'Покажите работу учителю.' : 'Сверьтесь с критериями.'}` : ''].filter(Boolean).join(' ');
      result.focus();
    });
  }

  let station;
  function ogeStation(data) {
    const sections = data.sections.filter(section => section.number !== '13.2');
    const documents = data.sections.find(section => section.number === '13.2');
    const topics = sections.map(section => section.number === '13.1' ? 'Презентация или текстовый документ' : section.title);
    const pools = sections.map(section => section.taskIds.map((id, i) => {
      if (section.number !== '13.1') return { ...data.tasks[id], id };
      const other = documents.taskIds[i % documents.taskIds.length];
      return { id: id + '-' + other, title: topics[12], choices: [data.tasks[id], data.tasks[other]] };
    }));
    const instructions = '<p class="variant-note">№ 1–12 проверяются автоматически. Для № 13 выберите один из двух вариантов. Работы № 13–16 сохраните на компьютере и передайте учителю отдельно.</p>';

    function material(item) {
      if (item.choices) return '<p>Выполните одно из двух заданий.</p>' + item.choices.map((task, i) =>
        `<details class="variant-config"><summary>${i ? '13.2 Текстовый документ' : '13.1 Презентация'}</summary>${material(task)}</details>`).join('');
      return `${item.source ? `<p class="exercise-meta">${safe(item.source)}</p>` : ''}
        <div class="exercise-content">${item.body}</div>${taskFiles(item)}`;
    }

    function manual(n, value) {
      const options = n === 13 ? ['13.1', '13.2'] : [String(n)];
      return `<div class="variant-form"><label>Сохраните файл на компьютере и передайте учителю отдельно.
        <select data-manual><option value="">Работа не отмечена</option>${options.map(number =>
          `<option value="${number}" ${value === number ? 'selected' : ''}>№ ${number} выполнено</option>`).join('')}</select>
        </label><small data-save-status role="status"></small></div>`;
    }

    async function evaluate(picks, answers) {
      const states = await Promise.all(answers.map(async ([raw], i) => {
        if (!raw.trim()) return 'Пропущено';
        if (i >= 12) return '№ ' + raw;
        const { id, answer } = pools[i][picks[i]];
        return await matchesOge(normalize(raw, answer.ignoreCase), id, answer.hashes) ? 'Верно' : 'Ошибка';
      }));
      return { states, score: states.filter(value => value === 'Верно').length };
    }

    function result(group, training, attempt) {
      const rows = topics.map((title, i) => {
        const summary = `<span class="variant-number">${i + 1}</span><span>${safe(title)}</span><span class="variant-state"></span>`;
        return group ? `<div class="variant-row variant-mark">${summary}</div>` :
          `<details class="variant-row"><summary>${summary}</summary><div class="variant-review">
            ${i < 12 ? `<p>Ваш ответ – ${safe(attempt.answers[i][0] || '–')}</p>` : ''}
            ${material(pools[i][attempt.picks[i]])}</div></details>`;
      }).join('');
      return `<section class="variant-wrap">
        <p class="exam-subject">${group ? safe(attempt.participant) : 'ОГЭ'}</p>
        <h1>${training ? 'Результат варианта' : 'Результат пробника'}</h1>
        <div class="variant-score"><div><h2 data-oge-score role="status">Проверяем ответы…</h2>
          <p>№ 13–16 проверяет учитель. Передайте ему файлы работ отдельно.</p></div></div>
        <div class="variant-review-head"><h2>Проверка ответов</h2>
          ${group ? '<button class="variant-primary" data-report>Скачать результат для преподавателя</button>' :
            `<button class="variant-secondary" data-new>${training ? 'Новый вариант' : 'Новый пробник'}</button>`}
        </div>${rows}</section>`;
    }

    async function showScore(root, attempt) {
      const heading = root.querySelector('[data-oge-score]');
      try {
        const { score, states } = await evaluate(attempt.picks, attempt.answers);
        heading.textContent = `№ 1–12. Верно – ${score} из 12`;
        root.querySelectorAll('.variant-state').forEach((el, i) => {
          el.textContent = states[i];
          el.classList.add(states[i] === 'Верно' ? 'right' : states[i] === 'Ошибка' ? 'wrong' : 'skip');
        });
      } catch {
        heading.textContent = 'Не удалось проверить ответы. Откройте сайт по HTTPS и обновите страницу.';
      }
    }

    function reportRow(report) {
      const works = report.states.slice(12).filter(state => state.startsWith('№')).join(', ');
      return `<tr><th scope="row">${safe(report.participant)}</th><td>${report.score} / 12</td><td>${safe(works || '–')}</td></tr>`;
    }
    return createExamVariant({ topics, pools, instructions, material, manual, result, evaluate, showScore, reportRow });
  }

  async function mount(root, route) {
    const bank = routeBank(route);
    if (!bank) return;
    const target = root.querySelector('[data-preparation-bank]');
    try {
      const data = await load(bank);
      if (!root.contains(target)) return;
      if (bank.file === 'oge' && !station) station = ogeStation(data);
      if (station?.matches(route)) {
        target.innerHTML = station.page(route).html;
        station.mount(target, () => mount(root, location.hash.slice(1)));
      } else {
        target.innerHTML = view(bank, data, route);
        examUI.enhance(target);
        bind(bank, target, data);
      }
      const title = target.querySelector('h1').textContent;
      document.title = `${title} – Сборка`;
    } catch (error) {
      if (!root.contains(target)) return;
      target.innerHTML = `${crumb([catalogCrumb, [bank.title]])}<h1>${bank.title}</h1>
        ${empty('Банк заданий не удалось загрузить.')}<button class="preparation-button" type="button">Повторить загрузку</button>`;
      target.querySelector('button').addEventListener('click', event => {
        event.currentTarget.disabled = true;
        target.setAttribute('aria-busy', 'true');
        mount(root, route);
      });
    } finally {
      target.removeAttribute('aria-busy');
    }
  }

  return { unmount: () => station?.unmount(), matches: route => route === landing || Boolean(routeBank(route)), page, mount, gradeLink };
})();
