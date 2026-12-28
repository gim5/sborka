const logicLesson = (() => {
  const title = 'Логические операции';
  const route = '/class/10/lessons/logic-operations';
  const sections = ['Высказывания', 'Операции', 'Выражения', 'Практика', 'Проверка'];
  const bulb = `<svg viewBox="0 0 96 104" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
    <path d="M37 78C37 65 21 62 21 44a27 27 0 0 1 54 0c0 18-16 21-16 34Z" fill="currentColor"/>
    <path d="M43 76V53l-7-10 12 5 12-5-7 10v23" stroke="#514029" stroke-linejoin="round"/>
    <path d="M38 86h20m-16 9h12M48 4v4M17 13l5 6M5 42h6m74 0h6M74 19l5-6"/>
  </svg>`;
  function card() {
    return `<a class="sl-card ll-card" href="#${route}"><span>${bulb}</span>
      <strong>${title}</strong>${icon('arrow')}</a>`;
  }

  // Поляков, Еремин. Информатика, 10 класс, часть 1. §§ 18–19.
  const statements = [
    ['score', 'Синие выиграли матч.', 1, 'На табло итоговый счёт. У синих на два очка больше.'],
    ['score', 'Синие выиграли матч?', null, 'Вопрос. Замени вопросительный знак точкой и получишь утверждение.'],
    ['score', 'Посмотрите на табло.', null, 'Это просьба. Её можно выполнить, но нельзя назвать истинной или ложной.'],
    ['score', 'Вот это игра!', null, 'Это восклицание. Оно выражает эмоцию.'],
    ['shape', 'У квадрата 10 сторон, и все равные.', 0, 'У квадрата четыре стороны. Ошибочное утверждение тоже является высказыванием.'],
    ['shape', 'Все стороны квадрата равны.', 1, 'Это свойство любого квадрата.'],
    ['shape', 'Синий квадрат.', null, 'Назван предмет. Сравни с утверждением «Этот квадрат синий».'],
    ['book', 'История – интересный предмет.', null, 'Это оценка. По какому общему признаку решить, интересен ли предмет?'],
    ['book', 'По мнению Ани, история – интересный предмет.', 1, 'Теперь можно проверить, что именно сказала Аня. Её слова записаны на карточке.'],
    ['city', 'В городе N живут более 2 миллионов человек.', null, 'Город не указан. Подставь конкретное название.'],
    ['city', 'В Москве живут более 2 миллионов человек.', 1, 'Город указан. Численность населения можно проверить, даже если ты её не помнишь.'],
    ['math', 'Сумма X и Y равна 36.', null, 'Без значений X и Y ответ меняется. Например, 20 + 16 = 36, а 20 + 15 ≠ 36.'],
    ['math', 'Сумма 20 и 15 равна 36.', 0, 'Теперь оба числа известны. 20 + 15 = 35, поэтому высказывание ложно.']
  ];
  const scenes = {
    score: `<rect width="300" height="210" fill="#121e29"/>
      <text x="150" y="36" font-size="16" fill="#d0dfeb" letter-spacing="3">КОНЕЦ МАТЧА</text>
      <rect x="14" y="55" width="130" height="139" rx="12" fill="#a2cfff"/>
      <rect x="156" y="55" width="130" height="139" rx="12" fill="#ffb6a8"/>
      <g font-size="18"><text x="79" y="89">Синие</text><text x="221" y="89">Красные</text></g>
      <g font-size="67"><text x="79" y="164">68</text><text x="221" y="164">66</text></g>`,
    shape: `<path d="M82 37h136v136H82Z" fill="#669fdb" stroke="#244976" stroke-width="4"/>
      <path d="M82 56h19V37M82 154h19v19M199 37v19h19M199 173v-19h19M150 28v18m0 118v18M73 105h18m118 0h18" fill="none" stroke="#244976" stroke-width="4"/>`,
    book: `<path d="M40 42h163l52 24v98l-24 22H40Z" fill="#886abc"/>
      <path d="M54 39h192v128H54Z" fill="#fff3cd"/>
      <text x="150" y="77" font-size="21">Аня</text><text x="150" y="111" font-size="19">«Мне интересна</text>
      <text x="150" y="137" font-size="19">история!»</text>`,
    city: `<path d="M0 210v-94h50v94m10 0V52h61v158m10 0V91h76v119m11 0V29h56v181" fill="#5a89a0"/>
      <path d="M17 143h22m42-65h24M81 107h24m44 12h33m52-62h24m-24 28h24" stroke="#ffe0a2" stroke-width="12"/>
      <rect x="79" y="139" width="143" height="51" rx="8" fill="#ffefc3"/><text x="150" y="173" font-size="26">Город</text>`,
    math: '<text x="150" y="118" font-size="36">X + Y = 36</text>'
  };

  function note(text) {
    return `<details class="logicx-note"><summary>${icon('book')} В тетрадь</summary>${text}</details>`;
  }
  function choices(key, names, current = 0) {
    return names.map((name,i) => `<button data-${key}="${i}" aria-pressed="${current === i}">${name}</button>`).join('');
  }
  function select(root, key, index) {
    root.querySelectorAll(`[data-${key}]`).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
  }
  function negate(value) {
    return `<span class="logicx-bar"><span class="logicx-sr">НЕ (</span>${value}<span class="logicx-sr">)</span></span>`;
  }

  const operations = [
    {
      tab:'НЕ', name:'Операция НЕ (Инверсия)', formula:negate('A'), other:'НЕ A', python:'not A', cpp:'!A',
      calc:a=>1-a, switches:['A'], rule:'Лампа горит при выключенном A.'
    },
    {
      tab:'И', name:'Операция И (Логическое умножение, конъюнкция)', formula:'A ∧ B', other:'A · B, A &amp; B', python:'A and B', cpp:'A &amp;&amp; B',
      calc:(a,b)=>a*b, switches:['A','B'], rule:'Лампа горит, когда включены оба выключателя.'
    },
    {
      tab:'ИЛИ', name:'Операция ИЛИ (логическое сложение, дизъюнкция)', formula:'A ∨ B', other:'A + B', python:'A or B', cpp:'A || B',
      calc:(a,b)=>Math.max(a,b), switches:['A','B'], rule:'Достаточно одного включённого выключателя. При 11 лампа тоже горит.'
    },
    {
      tab:'XOR', name:'Операция «исключающее ИЛИ» (сложение по модулю 2)', formula:'A ⊕ B', other:'A xor B', python:'A != B', cpp:'A != B',
      calc:(a,b)=>a^b, order:[3,1,2,0],
      task:'К обеду можно выбрать ровно один напиток – сок или чай.',
      facts:[['Сок не выбран','Выбран сок'],['Чай не выбран','Выбран чай']],
      ask:'Заказ оформлен по правилу?', rule:'Значения должны различаться. При 11 обычное ИЛИ даёт 1, а XOR даёт 0.',
      expansion:`A ⊕ B = ${negate('A')} · B + A · ${negate('B')}`
    },
    {
      tab:'Импликация', name:'Импликация («если …, то …»)', formula:'A → B', other:'A ⇒ B', python:'(not A) or B', cpp:'!A || B',
      calc:(a,b)=>Number(a<=b), order:[2,1,0,3],
      task:'«Если команда выиграет, то я угощу всех пиццей», – пообещал тренер.',
      facts:[['Команда проиграла','Команда выиграла'],['Пиццы не было','Тренер купил всем пиццу']],
      ask:'Ситуация согласуется с обещанием?', rule:'Нарушение только одно – победа без пиццы.',
      reasons:['При поражении тренер ничего не обещал.','Угостить после поражения можно. Обещание этого не запрещает.','Команда выиграла, а угощения не было. Обещание нарушено.','Команда выиграла и получила обещанную пиццу.'],
      identity:`A → B = ${negate('A')} + B`
    },
    {
      tab:'Эквивалентность', name:'Эквивалентность («тогда и только тогда»)', formula:'A ↔ B', other:'A ≡ B', python:'A == B', cpp:'A == B',
      calc:(a,b)=>Number(a===b), order:[0,1,2,3],
      task:'Значок выдаётся тогда и только тогда, когда пройдены все уровни.',
      facts:[['Остались уровни','Все уровни пройдены'],['Значка нет','Значок выдан']],
      ask:'Игра соблюдает правило?', rule:'Значения должны совпадать. Два нуля тоже подходят.',
      identity:'Эквивалентность',
      expansion:`A ↔ B = ${negate('A ⊕ B')} = ${negate('A')} · ${negate('B')} + A · B`
    },
    {
      tab:'И-НЕ', name:'Штрих Шеффера («И-НЕ»)', formula:'A | B', other:'A ↑ B', python:'not (A and B)', cpp:'!(A &amp;&amp; B)',
      calc:(a,b)=>1-a*b, order:[2,3,1,0],
      task:'В купе два места. Если хотя бы одно свободно, можно купить билет.',
      facts:[['Первое место свободно','Первое место занято'],['Второе место свободно','Второе место занято']],
      ask:'Можно купить билет?', rule:'Билетов нет, только если оба места заняты.',
      identity:`A | B = ${negate('A ∧ B')}`
    },
    {
      tab:'ИЛИ-НЕ', name:'Стрелка Пирса («ИЛИ-НЕ»)', formula:'A ↓ B', other:negate('A ∨ B'), python:'not (A or B)', cpp:'!(A || B)',
      calc:(a,b)=>1-Math.max(a,b), order:[0,1,2,3],
      task:'Студия свободна, если в ней нет ни записи, ни репетиции.',
      facts:[['Записи нет','Идёт запись'],['Репетиции нет','Идёт репетиция']],
      ask:'Студия свободна?', rule:'Обе активности должны отсутствовать.'
    }
  ];
  const pairs = [[0,0],[0,1],[1,0],[1,1]];
  function table(head, rows) {
    return `<table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function inputs(labels) {
    return labels.map((label,i)=>`<button data-bit="${i}">${label}<b></b></button>`).join('');
  }
  function mountBits(root, bits, update) {
    const buttons = root.querySelectorAll('[data-bit]');
    function render() {
      buttons.forEach((button,i)=>{
        button.setAttribute('aria-pressed',!!bits[i]);
        button.querySelector('b').textContent = bits[i];
      });
      update(...bits);
    }
    buttons.forEach((button,i)=>button.onclick=()=>{
      bits[i] = 1-bits[i];
      render();
    });
    render();
  }
  function expressions() {
    return `<div class="demo" data-demo>
        <h2>Порядок действий</h2>
        <div class="pair"><ol class="logicx-order" start="0">
          <li>Скобки</li>
          <li>Отрицание (НЕ)</li>
          <li>Логическое умножение (И)</li>
          <li>Логическое сложение (ИЛИ) и исключающее ИЛИ (XOR)</li>
          <li>Импликация</li>
          <li>Эквивалентность</li>
        </ol>
        <div><h3>Вычисли по шагам</h3>
        <p>Пусть A = 0, B = 1 и C = 0. Найди значение ${negate('A')} · B + C.</p>
        <div data-walk aria-live="polite" aria-atomic="true"></div>
        </div></div>
      </div>
      <div class="demo" data-demo hidden>
        <h2>Как опровергнуть фразу?</h2>
        <p>«Свет включён и дверь открыта».</p>
        <div class="logicx-row">${inputs(['A – свет включён','B – дверь открыта'])}</div>
        <div class="logicx-equation" aria-live="polite"></div>
        <p>Достаточно, чтобы не выполнялось хотя бы одно условие.</p>
        <details><summary>Отрицание</summary><p>«Свет выключен или дверь закрыта».</p>
          <p class="logicx-identity">${negate('A · B')} = ${negate('A')} + ${negate('B')}</p>
          <p>А если в исходной фразе стоит «или»?</p>
          <p class="logicx-identity">${negate('A + B')} = ${negate('A')} · ${negate('B')}</p>
        </details>
      </div>
      <div class="demo" data-demo hidden>
        <h2>Как вернуть исходное значение?</h2>
        <p>Применим одну операцию дважды. На втором шаге берём результат первого. Если при любом выборе входов снова получаем A, операция обратима в этом смысле.</p>
        <div class="logicx-row">${choices('undo',['НЕ','XOR','И'])}</div>
        <div class="logicx-reverse"></div>
        ${note(`<p>Двойное отрицание &nbsp; ${negate(negate('A'))} = A</p>
          <p>Дважды XOR с одним и тем же B &nbsp; (A ⊕ B) ⊕ B = A</p>`)}
      </div>
      <div class="demo" data-demo hidden>
        <h2>Сколько операций с двумя переменными?</h2>
        <p>Меняй последний столбец. Получится ли собрать ИЛИ?</p>
        <div class="pair">
          ${table(['A','B','F'],pairs.map(([a,b],i)=>[a,b,`<button data-out="${i}" aria-pressed="false" aria-label="F при A = ${a}, B = ${b}">0</button>`]))}
          <div><div class="logicx-equation" aria-live="polite"></div>
            <details><summary>Сколько вариантов?</summary>
              <p>Четыре строки. В каждой независимо выбираем 0 или 1.</p>
              <p class="logicx-identity">2 · 2 · 2 · 2 = 2⁴ = 16</p>
              <p>Любую из этих операций можно выразить через НЕ, И, ИЛИ.</p>
            </details>
          </div>
        </div>
      </div>`;
  }
  function mountExpressions(root) {
    const demos = root.querySelectorAll('[data-demo]');
    const steps = [
      ['<mark>'+negate('0')+'</mark> · 1 + 0', 'Сначала инверсия. НЕ 0 даёт 1.'],
      ['<mark>1 · 1</mark> + 0', 'Теперь И. Оба значения равны 1, получаем 1.'],
      ['<mark>1 + 0</mark>', 'Осталось ИЛИ. Достаточно одной единицы.'],
      ['1', 'Ответ получен. Что изменится, если взять A = 1?']
    ];
    let step = 0;
    const advance = {};
    function renderStep() {
      const [formula, hint] = steps[step];
      root.querySelector('[data-walk]').innerHTML =
        `<p class="logicx-equation">${formula}</p><p>${hint}</p>`;
      advance.textContent = ['Выполнить НЕ','Выполнить И','Выполнить ИЛИ','Сначала'][step];
    }
    advance.onclick = () => {
      step = (step + 1) % steps.length;
      renderStep();
    };
    renderStep();
    const [, negative, reverse, count] = demos;
    mountBits(negative,[1,1],(a,b)=>{
      negative.querySelector('.logicx-equation').innerHTML = `A · B = ${a*b}　 ${negate('A · B')} = ${1-a*b}`;
    });
    const example = reverse.querySelector('.logicx-reverse');
    function explain(i) {
      select(reverse,'undo',i);
      const op = operations[[0,3,1][i]];
      const bits = [[1],[1,1],[1,0]][i];
      example.innerHTML = `<div class="logicx-row">${inputs(i ? ['A','B'] : ['A'])}
        ${i ? '<span>На обоих шагах берём одно и то же B.</span>' : ''}</div>
        <div aria-live="polite"></div>`;
      mountBits(example,bits,(a,b)=>{
        const first = op.calc(a,b), last = op.calc(first,b);
        const step = v=>op.formula.replace('A',v).replace('B',b);
        const why = [
          'Первое НЕ меняет значение на противоположное. Второе НЕ возвращает исходное.',
          b ? 'XOR с 1 дважды меняет значение на противоположное.' : 'XOR с 0 оба раза оставляет значение без изменения.',
          'И с нулём всегда даёт 0. Если A = 1 и B = 0, единицу уже не вернуть.'
        ][i];
        example.querySelector('[aria-live]').innerHTML = `<div class="logicx-steps">
          <div><small>Шаг 1</small>${step(a)} = ${first}</div>
          <div><small>Шаг 2</small>${step(first)} = ${last}</div></div>
          <p><b>${a===last?'Получили исходное A.':'Исходное A потеряно.'}</b> ${why}</p>`;
      });
    }
    reverse.querySelectorAll('[data-undo]').forEach((btn,i)=>btn.onclick=()=>explain(i));
    explain(0);
    const names = ['0','И',`A · ${negate('B')}`,'A',`${negate('A')} · B`,'B','XOR','ИЛИ','ИЛИ-НЕ','Эквивалентность',negate('B'),'B → A',negate('A'),'A → B','И-НЕ','1'];
    const outputs = count.querySelectorAll('[data-out]');
    function identify() {
      const column = Array.from(outputs,button=>button.textContent).join('');
      count.querySelector('.logicx-equation').innerHTML = `${column} → ${names[parseInt(column,2)]}`;
    }
    outputs.forEach(button=>button.onclick=()=>{
      button.textContent = 1-Number(button.textContent);
      button.setAttribute('aria-pressed',button.textContent==='1');
      identify();
    });
    identify();
    return advance;
  }

  function practice() {
    const tasks = [
      ['Запиши два высказывания вместо фразы «X больше 8». Одно истинное, другое ложное.',
        'Например, «12 больше 8» – истина. «3 больше 8» – ложь.'],
      ['Запиши отрицание фразы «Файл сохранён и окно закрыто».',
        'Файл не сохранён или окно не закрыто. Достаточно одного нарушения.'],
      [`Построй таблицу истинности для (A + B) · ${negate('A · B')}. Узнай операцию.`,
        table(['A','B','A + B',negate('A · B'),'F'],pairs.map(([a,b])=>[a,b,Math.max(a,b),1-a*b,a^b]))+'Это исключающее ИЛИ.'],
      [`Вычисли (A + C) · (B + C) + A · ${negate('B')} при A = 1, B = 0, C = 0. Запиши промежуточные значения.`,
        `(1 + 0) · (0 + 0) + 1 · ${negate('0')} = 1 · 0 + 1 · 1 = 0 + 1 = 1.`]
    ];
    return `<details class="lesson-notes"><summary>Весь конспект для тетради</summary>
      <div data-statements-note></div>
      <h3>Логические операции</h3>
      <p>0 – ложь, 1 – истина. Для каждой операции указаны наборы значений, при которых результат равен 1.</p>
      ${operations.map(op=>{
        const rows = op.switches?.length===1 ? [[0],[1]] : pairs;
        const inputs = rows.filter(row=>op.calc(...row)).map(row=>row.join('')).join(', ');
        return `<p><b>${op.name}</b> &nbsp; ${op.formula}<br>Результат 1 при ${rows.length===2?'A':'AB'} = ${inputs}.</p>`;
      }).join('')}
      <div data-laws-note></div>
    </details><h2>Самостоятельно в тетради</h2><ol class="logicx-tasks">${tasks.map(([task,solution])=>
      `<li>${task}<details><summary>Сверить</summary>${solution}</details></li>`).join('')}</ol>`;
  }

  // Упражнения на те же умения, что и в тесте № 17, с другими условиями.
  const quiz = [
    ['Какие фразы являются высказываниями?',
      ['У треугольника четыре стороны.', 'Открой окно.', 'Завтра понедельник?', 'В неделе семь дней.', 'В городе N есть метро.'], [0,3],
      'Ложное утверждение тоже подходит. В последней фразе город не указан.'],
    ['Кто разработал основы алгебры логики?',
      ['Блез Паскаль','Аристотель','Джордж Буль','Клод Шеннон'], [2], 'Алгебру логики также называют булевой алгеброй.'],
    ['Как записать конъюнкцию?', ['A ∨ B','A ∧ B',negate('A'),'A ⊕ B'], [1], 'Конъюнкция – это И. Нужны две единицы.'],
    ['У какой операции результат равен 0 только для пары 00?',
      ['Конъюнкция','Импликация','Дизъюнкция','Исключающее ИЛИ'], [2], 'У обычного ИЛИ достаточно одной единицы.'],
    ['«Лампа горит тогда и только тогда, когда цепь замкнута». Какая это операция?',
      ['Импликация','Эквивалентность','Дизъюнкция','Инверсия'], [1], 'Значения должны совпадать в обоих направлениях.'],
    ['«Если число делится на 10, то оно делится на 5». Какая это операция?',
      ['Конъюнкция','Эквивалентность','Импликация','Дизъюнкция'], [2], '«Если …, то …» записывают стрелкой →.'],
    ['Какие выражения всегда равны 0?',
      [`A · ${negate('A')}`,'A xor 0','0 · A','A + A','A xor A'], [0,2,4], 'Подставь по очереди 0 и 1. У XOR равные входы дают ноль.'],
    ['Какие выражения всегда равны 1?',
      ['A · 1',`A + ${negate('A')}`,'A xor 1','1 + A','(A xor A) xor 1'], [1,3,4], 'Проверь оба значения A. Запись xor означает ⊕.'],
    ['Сколько разных последних столбцов может быть в таблице истинности операции с двумя переменными?',
      null,'16','Для каждой из четырёх строк есть два варианта. Перемножь числа вариантов.'],
    ['Какие из этих операций всегда возвращают A после двух применений? В обоих шагах B одинаково.',
      ['И','НЕ','ИЛИ','Импликация','XOR'], [1,4], 'Два отрицания отменяют друг друга. Для XOR проверь отдельно B = 0 и B = 1.'],
    ['Вычисли (A + B) · (A + C) + B · C при A = 0, B = 1, C = 1.',
      null,'1','В обеих скобках получается 1. Вспомни, чему равно логическое 1 + 1.'],
    [`Какой операции равносильно ${negate('X')} ∨ Y?`,
      ['Y → X','X ↔ Y','X → Y','X ∧ Y'], [2], 'Выражение ложно только при X = 1 и Y = 0.'],
    [`Что задаёт выражение (A ∧ ${negate('B')}) ∨ (${negate('A')} ∧ B)?`,
      ['Эквивалентность','Сложение по модулю 2','И','Обычное ИЛИ'], [1], 'Единица получается только для пар 10 и 01.'],
    ['Выбери отрицание фразы «Идёт дождь и дует ветер».',
      ['Нет дождя и нет ветра.', 'Идёт дождь или дует ветер.', 'Нет дождя или нет ветра.', 'Нет дождя и дует ветер.'], [2],
      'Достаточно, чтобы хотя бы одно из двух утверждений было ложным.']
  ];

  // В общей компьютерной аудитории ответы остаются только в этой вкладке.
  function remember(key,value) {
    try { const slot=route+':v1:'+key;
      if(window.sborkaStudy?.active)window.sborkaStudy.storage.setItem(slot,JSON.stringify(value));
      else drafts.setItem(slot,JSON.stringify(value)); }
    catch { /* Урок работает и при запрете хранилища. */ }
  }
  function recall(key) {
    try { const slot=route+':v1:'+key;
      return JSON.parse(window.sborkaStudy?.active?window.sborkaStudy.storage.getItem(slot):drafts.getItem(slot)); }
    catch { return null; }
  }
  const topics = ['Высказывания','Алгебра логики','Конъюнкция','Дизъюнкция',
    'Эквивалентность','Импликация','Тождества','Тождества','Число операций',
    'Обратимость','Порядок действий','Импликация','Исключающее ИЛИ','Отрицание фразы'];

  const labels=[sections[0],...operations.map(op=>op.tab),'Порядок действий','Отрицание фразы','Обратимость','Сколько операций?',sections[3],sections[4]];
  const group=i=>i===0?0:i<9?1:i<13?2:i-10;
const glyph=path=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const styles=`#logic10.deck{max-width:1160px;margin:auto;padding:0 2%;font-size:clamp(17px,1.45vw,22px);line-height:1.55}
#logic10.deck.wide{position:fixed;inset:0;background:var(--bg);overflow:auto;z-index:9999}

#logic10.deck:fullscreen,#logic10.deck.wide{max-width:none;padding:0 5vw}
.deck .bar,.deck .foot,.deck .tools{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.deck .bar{padding:12px 0;border-bottom:1px solid #41454b;font-size:16px}
.deck .bar a,.deck .foot a{color:inherit;text-decoration:none}
#logic10.deck button,.deck select{background:transparent;color:#d4d8df;font:inherit;padding:8px 12px;border:0;cursor:pointer;min-height:44px}
#logic10.deck button:hover,.deck select:hover{background:#30343b}
#logic10.deck article{border:0;background:none;box-shadow:none;padding:clamp(24px,6vh,76px) 0 24px}
.deck small{color:#ffbd83;font-weight:600;letter-spacing:.04em}
#logic10.deck h1{font-size:clamp(28px,3vw,46px);margin:8px 0 18px;line-height:1.13;letter-spacing:-.03em}
.deck .pair{display:grid;grid-template-columns:42fr 58fr;gap:4%;align-items:start}
.deck .pair>*{min-width:0}
.deck .formula{font:1.16em/1.65 Georgia,serif;margin:16px 0}
#logic10.deck .primary{background:#ffb46f;color:#281b10;font-weight:700;padding:12px 24px}
#logic10.deck{max-width:1320px;padding-inline:1%;--edge:#383d46}
#logic10.deck.wide{position:fixed;inset:0;background:var(--bg);overflow:auto;z-index:9999}

#logic10.deck:fullscreen,#logic10.deck.wide{padding:1vh 4vw;max-width:none}
.deck .bar{border:0;gap:12px;padding:14px 0 6px}
.deck .bar b{font-size:23px;letter-spacing:-.04em}
.deck .tag{font-size:14px;color:#c4c9d1;border:1px solid var(--edge);border-radius:8px;padding:3px 8px}
.deck .bar a,.deck .tools,.deck .terminal,.deck .menuTitle,#logic10.deck button{display:flex;align-items:center;gap:8px}
#logic10.deck button:hover{box-shadow:none}
#logic10.deck .primary:hover{background:#ffc88f}
#logic10.deck #contents{margin-left:auto}
.deck .rail{display:flex;gap:5px}
#logic10.deck .rail button{display:block;flex:1;padding:9px 0;min-height:26px;border-radius:4px}
.deck .rail button:before{content:"";display:block;height:6px;border-radius:3px;background:var(--tone);opacity:.28}
.deck .rail button:is(.solved,:hover,[aria-current]):before{opacity:1}
.deck .rail button[aria-current]:before{box-shadow:0 0 0 2px var(--bg),0 0 0 3px var(--tone)}
#logic10.deck article{padding:22px 0 20px}
.deck .pair{grid-template-columns:45fr 55fr;gap:3.6%;align-items:stretch}
.deck small{font-size:15px;color:var(--tone);letter-spacing:.02em}
#logic10.deck h1{font-size:clamp(29px,2.55vw,37px);margin:7px 0 20px}
.deck .formula{background:linear-gradient(110deg,#262a33aa,#21242a44),radial-gradient(ellipse at 0 0,#51658444,transparent 75%),linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:auto,auto,23px 23px,23px 23px;padding:16px;border:1px solid #ffffff0f;border-radius:15px;font-size:clamp(21px,1.88vw,28px)}
.deck .foot{border-top:1px solid var(--edge);padding-top:14px}
.deck dialog{background:#21242b;border:1px solid #454c58;color:#f4f4f6;padding:18px;border-radius:18px;width:min(470px,94vw);max-height:80vh;overflow:auto}
.deck dialog::backdrop{background:#08090bc9}
.deck .menuTitle{justify-content:space-between;margin-bottom:8px}
#logic10.deck dialog button{text-align:left;font-size:16px;width:100%}
#logic10.deck dialog #close{width:auto}
.deck dialog button[aria-current]{background:#373d47!important}
.deck .index{color:var(--tone);min-width:26px}
@media(max-width:800px){
#logic10.deck{padding:0}
.deck .bar{gap:6px}
.deck .bar b{font-size:19px}
.deck .bar a svg{width:32px}
.deck .bar button span{display:none}
#logic10.deck .bar button{padding:8px}
.deck .rail{gap:3px}
#logic10.deck article{padding-top:8px}

}#logic10{color:#f4f4f6;--bg:#181b20;color-scheme:dark}
#logic10 [hidden]{display:none!important}
#logic10 .bar a svg{width:40px;height:44px;color:#ffbb74;filter:drop-shadow(0 2px 6px #ffae5238)}
#logic10 button{border-radius:10px;justify-content:center;box-shadow:none}
#logic10 dialog button{justify-content:flex-start}
#logic10 article{min-height:clamp(335px,53vh,590px);overflow-wrap:anywhere}
#logic10 h2{font-size:clamp(26px,2.55vw,37px);letter-spacing:-.03em;line-height:1.18;margin:7px 0 20px}
#logic10 .foot .primary{margin-left:auto}
#logic10 .logicx-sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
#logic10 .logicx-bar{display:inline-block;border-top:1.6px solid currentColor;padding-top:.12em;line-height:1.12;white-space:nowrap;vertical-align:baseline}
#logic10 .logicx-row,#logic10 .logicx-steps{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}
#logic10 .logicx-equation,#logic10 .logicx-identity{font:1.45em/1.6 Georgia;color:#ffcf99}
#logic10 .formula{text-align:center;font-size:1.65em;color:#ffce99}
#logic10 .bench{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:18px;background:radial-gradient(ellipse at 10% 12%,#38405155,transparent 65%),#20242c;border:1px solid var(--edge);border-radius:18px;padding:22px}
#logic10 .lamp{text-align:center}
#logic10 .lamp svg{display:block;width:94px;margin:12px auto;color:#687183}
#logic10 .lamp.on svg{color:#ffd183;filter:drop-shadow(0 0 22px #ffc26170)}
#logic10 .bench .logicx-row{justify-content:center}
#logic10 button:is([data-bit],[data-out],[data-undo]){background:#303845;border:1px solid #495363;min-width:44px}
#logic10 button[aria-pressed=true]{color:#a7f4ce;background:#21483f;border-color:#639e89}
#logic10 table{border-collapse:collapse;text-align:center;width:100%;font-size:1.14em}
#logic10 :is(th,td){padding:10px 4px;border-bottom:1px solid #414957;text-align:center}
#logic10 th{color:#ffd29e}
#logic10 tr.active td{background:#294843;color:#a6f6d4;font-weight:bold}
#logic10 :is(summary,select){cursor:pointer;color:#a9d2ff}
#logic10 summary{padding:9px 0}
#logic10 summary svg{width:20px;vertical-align:middle}
#logic10 :is(input,select){font:inherit;accent-color:#ffb46f}
#logic10 :is(select,input[type=text]){padding:8px 12px;background:#232832;border:1px solid #4a5464;border-radius:10px;max-width:100%}
#logic10 label{display:flex;align-items:center;gap:12px;min-height:48px;cursor:pointer;border-bottom:1px solid var(--edge)}
#logic10 label:has(:checked){color:#ffd09b}
#logic10 [role=status]{color:#ffb9a2;margin-top:14px}
#logic10 [role=status].ok{color:#99edc6}
#logic10 .scene{max-width:265px;width:100%;display:block;margin:auto;text-anchor:middle;fill:#1d2735}
#logic10 mark{background:#ffc790;color:#201820}
#logic10 .logicx-tasks li{margin-block:14px}
#logic10 .rail button.visited:before{opacity:.6}
#logic10 .rail button[aria-current]:before{opacity:1}
#logic10 .rail button.solved:before{background:#99edc6;opacity:1}
#logic10 :focus-visible{outline:2px solid #ffd09b;outline-offset:2px}
@media(min-width:801px) and (max-height:820px){
#logic10.deck{font-size:17px}
#logic10.deck article{padding:10px 0}
#logic10.deck .bar{padding:6px 0 0}
#logic10.deck .formula{margin:8px 0;padding:10px}
#logic10.deck h1{font-size:29px;margin:6px 0 12px}
#logic10.deck .expr :is(th,td){padding:3px}
#logic10.deck .laws .lawRule{padding:6px 0}
#logic10.deck .laws .venn{max-width:400px}
}
@media(max-width:800px){
#logic10 .pair{grid-template-columns:100%;gap:16px}
#logic10 .bench{padding:12px;gap:8px}
#logic10 .bar b{flex:1;min-width:0;font-size:17px}
#logic10 .bar a svg{width:29px}
#logic10 article{min-height:0}
#logic10 .rail button{min-width:0;min-height:44px}
#logic10 .scene{max-width:190px}
#logic10 .logicx-tasks{padding-left:22px}
#logic10 .logicx-tasks table{font-size:.87em}
}
`;
  function page(){
    return shell(title,labels,group,`        <section class="pair" hidden>
          <div><h1>Высказывания</h1><div data-definition><p><b>Логическое высказывание</b> – это повествовательное предложение, про которое можно однозначно сказать, истинно оно или ложно.</p>
          <p>0 – ложь, 1 – истина.</p>
          <p><b>Алгебра логики</b> – это математический аппарат, с помощью которого записывают, вычисляют, упрощают и преобразуют логические высказывания.</p>
          <p>Джордж Буль разработал основы алгебры логики.</p></div></div>
          <div><svg class="scene" viewBox="0 0 300 210" role="img"></svg><div data-claim></div></div>
        </section>
        <section hidden></section>
        <section hidden>${expressions()}</section>
        <section hidden>${practice()}</section>
        <section hidden></section>
`);
  }
  function shell(title,labels,group,body){
    const items=labels.map((name,i)=>{
      const tone=['#ffba88','#ffba88','#c5b2ff','#93caff','#ffd379'][group(i)];
      return `data-jump="${i}" style="--tone:${tone}" aria-label="${name}"`;
    });
    const menu=items.map((attrs,i)=>`<button ${attrs}><span class="index">${i+1}</span>${labels[i]}</button>`).join('');
    return `<div id="logic10" class="deck"><style>${styles}</style>
      <div class="bar"><a href="#/class/10/lessons/logic" title="К занятиям по логике" aria-label="К занятиям по логике">${bulb}</a><b>${title}</b>
      <span class="where" aria-live="polite"></span><button id="contents" aria-label="Содержание урока" aria-haspopup="dialog">${glyph('M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1')}<span>Содержание</span></button>
      ${'<button id="expand" aria-label="Полноэкранный режим" title="Полноэкранный режим">'+glyph('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')+'</button>'}</div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание урока</b><button id="close" aria-label="Закрыть">${glyph('M5 5l14 14M19 5L5 19')}</button></div>${menu}<div data-options></div><button id="archive">К занятиям по логике →</button></dialog>

      <nav class="rail" aria-label="Карточки">${items.map(attrs=>`<button ${attrs}></button>`).join('')}</nav>
      <article>
        ${body}
      </article>
      <div class="foot"><button id="back">← Назад</button><button class="primary">Далее →</button></div>
    </div>`;
  }

  function operation(area,op,bits){
    const rows=bits.length===1?[[0],[1]]:pairs;
    area.innerHTML=`<div class="pair"><div><h1>${['Инверсия','Конъюнкция','Дизъюнкция'][operations.indexOf(op)]||op.name}</h1>
      ${op.switches?'<p>'+['Операция НЕ','Операция И – логическое умножение','Операция ИЛИ – логическое сложение'][operations.indexOf(op)]+'</p>':''}
      <div class="formula">${op.formula}　<span style="color:#c3cede;font-size:.73em">${op.other}</span></div>
      <p>${op.task||''}</p><p>${op.rule}</p>
      ${op.switches?'<p class="logicNote"><b>В тетрадь</b>　'+['Инверсия меняет значение на противоположное. Черта относится ко всему выражению под ней.','Конъюнкция равна 1 только на наборе 11.','Дизъюнкция равна 0 только на наборе 00.'][operations.indexOf(op)]+'</p>':''}
      ${op.identity&&op.identity!=='Эквивалентность'?`<p class="logicx-identity">${op.identity}</p>`:''}
      ${op.expansion?`<details><summary>Через НЕ, И, ИЛИ</summary>${op.expansion}</details>`:''}
      <details><summary>Python и C++</summary><p>Python　<code>${op.python}</code></p><p>C++　<code>${op.cpp}</code></p></details></div>
      <div class="bench"><div><div class="logicx-row">${inputs(op.switches||['A','B'])}</div>
      <div class="lamp">${op.switches?bulb:''}<div aria-live="polite"></div></div></div>
      ${table([...(op.switches||['A','B']),op.formula],rows.map(r=>[...r,op.calc(...r)]))}</div></div>`;
    const indicator=area.querySelector('.lamp');
    mountBits(area,bits,(a,b)=>{
      const value=op.calc(a,b),j=bits.length===1?a:2*a+b;
      indicator.classList.toggle('on',!!value);
      indicator.lastElementChild.innerHTML=op.switches?
        `<b>F = ${value}</b><br>${value?'Горит':'Не горит'}`:
        bits.map((v,k)=>`<p>${'AB'[k]} = ${v}　«${op.facts[k][1]}»</p>`).join('')+
        `<b>${op.ask} ${value?'Да':'Нет'}</b><p>${op.reasons?.[j]||''}</p>`;
      area.querySelectorAll('tbody tr').forEach((row,k)=>row.classList.toggle('active',k===j));
    });
  }
  function mount(main){
    const root=main.querySelector('#logic10'), get=s=>root.querySelector(s);
    const panels=root.querySelectorAll('section'),menu=get('dialog'),primary=get('.primary'),back=get('#back');
    const visited=new Set(recall('visited')||[]);
    const bits=operations.map(op=>op.switches?.map(()=>0)||[1,0]);
    const state=recall('quiz')||{current:0,drafts:[],solved:[],mistakes:[]};
    const save=()=>remember('quiz',state);
    let current,example=recall('example')||0;
    state.claims??={};
    const walk=mountExpressions(panels[2]);
    get('[data-statements-note]').innerHTML=get('[data-definition]').innerHTML;
    get('[data-laws-note]').innerHTML=get('[data-demo] .logicx-order').outerHTML+get('.logicx-note').innerHTML.replace(/<summary[\s\S]*?<\/summary>/,'');
    function list(items,index){
      return `<select aria-label="Выбрать задание">${items.map((item,k)=>`<option value="${k}" ${k===index?'selected':''}>${item}</option>`).join('')}</select>`;
    }
    function feedback(ok,text){
      const out=get('section:not([hidden]) [role=status]');
      out.classList.toggle('ok',ok);
      out.textContent=text;
    }
    function showExample(){
      const [scene,phrase,value,reason]=statements[example];
      get('.scene').innerHTML=scenes[scene];
      get('.scene').setAttribute('aria-label',scene==='score'?'Синие 68, красные 66':phrase);
      get('[data-claim]').innerHTML=
        `<h2>${phrase}</h2>${['Не высказывание','Ложное высказывание','Истинное высказывание'].map((t,j)=>`<label><input type="radio" name="claim" value="${j}">${t}</label>`).join('')}<div role="status"></div>`;

      remember('example',example);
      primary.textContent='Проверить';
      const claim=get('[data-claim]');
      const previous=state.claims[example];
      if(previous)claim.querySelectorAll('input')[previous.value].checked=true;
      claim.onchange=e=>{state.claims[example]={value:e.target.value};save();feedback(false,'');};
      function passedClaim(){
        claim.querySelectorAll('input').forEach(el=>el.disabled=true);
        primary.textContent='Далее →';
        primary.onclick=()=>{if(example<statements.length-1){example++;open(0);}else open(1);};
      }
      if(previous?.ok){feedback(true,'Верно. '+reason);passedClaim();return;}
      primary.onclick=()=>{
        const choice=get('[name=claim]:checked');
        if(!choice)return feedback(false,'Выбери ответ.');
        const ok=+choice.value===(value===null?0:value+1);
        window.sborkaStudy?.record('quiz','Высказывания '+(example+1),choice.parentNode.textContent,ok);
        feedback(ok,(ok?'Верно. ':'Проверь свой выбор. ')+reason);
        state.claims[example]={value:choice.value,ok};save();
        if(ok)passedClaim();
      };
    }
    function test(){
      const i=state.current,area=panels[4];
      if(i===quiz.length&&state.solved.length===quiz.length){
        const review=[...new Set(state.mistakes.map(j=>topics[j]))];
        area.innerHTML=`<h1>Проверка завершена</h1><p>С первой попытки решено ${quiz.length-state.mistakes.length} из ${quiz.length}.</p><p>${review.length?'Повтори темы: '+review.join(', '):'Все задания решены с первой попытки.'}</p>`;
        area.insertAdjacentHTML('beforeend','<a href="#/class/10/lessons/logic">К занятиям по логике →</a>');primary.textContent='Пройти ещё раз';
        primary.onclick=()=>{Object.assign(state,{current:0,drafts:[],solved:[],mistakes:[]});save();open(14);};
        return;
      }
      const [question,options,answer,reason]=quiz[i],many=options&&answer.length>1;
      area.innerHTML=
        `<form><h1>${question}</h1>${options?`<p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>`+options.map((t,k)=>`<label><input type="${many?'checkbox':'radio'}" name="choice" value="${k}"><span>${t}</span></label>`).join(''):'<label>Ответ <input name="number" type="text" inputmode="numeric"></label>'}<div role="status"></div></form>`;
      const form=area.querySelector('form'),fields=[...form.querySelectorAll('input')];

      fields.forEach((f,j)=>{if(options)f.checked=!!state.drafts[i]?.[j];else f.value=state.drafts[i]?.[j]||'';});
      form.oninput=()=>{state.drafts[i]=fields.map(f=>options?f.checked:f.value);save();feedback(false,'');};
      function passed(){
        fields.forEach(f=>f.disabled=true);
        feedback(true,'Верно. '+reason);
        const done=state.solved.length===quiz.length;
        primary.textContent=done?'Итоги':'Далее →';
        primary.onclick=()=>{
          let j=(i+1)%quiz.length;
          if(!done)while(state.solved.includes(j))j=(j+1)%quiz.length;
          state.current=done?quiz.length:j;save();open(14);
        };
      }
      if(state.solved.includes(i))return passed();
      primary.textContent='Проверить';
      primary.onclick=()=>form.requestSubmit();
      form.onsubmit=e=>{
        e.preventDefault();
        const value=options?fields.filter(f=>f.checked).map(f=>+f.value):fields[0].value.trim();
        if(options?!value.length:!/^\d+$/.test(value))return feedback(false,options?'Выбери ответ.':'Введи целое число.');
        const ok=options?value.length===answer.length&&value.every(n=>answer.includes(n)):+value===+answer;
        window.sborkaStudy?.record('quiz','Логика '+(i+1),options?value.map(n=>n+1).join(', '):value,ok);
        if(ok){state.solved.push(i);save();open(14);primary.focus();}
        else{if(!state.mistakes.includes(i))state.mistakes.push(i);save();feedback(false,'Попробуй ещё раз. '+reason);}
      };
    }
    function open(i){
      if(!labels[i])return;
      current=i;visited.add(i);
      const g=group(i);
      panels.forEach((p,k)=>p.hidden=k!==g);
      back.hidden=!i&&!example;
      back.onclick=()=>{
        if(!i){example--;open(0);}
        else if(i===14&&state.current>0){state.current--;save();open(14);}
        else open(i-1);
      };
      primary.textContent='Далее →';primary.onclick=()=>open(i+1);
      if(!g)showExample();
      if(g===1)operation(panels[1],operations[i-1],bits[i-1]);
      if(g===2)panels[2].querySelectorAll('[data-demo]').forEach((el,k)=>el.hidden=k!==i-9);
      if(i===9){
        const sync=()=>{
          primary.textContent=walk.textContent==='Сначала'?'Далее →':walk.textContent;
          primary.onclick=()=>{
            if(walk.textContent==='Сначала'){walk.onclick();open(10);}
            else{walk.onclick();sync();}
          };
        };
        sync();
      }
      if(g===4)test();
      root.querySelectorAll('[data-jump]').forEach(b=>{
        const j=+b.dataset.jump,done=j===0?statements.every((_,n)=>state.claims[n]?.ok):j===14&&state.solved.length===quiz.length;
        b.classList.toggle('visited',visited.has(j));
        b.classList.toggle('solved',done);
        if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
        b.setAttribute('aria-label',labels[j]+(done?', решено':visited.has(j)?', открыто':''));
        if(menu.contains(b))b.querySelector('.index').textContent=done?'✓':j+1;
      });
      position(root.querySelector('.rail'),i===0?example+1:i===14?Math.min(state.current+1,quiz.length):1,i===0?statements.length:i===14?quiz.length:1);
      remember('deck',i);remember('visited',[...visited]);remember('section',g);
      if(menu.open)menu.close();
      root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    get('#contents').onclick=()=>{const opts=get('[data-options]');
      opts.innerHTML='<label>Высказывания'+list(statements.map((_,j)=>'Пример '+(j+1)),example)+'</label><label>Проверка'+list(quiz.map((_,j)=>'Задание '+(j+1)+(state.solved.includes(j)?' ✓':'')),state.current)+'</label><button data-reset>Начать заново</button>';
      get('[data-reset]').onclick=()=>{
        for(const key of ['visited','quiz','example','deck','section'])remember(key,null);
        const parent=root.parentElement;root.outerHTML=page();mount(parent);
      };
      const [examples,questions]=opts.querySelectorAll('select');
      examples.onchange=()=>{example=+examples.value;open(0);};
      questions.onchange=()=>{state.current=+questions.value;save();open(14);};
      menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    controls(root,get,menu,open,()=>current,delta=>{
      if(delta<0&&!back.hidden)back.click();
      else if(delta>0&&primary.textContent!=='Проверить'&&primary.textContent!=='Пройти ещё раз')primary.click();
    });
    open(recall('deck')??[0,1,9,13,14][recall('section')]??0);
  }
  // A tilde marks one negated atom or a balanced group in trusted lesson text.
  function notation(text){
    let i=0;
    function atom(){
      const c=text[i++];
      if(c==='~')return negate(atom());
      if(c!=='(')return c;
      let inside='';
      while(i<text.length&&text[i]!==')')inside+=atom();
      if(i===text.length)return '('+inside;
      i++;
      return '('+inside+')';
    }
    let html='';
    while(i<text.length)html+=atom();
    return html;
  }
  // Legacy guest drafts belong to an unknown person. Never import them into an account.
  const drafts={
    getItem(key){
      const hub=window.sborkaStudy;
      if(hub?.active)return hub.storage.getItem('draft:'+key);
      const cached=JSON.parse(sessionStorage.getItem('tab:'+key));
      return cached?.expires>Date.now()?cached.value:null;
    },
    setItem(key,value){
      const hub=window.sborkaStudy;
      if(hub?.active)hub.storage.setItem('draft:'+key,value);
      else sessionStorage.setItem('tab:'+key,JSON.stringify({value,expires:Date.now()+7200000}));
    }
  };
  function position(rail,step,total){
    lessonUI.steps(rail);
    const root=rail.parentElement,buttons=[...rail.children];
    const current=buttons.find(b=>b.hasAttribute('aria-current'));
    if(!current)return;
    const i=buttons.indexOf(current);
    const caption=(i+1)+' из '+buttons.length+(total>1?' / шаг '+step+' из '+total:'');
    const info=root.querySelector('.where');
    info.textContent=caption;
    info.title='Карточка '+(i+1)+' из '+buttons.length+(total>1?', шаг '+step+' из '+total:'');
    root.querySelectorAll('[data-jump]').forEach(b=>{
      const j=+b.dataset.jump;
      b.dataset.name??=b.getAttribute('aria-label').split(', открыто')[0].split(', решено')[0];
      const status=b.dataset.shown==='true'?'разобрано вместе':b.classList.contains('solved')?'решено':b.classList.contains('visited')?'открыто':'';
      b.setAttribute('aria-label',(j+1)+'. '+b.dataset.name+(status?', '+status:''));
      b.title=b.getAttribute('aria-label');
    });
  }
  function controls(root,get,menu,open,position,move=delta=>open(position()+delta)){
    const confirmReset=document.createElement('dialog');
    confirmReset.className='resetLogic';
    confirmReset.setAttribute('aria-label','Начать заново');
    confirmReset.innerHTML='<form method="dialog"><p>Очистить ответы и черновики этого занятия?</p><div class="ui-row"><button value="cancel" autofocus>Отмена</button><button value="yes" class="ui-button">Очистить</button></div></form>';
    root.append(confirmReset);
    menu.addEventListener('click',e=>{
      const trigger=e.target.closest('[data-reset]');
      if(!trigger)return;
      e.stopImmediatePropagation();
      confirmReset.returnValue='';
      confirmReset.onclose=()=>{
        if(confirmReset.returnValue==='yes'){menu.close();trigger.onclick();document.querySelector('#logic10 #contents')?.focus();}
        else trigger.focus();
      };
      confirmReset.showModal();
    },true);
    get('#close').onclick=()=>menu.close();
    get('#archive').onclick=()=>{menu.close();location.hash='/class/10/lessons/logic';};
    root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>open(+b.dataset.jump));
    const expand=get('#expand');
    function wide(on){
      root.classList.toggle('wide',on);
      expand.title=on?'Свернуть':'Полноэкранный режим';
      expand.setAttribute('aria-label',expand.title);
    }
    root.onfullscreenchange=()=>wide(document.fullscreenElement===root);
    expand.onclick=async()=>{
      if(document.fullscreenElement===root)return document.exitFullscreen();
      if(root.classList.contains('wide'))return wide(false);
      try{await root.requestFullscreen();}catch{wide(true);}
    };
    root.onkeydown=e=>{
      if(menu.open||confirmReset.open||e.defaultPrevented)return;
      if(e.key==='Escape')wide(false);
      if(e.target.closest('input,select,textarea,[role=textbox],.gl-host')||e.altKey||e.ctrlKey)return;
      if(e.key==='ArrowRight')move(1);
      if(e.key==='ArrowLeft')move(-1);
    };
  }
  return {title,route,card,page,mount,shell,controls,bulb,notation,drafts,position};
})();

const expressionsLesson = (() => {
  const title='Логические выражения и таблицы истинности';
  const route='/class/10/lessons/logic-expressions';
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span>${logicLesson.bulb}</span><strong>${title}</strong>${icon('arrow')}</a>`;
  const labels=['Логическое выражение','Как строятся логические выражения?','Вычисление логических выражений','Порядок операций','Таблица истинности','Построение таблицы','Виды выражений','Две переменные','Три переменные','Нулевая строка','Единичная строка','Фрагмент таблицы','Сравнение строк','Смешанные операции','Отрицание группы','Порядок переменных','Домашнее задание'];
  const page=()=>logicLesson.shell(title,labels,i=>i<2?0:i<4?2:i<7?3:4,`
    <style>
      #logic10 .expr table{max-width:760px;margin:auto;font-variant-numeric:tabular-nums}
      #logic10 .expr :is(td,th){padding:4px 2px}
      #logic10 .expr td:last-child{color:#a7f4ce;background:#21483f}
      #logic10 .expr input[type=radio]{width:20px;height:20px}
      #logic10 .expr input{width:3.6em;background:#252e3b;color:white;border:1px solid #718094;border-radius:9px;padding:7px;text-align:center}
      #logic10 .expr input[aria-invalid=true]{border-color:#ff978b}
      #logic10 .expr .record{border:1px solid #845c49;background:linear-gradient(115deg,#382b27,#292423);padding:14px 18px;margin:12px 0;border-radius:16px;color:#fff4ea}
      #logic10 .record strong{display:flex;align-items:center;gap:9px;color:#ffc49e;margin-bottom:6px}
      #logic10 .record p{margin:6px 0}
      #logic10 .expr .choice{display:grid;grid-template-columns:24px 2ch 1fr;gap:12px}
      #logic10 .choice input{margin:0}
      #logic10 .choice span:last-child{white-space:nowrap}
      #logic10 .expr .numbered{white-space:nowrap;padding:1.05em 0 .25em;font-size:clamp(17px,4.7vw,34px)}
      #logic10 .numbered button{position:relative;font:inherit;color:inherit;padding:0;width:1em;background:transparent;border:0;min-width:0;min-height:0;display:inline-block}
      #logic10 .numbered sup{position:absolute;inset:-1.1em 0 auto;color:#acd7ff;font:600 .55em Inter,sans-serif}
      #logic10 .numbered button:is(:hover,:focus),#logic10 .numbered button:is(:hover,:focus) sup{color:#ffe28d;background:#394451}
      #logic10 .expr g.lit circle{fill:#ffe28d;stroke:#fff;stroke-width:3}
      #logic10 .expr select{min-height:44px;padding:4px 8px}
      #logic10 .expr select[aria-invalid=true]{border-color:#ff978b}
      #logic10 .expr tr.active td{background:#294843;color:#a6f6d4}
      #logic10 .expr table:has(select){table-layout:fixed}
      #logic10 .expr .kinds td:nth-child(2){color:#a7f4ce;background:#21483f}
      #logic10 .expr .kinds td:nth-child(3){color:#ffc49e;background:#49332c}
      #logic10 .expr .kinds td:nth-child(4){color:#acd7ff;background:#263952}
      #logic10 .expr .home li{padding:10px 0;border-bottom:1px solid var(--edge)}
      #logic10 .expr .home{padding-left:1.6em}
      #logic10 .expr svg.tree{display:block;width:100%;max-width:460px;margin:auto}
      #logic10 .expr .formula{font-size:clamp(20px,3vw,34px)}
      #logic10 .expr [role=status]{color:#ffcb98}
      #logic10 .expr [role=status].ok{color:#a7f4ce}
    </style><div class="expr"></div>`);
  const signal='A·B + A·C + B·C';
  const formula=x=>`<div class="formula">${x}</div>`;
  const pair=(a,b)=>`<div class="pair"><div>${a}</div><div>${b}</div></div>`;
  const table=(headers,rows)=>`<table><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
  const sets=n=>Array.from({length:2**n},(_,i)=>[...i.toString(2).padStart(n,'0')].map(Number));
  const note=text=>`<div class="record"><strong><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M11 8h6M11 12h6"/></svg>В тетрадь</strong>${text}</div>`;
  const notes=[
    '<b>Логическое выражение</b> – запись высказывания с помощью логических констант, переменных и знаков логических операций.',
    '<b>Формализация</b> – это переход к записи на формальном языке.',
    '<b>Порядок вычислений</b><br>1) Скобки<br>2) НЕ<br>3) И<br>4) ИЛИ, исключающее ИЛИ<br>5) Импликация<br>6) Эквиваленция',
    '<b>Таблица истинности</b> показывает значение выражения на каждом возможном наборе значений переменных.<p>Для n переменных нужно <b>2<sup>n</sup> строк</b>.</p>',
    '<p><b>Тождественно истинное</b> выражение равно 1 на всех наборах.</p><p><b>Тождественно ложное</b> выражение равно 0 на всех наборах.</p><p><b>Вычислимое</b> выражение на одних наборах равно 0, на других – 1.</p>'
  ];
  function sensors(){
    return '<p>Прибор имеет три датчика и может работать, если два из них исправны. Записать в виде формулы ситуацию «авария».</p>'+
      pair(['A','B','C'].map((v,i)=>`<p><b>${v}</b> – «Датчик № ${i+1} неисправен».</p>`).join('')+note(notes[1]),
        '<b>Аварийный сигнал X</b><p>Неисправны хотя бы два датчика. Какие пары могут отказать?</p>'+
        '<details><summary>Записать все случаи</summary>№ 1 и № 2 – A·B<br>или № 1 и № 3 – A·C<br>или № 2 и № 3 – B·C'+
        '<details><summary>Сверить формулу</summary>'+formula('X = '+signal)+'При отказе всех трёх датчиков каждое произведение равно 1. Сигнал тоже сработает.</details></details>');
  }
  function tree(){
    const nodes=[[200,28,'+',5],[120,110,'+',4],[280,110,'·',3],[56,192,'·',1],[184,192,'·',2],
      [244,192,'B'],[316,192,'C'],[24,274,'A'],[88,274,'B'],[152,274,'A'],[216,274,'C']];
    const edges=nodes.slice(1).map(([x,y],i)=>{
      const [a,b]=nodes[Math.floor(i/2)],d=Math.hypot(x-a,y-b);
      return `<line x1="${a}" y1="${b}" x2="${x-25*(x-a)/d}" y2="${y-25*(y-b)/d}" stroke="#adbacd" stroke-width="2" marker-end="url(#exprArrow)"/>`;
    });
    return `<svg class="tree" viewBox="0 0 346 300" role="img" aria-label="Сначала три произведения, затем сумма первых двух и сумма результата с третьим">
      <defs><marker id="exprArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#adbacd"/></marker></defs>
      ${edges.join('')}
      ${nodes.map(([x,y,v,n])=>`<g class="node${n||0}"><circle cx="${x}" cy="${y}" r="22" fill="${!n?'#e0e5ef':v==='+'?'#ffcd95':'#acd7ff'}"/><text x="${x}" y="${y+(n?9:7)}" font-size="${n?30:21}" font-weight="bold" text-anchor="middle" fill="#192230">${v}</text></g>`).join('')}</svg>`;
  }
  function calculation(){
    const op=n=>`<button data-op="${n}" aria-label="Действие ${n}, ${n<4?'И':'ИЛИ'}"><sup>${n}</sup>${n<4?'·':'+'}</button>`;
    return pair(note(notes[2])+'<details><summary>Пример вычисления</summary>При A = 1, B = 0, C = 1<br>X = 0 + 1 + 0 = 1</details>',
      `<div class="formula numbered">X = A${op(1)}B${op(4)}A${op(2)}C${op(5)}B${op(3)}C</div>`+tree());
  }
  function mount(main){
    const root=main.querySelector('#logic10'), get=s=>root.querySelector(s);
    const area=get('.expr'), menu=get('dialog'), next=get('.primary');
    let current=0, step=0;
    const sessionKey='sborka.logic.expressions.v2';
    let saved={};
    try{saved=JSON.parse(logicLesson.drafts.getItem(sessionKey))||{};}catch{}
    const visited=new Set(saved.visited), answers=saved.answers||{}, solved=new Set(saved.solved);
    step=Math.min(saved.step||0,4);
    function save(){
      try{logicLesson.drafts.setItem(sessionKey,JSON.stringify({current,step,answers,visited:[...visited],solved:[...solved]}));}catch{}
    }
    const field=(key,label)=>`<input data-key="${key}" aria-label="${label}" autocomplete="off" maxlength="1" inputmode="numeric">`;
    function build(){
      const rows=sets(3).map(([a,b,c])=>[a,b,c,a*b,a*c,b*c,a*b|a*c|b*c]);
      const notes=['В столбце A·B учитываем только A и B. Заполните его в тетради.','В A·B единицы стоят в строках 110 и 111.','Для A·C нужны две единицы на первом и третьем местах.','Вычислите X в тетради. Затем откройте последний столбец.','Сигнал включается на четырёх наборах.'];
      return formula('X = '+signal)+'<p>'+notes[step]+'</p>'+table(['A','B','C','A·B','A·C','B·C','X'],rows.map(r=>r.map((v,j)=>j<3+Math.min(step,3)||step===4?v:' ')));
    }
    const tasks=[
      ['Для ИЛИ нуль возможен, только когда все слагаемые равны нулю.', ['X + Y + Z','~X + Y + ~Z','X + ~Y + Z','~X + ~Y + Z'],['1010']],
      ['Для И единица возможна, только когда каждый множитель равен единице.', ['X·Y·~Z','~X·Y·Z','X·~Y·Z','X·~Y·~Z'],['1011']],
      ['Найдите строку, на которой проще всего исключить лишние варианты.', ['X + Y + Z','~X + ~Y + ~Z','X·Y·Z','~X·~Y·~Z'],['1001','0001','1110']],
      ['Вычеркните варианты, которые противоречат хотя бы одной строке.', ['X + Y','X + Z','Y + Z','X·Y'],['1001','0101','0010']],
      ['Сначала выполните умножение. Проверьте оставшиеся варианты на второй строке.', ['X + Y·Z','(X + Y)·Z','X·Y + Z','X·(Y + Z)'],['0011','1000','0100']],
      ['Проследите, на какую часть формулы распространяется инверсия.', ['~(X + Y)·Z','~(X·Y) + Z','~X + Y·Z','~(X·Y)·Z'],['0011','1011','1100','0000']]
    ];
    function fragment([hint,options,rows],j){
      return '<p>Какая формула даёт все указанные значения F?</p>'+pair((j<4?'<p>'+hint+'</p>':'')+options.map((v,k)=>'<label class="choice"><input type="radio" name="variant" data-key="part'+j+'" value="'+(k+1)+'"><span>'+(k+1)+')</span><span>'+v+'</span></label>').join(''),
        table(['X','Y','Z','F'],rows.map(r=>[...r])));
    }
    function notebook(n){
      const triple=n===3;
      return '<p>Постройте таблицу в тетради. Введите значения F сверху вниз без пробелов.</p>'+formula(triple?'F = (A + B)·~C':'F = ~A + B')+
        pair(table(triple?['A','B','C','F']:['A','B','F'],sets(n).map(r=>[...r,'?'])),
        '<div><p>Перебирайте наборы от '+ '0'.repeat(n)+' до '+'1'.repeat(n)+'.</p><label>Столбец F <input style="width:7em" data-key="bits'+n+'" maxlength="'+2**n+'" inputmode="numeric" autocomplete="off"></label></div>');
    }
    function columns(){
      const heads=[1,2,3].map(i=>`<select aria-label="Столбец ${i}">${['?','X','Y','Z'].map(v=>'<option>'+v+'</option>').join('')}</select>`);
      return pair(formula('F = Z·~X + ~Y')+'<p>Определите, какой переменной соответствует каждый столбец. Выберите X, Y и Z в заголовках таблицы. Каждую букву используйте один раз.</p>'+
        '<details name="help" data-row="2"><summary>1. Где находится Y?</summary>В строке 010 значение F равно 0. Оба слагаемых равны 0, поэтому ~Y = 0 и Y = 1. В каком столбце стоит единственная единица?</details>'+
        '<details name="help" data-row="6"><summary>2. Как различить Z и X?</summary>В строке 110 по-прежнему Y = 1, но F = 1. Значит, Z·~X = 1. Какой из двух оставшихся столбцов содержит 1, а какой – 0?</details>',
        table([...heads,'F'],sets(3).map(([z,y,x])=>[z,y,x,z*(1-x)|(1-y)])));
    }
    const screens=[
      ()=>pair(note(notes[0])+'<p>Каждому набору значений переменных соответствует одно значение функции F. Каждая строка таблицы – одна подстановка.</p>',formula('F = A + B')+table(['A','B','F'],sets(2).map(([a,b])=>[a,b,a|b]))),
      sensors,calculation,
      ()=>'<p>Вычислите значения выражений при A = 1, B = 0, C = 0.</p><p>1)　~A + B·C = '+field('one','Первое выражение')+'</p><p>2)　~(A + B) ⇒ C = '+field('two','Второе выражение')+'</p><details><summary>Порядок вычислений</summary>'+notes[2]+'</details>',
      ()=>pair(note(notes[3])+'<p>1) Запишите числа от 0 до 2<sup>n</sup> − 1 в двоичной системе, сохраняя ведущие нули.</p><p>2) Добавьте столбцы для промежуточных действий.</p><p>3) Вычислите итоговый столбец.</p>',formula('X = A·B + ~A·B + ~B')+table(['A','B','A·B','~A·B','~B','X'],sets(2).map(([a,b])=>[a,b,a*b,(1-a)*b,1-b,1]))),
      build,
      ()=>pair(note(notes[4]),'<div class="kinds">'+table(['A','A + ~A','A·~A','~A'],[[0,1,0,1],[1,1,0,0]])+'</div><p>К какому виду относится формула аварийного сигнала X = A·B + A·C + B·C? Обоснуйте ответ двумя наборами.</p>'),
      ()=>'<details class="lesson-notes"><summary>Весь конспект для тетради</summary>'+notes.map(note).join('')+'</details>'+notebook(2),()=>notebook(3),
      ...tasks.map((t,j)=>()=>fragment(t,j)),
      columns,
      ()=>'<ol class="home"><li>Постройте дерево выражения F = ~(A + B)·C. Вычислите F при A = 0, B = 1, C = 1.</li><li>Составьте таблицу истинности для (A ⇒ B) ≡ (~A + B). Определите вид выражения.</li><li>Для открытия замка нужны код и карта вместе. Аварийный ключ открывает замок сам по себе. Обозначьте условия переменными, запишите формулу и найдите все наборы, при которых замок откроется.</li></ol>'
    ];
    const expected={one:'0',two:'1',bits2:'1101',bits3:'00101010',part0:'2',part1:'3',part2:'2',part3:'1',part4:'3',part5:'4',order:'ZYX'};
    function action(){
      next.textContent=current===5&&step<4?['Открыть A·B','Открыть A·C','Открыть B·C','Сверить X'][step]:get('.expr input, .expr select')&&!solved.has(current)?'Проверить':current===screens.length-1?'К занятиям →':'Далее →';
    }
    function open(i){
      if(i<0||i>=screens.length)return;
      current=i;visited.add(i);
      if(menu.open)menu.close();
      area.innerHTML='<h1>'+labels[i]+'</h1>'+logicLesson.notation(screens[i]())+'<div role="status"></div>';
      area.querySelectorAll('[data-op]').forEach(button=>{
        const node=get('.node'+button.dataset.op);
        const highlight=()=>node.classList.toggle('lit',button.matches(':hover,:focus'));
        for(const event of ['mouseenter','mouseleave','focus','blur'])button.addEventListener(event,highlight);
      });
      const columns=[...area.querySelectorAll('select')];
      const highlightRow=row=>area.querySelectorAll('tbody tr').forEach((tr,k)=>tr.classList.toggle('active',k===row));
      area.querySelectorAll('[data-row]').forEach(hint=>hint.ontoggle=()=>{
        if(!hint.isConnected)return;
        const active=get('details[data-row][open]');
        if(!active&&get('[role=status]').textContent)return;
        highlightRow(active?Number(active.dataset.row):-1);
      });
      columns.forEach((select,k)=>{
        const value=(answers.order||'').toUpperCase().replaceAll('Х','X').replaceAll('У','Y')[k];
        select.value=['X','Y','Z'].includes(value)?value:'?';
        select.onchange=()=>{
          answers.order=columns.map(c=>c.value).join('');
          columns.forEach(c=>c.removeAttribute('aria-invalid'));
          if(!get('[data-row][open]'))highlightRow(-1);
          changed();
        };
      });
      function changed(){
        solved.delete(i);
        root.querySelectorAll('[data-jump="'+i+'"]').forEach(b=>b.classList.remove('solved'));
        get('[role=status]').textContent='';action();save();
      }
      area.querySelectorAll('input').forEach(el=>{
        if(el.type==='radio')el.checked=answers[el.dataset.key]===el.value;else el.value=answers[el.dataset.key]||'';
        el.oninput=()=>{answers[el.dataset.key]=el.value;el.removeAttribute('aria-invalid');changed();};
      });
      root.querySelectorAll('[data-jump]').forEach(b=>{
        const j=+b.dataset.jump;
        b.classList.toggle('visited',visited.has(j));
        b.classList.toggle('solved',solved.has(j));
        if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      });
      logicLesson.position(get('.rail'),current===5?step+1:1,current===5?5:1);
      get('#back').disabled=i===0;
      if(solved.has(i)){get('[role=status]').textContent='Верно';get('[role=status]').classList.add('ok');}
      action();save();root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    next.onclick=()=>{
      if(current===5&&step<4){step++;return open(current);}
      if(get('.expr input, .expr select')&&!solved.has(current)){
        let ok=true,feedback='';
        const radio=get('.expr input[type=radio]');
        const headers=[...area.querySelectorAll('select')];
        if(headers.length){
          const order=headers.map(c=>c.value);
          const missing=order.includes('?'), repeated=new Set(order).size<3;
          ok=order.join('')===expected.order;
          headers.forEach(c=>c.setAttribute('aria-invalid',String(missing?c.value==='?':repeated&&order.indexOf(c.value)!==order.lastIndexOf(c.value))));
          area.querySelectorAll('[data-row]').forEach(h=>h.open=false);
          let mismatch=-1;
          if(missing)feedback='Выберите букву для каждого столбца.';
          else if(repeated)feedback='Используйте каждую букву только один раз.';
          else if(!ok){
            const rows=sets(3);
            mismatch=rows.findIndex(([z,y,x])=>{
              const values=[z,y,x], read=v=>values[order.indexOf(v)];
              return (read('Z')*(1-read('X'))|(1-read('Y'))) !== (z*(1-x)|(1-y));
            });
            feedback='Проверьте строку '+rows[mismatch].join('')+'. Подставьте значения в формулу с выбранными заголовками.';
          }
          area.querySelectorAll('tbody tr').forEach((tr,k)=>tr.classList.toggle('active',k===mismatch));
        }else if(radio){
          const selected=get('.expr input:checked');
          ok=!!selected&&selected.value===expected[radio.dataset.key];
          if(!selected)feedback='Выберите формулу.';
          else if(!ok){
            const j=current-9;
            const outputs=[['1','0','1','1'],['0','0','1','0'],['101','110','001','010'],
              ['110','101','011','000'],['010','000','100','000'],['1000','1101','1001','1100']];
            const row=tasks[j][2].findIndex((r,k)=>r[3]!==outputs[j][selected.value-1][k]);
            feedback=(j>=4?tasks[j][0]+' ':'')+'Проверьте набор '+tasks[j][2][row].slice(0,3)+'. Формула даёт '+outputs[j][selected.value-1][row]+', а в таблице '+tasks[j][2][row][3]+'.';
          }
        }else area.querySelectorAll('input').forEach(el=>{
          const value=el.value.toUpperCase().replaceAll('Х','X').replaceAll('У','Y');
          const correct=value===expected[el.dataset.key];
          if(!correct&&el.dataset.key.startsWith('bits')){
            const bits=expected[el.dataset.key],pos=[...bits].findIndex((v,k)=>v!==value[k]);
            feedback=value.length!==bits.length?'Введите столбец из '+bits.length+' цифр.':'Проверьте набор '+pos.toString(2).padStart(Math.log2(bits.length),'0')+'.';
          }
          el.setAttribute('aria-invalid',String(!correct));ok=ok&&correct;
        });
        const response=headers.length?headers.map(c=>c.value).join(''):[...area.querySelectorAll('input:not([type=radio]),input:checked')].map(e=>e.value).filter(Boolean).join(', ');
        if(response)window.sborkaStudy?.record('quiz',title+' – '+labels[current],response,ok);
        const status=get('[role=status]');
        status.classList.toggle('ok',ok);
        status.textContent=ok?'Верно':feedback||'Проверьте выделенные ответы.';
        if(ok){solved.add(current);root.querySelectorAll('[data-jump="'+current+'"]').forEach(b=>b.classList.add('solved'));logicLesson.position(get('.rail'));}
        save();lessonUI.reveal(status);return action();
      }
      if(current===screens.length-1)location.hash='/class/10/lessons/logic';else open(current+1);
    };
    get('#back').onclick=()=>{if(current===5&&step){step--;open(current);}else open(current-1);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>current,direction=>{
      if(direction<0)get("#back").click();else if(current<screens.length-1)next.click();
    });
    get('[data-options]').innerHTML='<button data-reset>Начать заново</button>';
    get('[data-reset]').onclick=()=>{
      step=0;visited.clear();solved.clear();Object.keys(answers).forEach(key=>delete answers[key]);open(0);
    };
    open(saved.current||0);
  }
  return {title,route,card,page,mount};
})();
