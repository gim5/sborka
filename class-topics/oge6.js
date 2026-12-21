const ogeSix = (() => {
  const title = 'Как выполняется программа';
  const route = '/class/9/lessons/oge6';
  const back = '#/class/9/lessons/algorithms-and-programs';
  const bank = '#/oge/sections/6';
  const tabs = ['Исполнитель', 'Переменные', 'Ветвление', 'Запуски', 'Проверка'];
  const notes = [
    '<b>Алгоритм</b> – точная последовательность команд. <b>Исполнитель</b> выполняет их по порядку.',
    '<b>Переменная</b> хранит значение под своим именем. <b>цел</b> – целые числа. Для <b>ввод s, t</b> первое число пары получает s, второе – t. Команда <b>вывод</b> показывает результат.',
    '<b>Ветвление</b> – выбор действия по условию. Если условие истинно, выполняется ветвь <b>то</b>, если ложно – <b>иначе</b>. Команда <b>все</b> завершает ветвление.',
    '<b>Одна пара – один запуск.</b> Подставь числа, проверь условие, запиши вывод. Подсчитай только те ответы, которые указаны в вопросе.'
  ];
  const examples = [
    'Для числа 5 сначала получаем 5 · 2 = 10, затем 10 + 3 = 13. При смене исходного числа команды остаются прежними.',
    'Для пары (8; 2) получаем 8 − 2 = 6. Поменяем числа местами. Теперь 2 − 8 = −6.',
    'Знак > читается «больше», знак < – «меньше». При s = 5 и t = 5 оба строгих сравнения ложны. Программа выберет иначе и выведет НЕТ.'
  ];
  const logo = `<svg class="sl-logo" viewBox="0 0 80 80" aria-hidden="true">
    <rect width="80" height="80" rx="19" fill="#9ad7ff"/>
    <path d="M37 33H16V55M43 33H64V55" fill="none" stroke="#203c60" stroke-width="5"/>
    <path d="M40 11 61 32 40 53 19 32Z" fill="#ffda91" stroke="#203c60" stroke-width="4"/>
    <path d="M7 54h19v13H7zM54 54h19v13H54z" fill="#f3f5ef" stroke="#203c60" stroke-width="4"/></svg>`;
  const card = () => `<a class="sl-card o6-card" href="#${route}">${logo}<strong>Урок 1 – ${title}</strong>${icon('arrow')}</a>`;
  const launch = () => `<a class="variant-launch o6-launch" href="${back}">${logo}<span><small>Тренажёр</small><strong>Уроки и проверка</strong></span>${icon('arrow')}</a>`;
  const pairs = [[8,3],[3,8],[5,5],[-2,1],[-2,-5],[0,0]];
  const questions = [
    ['Какая команда получает данные?', ['цел','ввод','вывод'], 'ввод', 'Команда ввод записывает полученные числа в переменные.'],
    ['Какая ветвь выполняется, если условие ложно?', ['то','иначе','все'], 'иначе', 'Иначе – действие при ложном условии. Команда все завершает выбор.'],
    ['После ввода пары (9; −4) чему равно t?', ['9','−4','5'], '−4', 'При вводе s, t переменная t получает второе число.', 'цел s, t\nввод s, t'],
    ['Что появится на экране для пары (3; 8)?', ['5','−5','11'], '−5', 'Вычитаем второе число из первого. Получаем 3 − 8 = −5.', 'цел s, t\nввод s, t\nвывод s - t'],
    ['Что выведет программа для пары (7; 7)?', ['ДА','НЕТ'], 'НЕТ', '7 не больше 7. Выполняется ветвь иначе.', branch('>')],
    ['Что выведет программа для пары (−3; −8)?', ['ДА','НЕТ'], 'НЕТ', '−3 больше −8. В ветви то здесь написано НЕТ.', branch('>', 'НЕТ','ДА')],
    ['Сколько раз появится НЕТ? Пары (2; 4), (0; 0), (5; 1), (−2; 0), (3; 3).', null, '3', 'Условие ложно для (0; 0), (5; 1) и (3; 3).', branch('<')]
  ];
  function branch(sign, yes='ДА', no='НЕТ') {
    return `цел s, t\nввод s, t\nесли s ${sign} t\n  то вывод "${yes}"\n  иначе вывод "${no}"\nвсе`;
  }
  const program = code => `<pre>${safe('алг\nнач\n' + code.split('\n').map(l=>'  '+l).join('\n') + '\nкон')}</pre>`;
  const note = i => `<aside><strong>В тетрадь</strong>${notes[i]}</aside>`;
  const button = (label, action) => `<button type="button" data-do="${action}">${label}</button>`;
  function page() {
    return crumb([['9 класс','#/class/9'],['Разработка алгоритмов и программ',back],['ОГЭ № 6']]) +
      `<div class="sl o6" data-lesson><h1>${title}</h1>
      <nav class="sl-tabs" aria-label="Темы урока">${tabs.map((t,i)=>button(t,'tab'+i)).join('')}</nav>
      <section></section><div class="sl-row o6-foot">${ogeSixCourse.nextLink(0)}<a href="${back}">К урокам темы</a><a href="${bank}">Банк № 6</a></div></div>`;
  }

  // Общие элементы проверки во всех уроках и итоговой работе.
  function picker(answers,current,theoryCount,course=false) {
    const group = (title,start,end) => {
      const items = answers.slice(start,end).map(({solved},index)=>{
        const n = start+index;
        const action = course ? `data-six="q:${n}"` : `data-do="q${n}"`;
        return `<button type="button" ${action} ${solved?'class="sl-done"':''}
          aria-label="${title} ${index+1}${solved?', решено':''}" ${n===current?'aria-current="step"':''}>${index+1}</button>`;
      }).join('');
      return `<div class="o6-group" role="group" aria-label="${title}"><b>${title}</b><div class="sl-numbers">${items}</div></div>`;
    };
    return `<div class="o6-picker">${theoryCount?group('Теория',0,theoryCount):''}${group('Практика',theoryCount,answers.length)}</div>`;
  }

  function answerForm(answers,current,choices,actionButton) {
    const {value,solved,feedback} = answers[current];
    const done = answers.every(a=>a.solved);
    const disabled = solved?'disabled':'';
    const fields = choices ? choices.map(c=>`<label><input type="radio" name="value" value="${safe(c)}" ${disabled} ${value===c?'checked':''}>${safe(c)}</label>`).join('') :
      `<label>Ответ <input name="value" type="number" step="1" autocomplete="off" value="${safe(value)}" ${disabled}></label>`;
    const status = solved?'correct':feedback?'error':'';
    return `<form class="o6-answer" data-state="${status}" novalidate>
      <div class="sl-row">${fields}</div>
      <p role="status">${safe(feedback)}</p>
      ${done?`<p>С первой попытки – ${answers.filter(a=>a.tries===1).length} из ${answers.length}.</p>`:''}
      <div class="sl-row o6-actions">${solved?'':'<button type="submit">Проверить</button>'}
        ${done?actionButton('Пройти ещё раз','retry'):actionButton('Дальше','next')}</div>
    </form>`;
  }

  function editAnswer(input,answer) {
    answer.value=input.value;
    answer.feedback='';
    input.form.dataset.state='';
    input.form.querySelector('[role=status]').textContent='';
  }

  function focusAnswer(panel) {
    const form = panel.querySelector('.o6-answer');
    const target = form.querySelector('input:enabled:checked') || form.querySelector('input:enabled,button');
    target?.focus({preventScroll:true});
  }

  function mount(main) {
    const root = main.querySelector('.o6');
    const panel = root.querySelector('section');
    const labs = [[7],[7,2],[7,5]].map(values=>({values,step:0}));
    const shown = new Set();
    let tab = 0, current = 0;
    const fresh = () => questions.map(()=>({value:'', tries:0, solved:false, feedback:''}));
    const hub = window.sborkaStudy;
    const saved = hub?.active && JSON.parse(hub.storage.getItem('six:intro'));
    let answers = saved?.answers || fresh();
    current = saved?.current ?? 0;

    function trace() {
      const {values:[s,t]} = labs[tab];
      if (!tab) return [
        ['Возьми число ' + s, s], ['Умножь его на 2', s*2], ['Прибавь 3', s*2+3], ['Сообщи результат', s*2+3]
      ];
      const lines = [
        ['алг','Объявляем алгоритм.'], ['нач','Начинаем выполнение.'],
        ['  цел s, t','Готовим две переменные для целых чисел.'],
        ['  ввод s, t',`Первое число ${s} получает s, второе число ${t} получает t.`]
      ];
      if (tab===1) lines.push(['  вывод s - t',`${s} − (${t}) = ${s-t}`]);
      else lines.push(['  если s > t',`${s} > ${t} – ${s>t?'истина. Переходим к то.':'ложь. Переходим к иначе.'}`],
        ['    то вывод "ДА"', 'Выводим ДА.', s<=t], ['    иначе вывод "НЕТ"', 'Выводим НЕТ.', s>t],
        ['  все','Выбор завершён.']);
      return [...lines,['кон','Программа завершена.']];
    }

    function updateTrace() {
      const lab = labs[tab], [s,t] = lab.values;
      const lines = trace(), path = lines.filter(l=>!l[2]);
      const active = path[lab.step-1];
      panel.querySelector('.o6-lines').innerHTML = lines.map(l=>
        `<div class="${active===l?'now':l[2] && lab.step>5?'skip':''}">${safe(l[0])}</div>`).join('');
      const out = tab===0 ? (lab.step===4?s*2+3:'–') : tab===1 ? (lab.step>=5?s-t:'–') : lab.step>=6 ? (s>t?'ДА':'НЕТ') : '–';
      const memory = tab ? `s = ${lab.step>=4?s:'□'}　 t = ${lab.step>=4?t:'□'}` : `Число　${active?active[1]:'□'}`;
      panel.querySelector('.o6-state').innerHTML = `<b>${memory}</b><strong>Вывод　${out}</strong>
        <p>${!active?'Предскажите результат. Нажмите «Шаг».':tab?active[1]:lab.step===4?'Исполнитель сообщил результат.':'Выполнена команда '+lab.step+'.'}</p>`;
      panel.querySelector('[data-do=step]').disabled = lab.step===path.length;
      panel.querySelector('[data-do=prev]').disabled = !lab.step;
    }

    function labPage() {
      const prompts = ['Какое число назовёт исполнитель?', 'Что изменится, если поменять числа местами?', 'Когда программа выведет ДА?'];
      const controls = labs[tab].values.map((v,i)=>`<label>${tab?'st'[i]:'Число'} <select data-value="${i}">${[-8,-5,-2,0,2,5,7,8].map(n=>`<option ${v===n?'selected':''}>${n}</option>`).join('')}</select></label>`).join('');
      return `<b class="o6-kind">Разбираем</b><h2>${prompts[tab]}</h2>
        <div class="o6-grid"><div class="o6-lines"></div><div>
        <div class="sl-row">${controls}${tab===1?button('Поменять','swap'):tab===2?button('Уравнять','equal'):''}</div>
        <div class="o6-state" aria-live="polite"></div>
        <div class="sl-row">${button('Назад','prev')}${button('Шаг','step')}${button('Сначала','reset')}</div>
        </div></div>${note(tab)}
        <details><summary>Разбор примера</summary><p>${safe(examples[tab])}</p></details>`;
    }

    function together() {
      return `<b class="o6-kind">Вместе</b><h2>Сколько раз появится НЕТ?</h2>
        <p>Начертите таблицу в тетради. Заполняйте по одной строке.</p>
        <div class="o6-grid">${program(branch('>'))}<table><thead><tr><th>s</th><th>t</th><th>s &gt; t</th><th>Вывод</th></tr></thead>
        <tbody>${pairs.map(([s,t],i)=>`<tr><td>${s}</td><td>${t}</td><td colspan="2">
          ${button(shown.has(i)?(s>t?'Истина　ДА':'Ложь　НЕТ'):'Открыть '+(i+1),'row'+i)}</td></tr>`).join('')}</tbody></table></div>
        <div class="sl-row">${button('Скрыть всё','hide')}${shown.size===pairs.length?'<details><summary>Сверить итог</summary>НЕТ в строках 2, 3, 4 и 6. Всего 4 раза.</details>':''}</div>${note(3)}`;
    }

    function check() {
      const [text,choices,,,code] = questions[current];
      return `${picker(answers,current,2)}
        ${current>=2?`<details class="lesson-notes"><summary>Весь конспект для тетради</summary>${notes.map(n=>`<p>${n}</p>`).join('')}</details>`:''}
        <b class="o6-kind">Самостоятельно</b><p>Запишите в тетрадь номер и ответ.${current===6?' Составьте таблицу запусков.':''}</p>
        <div class="o6-grid">${code?program(code):''}<div><h2>${text}</h2>
        ${answerForm(answers,current,choices,button)}</div></div>`;
    }

    function render() {
      if (hub?.active) hub.storage.setItem('six:intro',JSON.stringify({answers,current}));
      root.querySelectorAll('.sl-tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',i===tab));
      panel.innerHTML = tab===4 ? check() : (tab===3?together():labPage())+button(tabs[tab+1]+' →','tab'+(tab+1));
      if (tab<3) updateTrace();
    }
    panel.onchange = e => {
      if (!e.target.matches('select')) return;
      labs[tab].values[e.target.dataset.value] = Number(e.target.value);
      labs[tab].step = 0;
      updateTrace();
    };
    panel.oninput = e => {
      if (e.target.name==='value') editAnswer(e.target, answers[current]);
    };
    panel.onsubmit = e => {
      e.preventDefault();
      const a = answers[current];
      if (a.solved) return;
      if (!a.value || (current===6 && !Number.isInteger(Number(a.value)))) a.feedback=current===6?'Введите целое число.':'Выберите ответ.';
      else {
        a.tries++;
        a.solved = current===6 ? Number(a.value)===Number(questions[current][2]) : a.value===questions[current][2];
        window.sborkaStudy?.record('six','1:'+(current+1),a.value,a.solved);
        a.feedback = a.solved ? 'Верно. '+questions[current][3] : [
          'Найдите команду получения чисел.', 'Условие не выполнено. Посмотрите вторую ветвь.',
          'Проверьте порядок ввода.', 'Проверьте порядок вычитания.', 'Сравнение строгое. Подходит ли равенство?',
          'Сравните отрицательные числа и прочитайте текст после то.', 'Проверьте обе пары с равными числами.'
        ][current];
      }
      render();
      focusAnswer(panel);
    };
    root.onclick = e => {
      const action = e.target.closest('[data-do]')?.dataset.do;
      if (!action) return;
      const lab = labs[tab];
      if (action==='step' || action==='prev') {
        lab.step += action==='step'?1:-1;
        return updateTrace();
      }
      if (action.startsWith('tab')) tab=Number(action.slice(3));
      if (action==='swap' || action==='equal' || action==='reset') {
        if (action==='swap') lab.values.reverse();
        if (action==='equal') lab.values[1]=lab.values[0];
        lab.step=0;
      }
      if (action.startsWith('row')) {
        const i=Number(action.slice(3));
        if (shown.has(i)) shown.delete(i); else shown.add(i);
      }
      if (action==='hide') shown.clear();
      if (action.startsWith('q')) current=Number(action.slice(1));
      if (action==='next' && answers.some(x=>!x.solved)) {
        do current=(current+1)%answers.length; while (answers[current].solved);
      }
      if (action==='retry') { answers=fresh(); current=0; }
      render();
      if (action.startsWith('q')) panel.querySelector('[aria-current]').focus({preventScroll:true});
      if (action.startsWith('tab') || action==='next') root.scrollIntoView({block:'start'});
    };
    render();
  }
  return {title,route,card,launch,page,mount,picker,answerForm,editAnswer,focusAnswer};
})();
