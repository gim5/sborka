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
    return `<details class="ll-note"><summary>${icon('book')} В тетрадь</summary>${text}</details>`;
  }
  function choices(key, names, current = 0) {
    return names.map((name,i) => `<button data-${key}="${i}" aria-pressed="${current === i}">${name}</button>`).join('');
  }
  function examples() {
    return `<div class="ll-row ll-nav">
        <button data-back aria-label="Предыдущий пример">←</button><span data-position></span>
        <button data-forward aria-label="Следующий пример">→</button>
      </div>
      <div class="ll-panel ll-example">
        <svg viewBox="0 0 300 210" role="img" aria-label="Иллюстрация к примеру"></svg>
        <div><h2 tabindex="-1"></h2><p>Это высказывание?</p>
          <div class="ll-row">${choices('claim',['Да','Нет'], -1)}</div>
          <div class="ll-row" data-truth hidden>${choices('value',['Ложь (0)','Истина (1)'], -1)}</div>
          <div role="status"></div>
          <button data-continue hidden>Дальше →</button>
        </div>
      </div>
      ${note(`<p><b>Логическое высказывание</b> – это повествовательное предложение, про которое можно однозначно сказать, истинно оно или ложно.</p>
        <p><b>Алгебра логики</b> – это математический аппарат, с помощью которого записывают, вычисляют, упрощают и преобразуют логические высказывания.</p>`)}
      <p class="ll-muted">Джордж Буль разработал основы алгебры логики. &nbsp; <b>0</b> – ложь, <b>1</b> – истина.</p>`;
  }

  function select(root, key, index) {
    root.querySelectorAll(`[data-${key}]`).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
  }
  function mountExamples(root) {
    const panel = root.querySelector('.ll-example');
    const status = panel.querySelector('[role=status]');
    const truth = panel.querySelector('[data-truth]');
    const labels = {score:'Итог матча. Синие 68, красные 66', shape:'Синий квадрат', book:'Аня говорит «Мне интересна история!»',
      city:'Город', math:'X + Y = 36'};
    let index;
    function show(i) {
      index = i;
      const [scene, phrase] = statements[i];
      root.querySelector('[data-position]').textContent = `Пример ${i+1} из ${statements.length}`;
      root.querySelector('[data-back]').disabled = i===0;
      root.querySelector('[data-forward]').disabled = i===statements.length-1;
      next.hidden = true;
      select(root,'claim',-1);
      select(root,'value',-1);
      truth.hidden = true;
      status.textContent = '';
      panel.querySelector('h2').textContent = phrase;
      const picture = panel.querySelector('svg');
      picture.innerHTML = scenes[scene];
      picture.setAttribute('aria-label',labels[scene]);
    }
    const next = panel.querySelector('[data-continue]');
    root.querySelector('[data-back]').onclick=()=>show(index-1);
    root.querySelector('[data-forward]').onclick=()=>show(index+1);
    next.onclick=()=>{
      if (index+1<statements.length) {
        show(index+1);
        panel.querySelector('h2').focus();
      }
      else root.closest('.ll').querySelector('[data-jump="1"]').click();
    };
    root.querySelectorAll('[data-claim]').forEach((button,i)=>button.onclick=()=>{
      select(root,'claim',i);
      select(root,'value',-1);
      const [,,value,why] = statements[index];
      const correct = (value === null) === (i === 1);
      window.sborkaStudy?.record('quiz','Высказывания '+(index+1),button.textContent,correct);
      button.classList.toggle('ll-wrong',!correct);
      next.hidden = !correct || value!==null;
      truth.hidden = !correct || value === null;
      status.textContent = truth.hidden ? (correct ? 'Верно. ' : 'Проверь свой выбор. ') + why : 'Каково его значение?';
    });
    root.querySelectorAll('[data-value]').forEach((button,i)=>button.onclick=()=>{
      select(root,'value',i);
      const [,,value,why] = statements[index];
      button.classList.toggle('ll-wrong',value!==i);
      window.sborkaStudy?.record('quiz','Истинность '+(index+1),button.textContent,value===i);
      next.hidden = value!==i;
      status.textContent = (value === i ? 'Верно. ' : 'Проверь ещё раз. ') + why;
    });
    show(0);
  }

  // Черта остаётся видимой, а голосом читается вся область отрицания.
  function negate(value) {
    return `<span class="ll-bar"><span class="ll-sr">НЕ (</span>${value}<span class="ll-sr">)</span></span>`;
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
      calc:(a,b)=>Math.max(a,b), switches:['A','B'], rule:'Лампа горит, когда включён хотя бы один выключатель.'
    },
    {
      tab:'XOR', name:'Операция «исключающее ИЛИ» (сложение по модулю 2)', formula:'A ⊕ B', other:'A xor B', python:'A != B', cpp:'A != B',
      calc:(a,b)=>a^b, order:[3,1,2,0],
      task:'К обеду можно выбрать ровно один напиток – сок или чай.',
      facts:[['Сок не выбран','Выбран сок'],['Чай не выбран','Выбран чай']],
      ask:'Заказ оформлен по правилу?', rule:'Подходит только один напиток. Значения должны различаться.',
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
  function lab() {
    return `<div class="ll-operation"></div>`;
  }
  function notation(op) {
    return `        <div class="ll-signs">
          <div><small>Обозначения</small>${op.formula}, ${op.other}</div>
          <div><small>Python</small><code>${op.python}</code></div>
          <div><small>C++</small><code>${op.cpp}</code></div>
        </div>
        ${op.identity ? `<p class="ll-identity">${op.identity}</p>` : ''}
        ${op.expansion ? `<details><summary>Через НЕ, И, ИЛИ</summary>${op.expansion}</details>` : ''}`;
  }

  function lamp(area, op, bits) {
    const rows = bits.length===1 ? [[0],[1]] : pairs;
    area.innerHTML = `<div class="ll-title"><h2>${op.name}</h2></div>
      <div class="ll-panel ll-lab">
        <div>
          <div class="ll-board">
            <div class="ll-switches">${op.switches.map(label=>
              `<button role="switch" aria-label="Выключатель ${label}"><b>${label}</b><span></span><em></em></button>`).join('')}
            </div>
            <div class="ll-light">${bulb}<strong></strong></div>
          </div>
          <div class="ll-equation" aria-live="polite"></div>
          <p>${op.rule}</p>
        </div>
        ${table([...op.switches,op.formula],rows.map(r=>[...r,op.calc(...r)]))}
      </div>${notation(op)}`;
    const buttons = area.querySelectorAll('[role=switch]');
    const light = area.querySelector('.ll-light');
    function update() {
      const result = op.calc(...bits);
      buttons.forEach((button,j)=>{
        button.setAttribute('aria-checked',!!bits[j]);
        button.querySelector('em').textContent = bits[j] ? 'Вкл' : 'Выкл';
      });
      light.classList.toggle('ll-glow',!!result);
      light.querySelector('strong').textContent = result ? 'Горит' : 'Не горит';
      const expression = op.formula.replace('A',bits[0]).replace('B',bits[1]);
      area.querySelector('.ll-equation').innerHTML = `${expression} = ${result}`;
      area.querySelectorAll('tbody tr').forEach((tr,j)=>
        tr.classList.toggle('ll-active',rows[j].every((v,k)=>v===bits[k])));
    }
    buttons.forEach((button,j)=>button.onclick=()=>{
      bits[j] = 1-bits[j];
      update();
    });
    update();
  }

  function mountLab(root) {
    const area = root.querySelector('.ll-operation');
    const values = operations.map(op=>op.switches ? op.switches.map(()=>0) : [1,0]);
    return i=>{
      const op=operations[i], bits=values[i];
      if(op.switches) return lamp(area,op,bits);
      area.innerHTML=`<div class="ll-title"><h2>${op.name}</h2><strong>${op.formula}</strong></div>
        <div class="ll-panel ll-lab"><div><p class="ll-task">${op.task}</p>
        <div class="ll-row">${inputs(['A','B'])}</div><div data-facts></div>
        <p aria-live="polite" data-answer></p><p>${op.rule}</p></div>
        ${table(['A','B',op.formula],pairs.map(r=>[...r,op.calc(...r)]))}</div>${notation(op)}`;
      mountBits(area,bits,(a,b)=>{
        const j=a*2+b;
        area.querySelector('[data-facts]').innerHTML=bits.map((v,k)=>`<p>${'AB'[k]} = ${v}　${op.facts[k][v]}</p>`).join('');
        area.querySelector('[data-answer]').textContent=op.ask+' '+(op.calc(a,b)?'Да':'Нет')+'. '+(op.reasons?.[j]||'');
        area.querySelectorAll('tbody tr').forEach((r,k)=>r.classList.toggle('ll-active',k===j));
      });
    };
  }

  function expressions() {
    return `<div class="ll-panel" data-demo>
        <h2>Порядок действий</h2>
        <ol class="ll-order" start="0">
          <li>Скобки</li>
          <li>Отрицание (НЕ)</li>
          <li>Логическое умножение (И)</li>
          <li>Логическое сложение (ИЛИ) и исключающее ИЛИ (XOR)</li>
          <li>Импликация</li>
          <li>Эквивалентность</li>
        </ol>
        <h3>Вычисли по шагам</h3>
        <p>Пусть A = 0, B = 1 и C = 0. Найди значение ${negate('A')} · B + C.</p>
        <div data-walk aria-live="polite" aria-atomic="true"></div>
        <button data-step>Следующий шаг</button>
      </div>
      <div class="ll-panel" data-demo hidden>
        <h2>Как опровергнуть фразу?</h2>
        <p>«Свет включён и дверь открыта».</p>
        <div class="ll-row">${inputs(['A – свет включён','B – дверь открыта'])}</div>
        <div class="ll-equation" aria-live="polite"></div>
        <p>Достаточно, чтобы не выполнялось хотя бы одно условие.</p>
        <details><summary>Отрицание</summary><p>«Свет выключен или дверь закрыта».</p>
          <p class="ll-identity">${negate('A · B')} = ${negate('A')} + ${negate('B')}</p>
          <p>А если в исходной фразе стоит «или»?</p>
          <p class="ll-identity">${negate('A + B')} = ${negate('A')} · ${negate('B')}</p>
        </details>
      </div>
      <div class="ll-panel" data-demo hidden>
        <h2>Как вернуть исходное значение?</h2>
        <p>Применим одну операцию дважды. На втором шаге берём результат первого. Если при любом выборе входов снова получаем A, операция обратима в этом смысле.</p>
        <div class="ll-row">${choices('undo',['НЕ','XOR','И'])}</div>
        <div class="ll-reverse"></div>
        ${note(`<p>Двойное отрицание &nbsp; ${negate(negate('A'))} = A</p>
          <p>Дважды XOR с одним и тем же B &nbsp; (A ⊕ B) ⊕ B = A</p>`)}
      </div>
      <div class="ll-panel" data-demo hidden>
        <h2>Сколько операций с двумя переменными?</h2>
        <p>Меняй последний столбец. Получится ли собрать ИЛИ?</p>
        <div class="ll-count">
          ${table(['A','B','F'],pairs.map(([a,b],i)=>[a,b,`<button data-out="${i}" aria-pressed="false" aria-label="F при A = ${a}, B = ${b}">0</button>`]))}
          <div><div class="ll-equation" aria-live="polite"></div>
            <details><summary>Сколько вариантов?</summary>
              <p>Четыре строки. В каждой независимо выбираем 0 или 1.</p>
              <p class="ll-identity">2 · 2 · 2 · 2 = 2⁴ = 16</p>
              <p>Любую из этих операций можно выразить через НЕ, И, ИЛИ.</p>
            </details>
          </div>
        </div>
      </div>`;
  }
  function mountExpressions(root) {
    const demos = root.querySelectorAll('[data-demo]');
    const steps = [
      ['<mark>НЕ 0</mark> · 1 + 0', 'Сначала инверсия. НЕ 0 даёт 1.'],
      ['<mark>1 · 1</mark> + 0', 'Теперь И. Оба значения равны 1, получаем 1.'],
      ['<mark>1 + 0</mark>', 'Осталось ИЛИ. Достаточно одной единицы.'],
      ['1', 'Ответ получен. Что изменится, если взять A = 1?']
    ];
    let step = 0;
    const advance = root.querySelector('[data-step]');
    function renderStep() {
      const [formula, hint] = steps[step];
      root.querySelector('[data-walk]').innerHTML =
        `<p class="ll-equation">${formula}</p><p>${hint}</p>`;
      advance.textContent = ['Выполнить НЕ','Выполнить И','Выполнить ИЛИ','Сначала'][step];
    }
    advance.onclick = () => {
      step = (step + 1) % steps.length;
      renderStep();
    };
    renderStep();
    const [, negative, reverse, count] = demos;
    mountBits(negative,[1,1],(a,b)=>{
      negative.querySelector('.ll-equation').innerHTML = `A · B = ${a*b}　 ${negate('A · B')} = ${1-a*b}`;
    });
    const example = reverse.querySelector('.ll-reverse');
    function explain(i) {
      select(reverse,'undo',i);
      const op = operations[[0,3,1][i]];
      const bits = [[1],[1,1],[1,0]][i];
      example.innerHTML = `<div class="ll-row">${inputs(i ? ['A','B'] : ['A'])}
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
        example.querySelector('[aria-live]').innerHTML = `<div class="ll-steps">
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
      count.querySelector('.ll-equation').innerHTML = `${column} → ${names[parseInt(column,2)]}`;
    }
    outputs.forEach(button=>button.onclick=()=>{
      button.textContent = 1-Number(button.textContent);
      button.setAttribute('aria-pressed',button.textContent==='1');
      identify();
    });
    identify();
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
    </details><h2>Самостоятельно в тетради</h2><ol class="ll-tasks">${tasks.map(([task,solution])=>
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
    try { (window.sborkaStudy?.active ? window.sborkaStudy.storage : sessionStorage).setItem(route + ':v1:' + key, JSON.stringify(value)); }
    catch { /* Урок работает и при запрете хранилища. */ }
  }
  function recall(key) {
    try { return JSON.parse((window.sborkaStudy?.active ? window.sborkaStudy.storage : sessionStorage).getItem(route + ':v1:' + key)); }
    catch { return null; }
  }
  const topics = ['Высказывания','Алгебра логики','Конъюнкция','Дизъюнкция',
    'Эквивалентность','Импликация','Тождества','Тождества','Число операций',
    'Обратимость','Порядок действий','Импликация','Исключающее ИЛИ','Отрицание фразы'];

  function checkup() {
    return `<div class="ll-row ll-numbers">${choices('question',quiz.map((_,i)=>i+1))}</div>
      <div class="ll-panel">${quiz.map(([question,options,answer],i)=>{
        const many = options && answer.length>1;
        return `<form data-test="${i}" hidden>
          <h2 tabindex="-1">${question}</h2>
          ${options ? `<p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>
            ${options.map((option,j)=>`<label><input type="${many?'checkbox':'radio'}" name="choice" value="${j}">${option}</label>`).join('')}` :
            '<label>Ответ <input name="number" inputmode="numeric" autocomplete="off"></label>'}
          <div role="status"></div><button class="ll-primary">Проверить</button>
        </form>`;
      }).join('')}
      <div data-result hidden><h2 tabindex="-1">Проверка завершена</h2><p></p><p data-review></p><button>Пройти ещё раз</button></div></div>`;
  }
  function mountQuiz(root) {
    const forms = root.querySelectorAll('form');
    const buttons = root.querySelectorAll('[data-question]');
    const result = root.querySelector('[data-result]');
    const solved = new Set(), mistakes = new Set();
    const saved = recall('quiz');
    let current = 0;
    function save() {
      const drafts = Array.from(forms,form=>Array.from(form.querySelectorAll('input'),
        input=>input.name==='number' ? input.value : input.checked));
      remember('quiz',{current,drafts,solved:[...solved],mistakes:[...mistakes]});
    }
    function show(i,focus=true) {
      current = i;
      select(root,'question',i);
      buttons.forEach((button,j)=>{
        if (i===j) button.setAttribute('aria-current','step');
        else button.removeAttribute('aria-current');
      });
      forms.forEach((form,j)=>form.hidden=i!==j);
      result.hidden = i!==quiz.length;
      result.querySelector('p').textContent = `С первой попытки решено ${quiz.length-mistakes.size} из ${quiz.length}.`;
      const review = [...new Set([...mistakes].map(j=>topics[j]))];
      result.querySelector('[data-review]').textContent = review.length
        ? 'Повтори ' + (review.length===1 ? 'тему' : 'темы') + ' «' + review.join('», «') + '».'
        : 'Все задания решены с первой попытки.';
      if (focus) {
        save();
        (forms[i] || result).querySelector('h2').focus();
      }
    }
    result.querySelector('button').onclick=()=>{
      remember('quiz',null);
      root.innerHTML = checkup();
      mountQuiz(root);
      root.querySelector('h2').focus();
    };
    buttons.forEach((button,i)=>{
      button.setAttribute('aria-label',`Задание ${i+1}`);
      button.onclick=()=>show(i);
    });
    forms.forEach((form,i)=>{
      const [,options,answer,reason] = quiz[i];
      const message = form.querySelector('[role=status]');
      const submit = form.querySelector('button');
      const draft = saved?.drafts?.[i];
      form.querySelectorAll('input').forEach((input,j)=>{
        if (input.name==='number') input.value = typeof draft?.[j]==='string' ? draft[j] : '';
        else input.checked = draft?.[j]===true;
      });
      form.oninput = save;
      function complete() {
        solved.add(i);
        message.textContent = 'Верно. ' + reason;
        form.querySelectorAll('input').forEach(input=>input.disabled=true);
        buttons[i].classList.add('ll-solved');
        buttons[i].setAttribute('aria-label',`Задание ${i+1}, решено`);
        submit.textContent = 'Дальше';
        if (solved.size===quiz.length) forms.forEach(item=>item.querySelector('button').textContent='Итог');
      }
      if (Array.isArray(saved?.mistakes) && saved.mistakes.includes(i)) {
        mistakes.add(i);
        message.textContent = 'Попробуй ещё раз. ' + reason;
      }
      if (Array.isArray(saved?.solved) && saved.solved.includes(i)) complete();
      form.onsubmit = event=>{
        event.preventDefault();
        if (solved.has(i)) {
          if (solved.size===quiz.length) return show(quiz.length);
          let next = (i+1)%quiz.length;
          while (solved.has(next)) next = (next+1)%quiz.length;
          show(next);
          return;
        }
        const data = new FormData(form);
        let correct;
        if (options) {
          const selected = data.getAll('choice').map(Number);
          if (!selected.length) {
            message.textContent = 'Выбери ответ.';
            return;
          }
          correct = selected.length===answer.length && selected.every(n=>answer.includes(n));
        } else {
          const value = data.get('number').trim();
          if (!/^\d+$/.test(value)) {
            message.textContent = 'Введи целое число.';
            return;
          }
          correct = Number(value)===Number(answer);
        }
        window.sborkaStudy?.record('quiz','Логика '+(i+1),options?data.getAll('choice').map(x=>Number(x)+1).join(', '):data.get('number'),correct);
        if (!correct) {
          mistakes.add(i);
          save();
          message.textContent = 'Попробуй ещё раз. ' + reason;
          return;
        }
        complete();
        save();
        submit.focus();
      };
    });
    const start = saved?.current;
    show(Number.isInteger(start) && (forms[start] || (start===quiz.length && solved.size===quiz.length)) ? start : 0,false);
  }

  const labels=[sections[0],...operations.map(op=>op.tab),'Порядок действий','Отрицание фразы','Обратимость','Сколько операций?',sections[3],sections[4]];
  const group=i=>i===0?0:i<9?1:i<13?2:i-10;
  function page(){
    return `<div class="ll ld" data-lesson>
      <style>
      .ll.ld{--gold:#ffcb83;--ink:#f6f5f2;--edge:#374152;background:#151b25;color:var(--ink);border-radius:24px;padding:clamp(12px,3vw,34px);max-width:1180px;margin:auto}
      .ll.ld .lesson-head,.ld .ld-tools,.ld footer,.ld .ll-title{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
      .ll.ld h1{font-size:clamp(19px,2.4vw,27px);margin:0 auto 0 0;display:flex;align-items:center;gap:12px}
      .ld h1 a{display:flex;align-items:center;gap:8px;color:var(--gold);text-decoration:none}
      .ld h1 svg{width:34px;height:38px;filter:drop-shadow(0 3px 7px #f7aa3240)}
      .ll.ld button,.ld dialog a{background:#242d3b;color:var(--ink);border:1px solid #404b5d;border-radius:12px;min-height:44px;padding:9px 15px;font:inherit;cursor:pointer}
      .ll.ld button:hover,.ll.ld button:focus-visible{border-color:var(--gold);background:#333d4b}
      .ll.ld button[aria-pressed=true],.ll.ld .ld-go,.ll.ld .ll-primary{background:var(--gold);color:#271e14;border-color:transparent;font-weight:650}
      .ld .ld-tools{margin:12px 0}.ld .ld-tools nav{flex:1;display:flex;gap:4px;min-width:0}
      .ll.ld nav button{min-width:0;flex:1;padding:0;border:none;background:none;display:grid;align-items:center}
      .ld nav button:before{content:"";height:5px;border-radius:8px;background:#475265}
      .ld nav button.seen:before{background:#988bb7}.ld nav button:hover:before{background:#b4d7ff}
      .ld nav button[aria-current=step]:before{height:9px;background:var(--gold);box-shadow:0 0 12px #ffbf663d}
      .ll.ld section[hidden],.ll.ld [hidden]{display:none!important}
      .ll.ld section{font-size:clamp(17px,1.65vw,21px);line-height:1.48}
      .ll.ld h2{color:var(--ink);font-size:clamp(25px,3vw,35px);line-height:1.2;letter-spacing:-.025em;margin:8px 0 18px}
      .ll.ld .ll-panel{background:transparent;border:0;padding:0;box-shadow:none}
      .ll.ld .ll-lab,.ll.ld .ll-example{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(18px,4vw,55px);align-items:center}
      .ll.ld .ll-board{border-radius:20px;background:radial-gradient(ellipse at 75% 45%,#ffc56c18,transparent 58%),radial-gradient(#414959 1px,transparent 1px) 0 0/19px 19px,#1c2431;border:1px solid var(--edge);padding:24px;min-height:180px;display:flex;align-items:center;justify-content:space-around}
      .ll.ld .ll-light svg{width:88px;height:100px;color:#778298}.ll.ld .ll-glow svg{color:#ffd47d;filter:drop-shadow(0 0 19px #ffc65988)}
      .ll.ld .ll-light,.ll.ld .ll-switches{display:grid;justify-items:center;gap:10px}
      .ll.ld [aria-checked=true]{background:#80dfbe;color:#10271e}
      .ll.ld table{width:100%;border-collapse:collapse;font-size:1.16em;background:#1d2634;border-radius:16px;overflow:hidden}
      .ll.ld :is(th,td){text-align:center;padding:11px 6px;border:0;border-bottom:1px solid var(--edge);background:transparent;color:var(--ink)}
      .ll.ld th,.ll.ld .ll-title strong,.ll.ld .ll-equation,.ll.ld [data-answer]{color:var(--gold)}
      .ll.ld .ll-active td{background:#344a49;color:#abf2d6;font-weight:700}
      .ll.ld .ll-signs{display:flex;flex-wrap:wrap;gap:20px;margin-top:18px}
      .ll.ld .ll-signs>div{flex:1;background:transparent;border:none;padding:0;min-width:130px}
      .ll.ld small,.ll.ld .ll-muted{color:#bbc6d6}.ll.ld small{display:block}
      .ll.ld code{color:#c6dfff;background:transparent}
      .ld footer{justify-content:space-between;border-top:1px solid var(--edge);padding-top:16px;margin-top:22px}
      .ld footer button:last-child{margin-left:auto}
      .ld dialog{width:min(510px,94%);max-height:85dvh;background:#1a222f;color:var(--ink);border:1px solid var(--edge);border-radius:22px;padding:22px}
      .ld dialog::backdrop{background:#050a14bb}.ld dialog button{margin:3px}.ld dialog form{float:right}
      .ld dialog a{display:block;margin-top:18px;text-decoration:none}
      .ll.ld .ll-bar{border-top:1.5px solid currentColor;display:inline-block;padding-top:1px}.ll.ld .ll-wrong{outline:2px solid #f88887}.ll.ld .ll-solved{border-color:#86dcb6}
      @media(max-width:720px){.ll.ld .ll-lab,.ll.ld .ll-example{grid-template-columns:1fr}.ll.ld .ld-tools nav{flex-basis:100%}.ld .ld-tools{gap:0}.ll.ld .ll-board{padding:10px}.ll.ld h1{width:100%}.ll.ld section{overflow-wrap:anywhere}.ll.ld .ll-signs{gap:9px}}
      </style>
      <h1><a href="#/class/10/lessons/logic" aria-label="К занятиям по логике">‹ ${bulb}</a>${title}</h1>
      <div class="ld-tools"><button data-menu>☰　Содержание</button>
      <nav aria-label="Карточки">${labels.map((l,i)=>`<button data-jump="${i}" aria-label="${l}"></button>`).join('')}</nav></div>
      <dialog><form method="dialog"><button aria-label="Закрыть">×</button></form><h2>Содержание</h2><p>Ты научишься отличать высказывания от других фраз, строить таблицы истинности и вычислять логические выражения.</p>
      ${labels.map((l,i)=>`${i===1||i===9||i===13?'<br>':''}<button data-jump="${i}">${l}</button>`).join('')}
      <a href="#/class/10/lessons/logic">← К занятиям по логике</a></dialog>
      ${[examples,lab,expressions,practice,checkup].map(fn=>`<section hidden>${fn()}</section>`).join('')}
      <footer><button data-prev>← Назад</button><button class="ld-go" data-next>Далее →</button></footer></div>`;
  }
  function mount(main){
    const lesson=main.querySelector('.ld'), panels=lesson.querySelectorAll('section');
    for(const [i,slot] of [[0,'statements'],[2,'laws']]){
      const source=panels[i].querySelector('.ll-note');
      panels[3].querySelector('[data-'+slot+'-note]').append(...Array.from(source.children).filter(el=>el.tagName!=='SUMMARY').map(el=>el.cloneNode(true)));
    }
    mountExamples(panels[0]);
    const labAt=mountLab(panels[1]);
    mountExpressions(panels[2]);
    mountQuiz(panels[4]);
    const menu=lesson.querySelector('dialog'),prev=lesson.querySelector('[data-prev]'),next=lesson.querySelector('[data-next]');
    const seen=new Set(recall('visited')||[]);
    let current;
    function open(i){
      if(!labels[i])return;
      current=i;
      const g=group(i);
      panels.forEach((p,j)=>p.hidden=j!==g);
      if(g===1)labAt(i-1);
      panels[2].querySelectorAll('[data-demo]').forEach((el,j)=>el.hidden=j!==i-9);
      seen.add(i);
      lesson.querySelectorAll('[data-jump]').forEach(b=>{
        const j=Number(b.dataset.jump);
        b.classList.toggle('seen',seen.has(j));
        b.setAttribute('aria-current',j===i?'step':'false');
        if(menu.contains(b))b.setAttribute('aria-pressed',String(i===j));
      });
      prev.hidden=i===0;next.hidden=i===labels.length-1;
      remember('section',g);remember('deck',i);remember('visited',[...seen]);
      if(menu.open)menu.close();
      if(lesson.getBoundingClientRect().top<0)lesson.scrollIntoView({block:'start'});
      lesson.scrollTop=0;
    }
    lesson.querySelector('[data-menu]').onclick=()=>menu.showModal();
    lesson.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>open(Number(b.dataset.jump)));
    prev.onclick=()=>open(current-1);next.onclick=()=>open(current+1);
    const saved=recall('deck');
    open(Number.isInteger(saved)&&labels[saved]?saved:([0,1,9,13,14][recall('section')]||0));
  }
  return {title, route, card, page, mount};
})();
