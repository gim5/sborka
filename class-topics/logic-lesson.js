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
    ['rain', 'Сейчас идёт дождь.', 1, 'Посмотри в окно. Для этого места и момента ответ однозначен.'],
    ['rain', 'Сейчас идёт дождь?', null, 'Вопрос. Достаточно заменить вопросительный знак точкой, чтобы получить утверждение.'],
    ['rain', 'Посмотрите на улицу.', null, 'Это просьба. Её можно выполнить, но нельзя назвать истинной или ложной.'],
    ['rain', 'Красиво!', null, 'Это восклицание. Каждый может оценить вид из окна по-своему.'],
    ['shape', 'У квадрата 10 сторон, и все равные.', 0, 'У квадрата четыре стороны. Ошибочное утверждение тоже является высказыванием.'],
    ['shape', 'Все стороны квадрата равны.', 1, 'Это свойство любого квадрата.'],
    ['shape', 'Синий квадрат.', null, 'Назван предмет. Сравни с утверждением «Этот квадрат синий».'],
    ['book', 'История — интересный предмет.', null, 'Это оценка. По какому общему признаку решить, интересен ли предмет?'],
    ['book', 'По мнению Ани, история — интересный предмет.', 1, 'Теперь можно проверить, что именно сказала Аня. Её слова записаны на карточке.'],
    ['city', 'В городе N живут более 2 миллионов человек.', null, 'Город не указан. Подставь конкретное название.'],
    ['city', 'В Москве живут более 2 миллионов человек.', 1, 'Город указан. Численность населения можно проверить, даже если ты её не помнишь.'],
    ['math', 'Сумма X и Y равна 36.', null, 'Без значений X и Y ответ меняется. Например, 20 + 16 = 36, а 20 + 15 ≠ 36.'],
    ['math', 'Сумма 20 и 15 равна 36.', 0, 'Теперь оба числа известны. 20 + 15 = 35, поэтому высказывание ложно.']
  ];
  const scenes = {
    rain: `<rect width="300" height="210" fill="#9ac8de"/>
      <circle cx="239" cy="50" r="31" fill="#ffda91"/>
      <path d="M-5 80Q0 41 38 46C52-9 127 4 131 44Q171 25 187 61Q238 58 234 88H-5" fill="#e1f1f3"/>
      <path d="M104 101Q101 71 140 70Q159 33 202 63Q221 86 244 73Q290 63 305 88V116H100" fill="#c2deeb"/>
      <path d="M0 166Q120 88 300 160V210H0" fill="#72aaa2"/>
      <path d="M0 150Q85 134 192 210H0" fill="#447b78"/>
      <path d="M190 191v-56l33-24 34 24v56" fill="#ffe2aa"/>
      <path d="M180 138l43-33 43 33Z" fill="#995447"/><path d="M211 151h22v22h-22" fill="#416572"/>
      <path d="M23 210Q177 175 300 183V210" fill="#315956"/>
      <g stroke="#487993" stroke-width="3" stroke-linecap="round">${Array.from({length:24},(_,i)=>
        `<path d="M${16+i%8*38+(i%3)*7} ${24+Math.floor(i/8)*53+i%4*10}l-7 14"/>`).join('')}</g>`,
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

  function note(page, text) {
    return `<details class="ll-note"><summary>${icon('book')} В тетрадь <small>с. ${page}</small></summary>${text}</details>`;
  }
  function choices(key, names, current = 0) {
    return names.map((name,i) => `<button data-${key}="${i}" aria-pressed="${current === i}">${name}</button>`).join('');
  }
  function examples() {
    return `<div class="ll-row ll-numbers">${choices('example', statements.map((_,i)=>i+1))}</div>
      <div class="ll-panel ll-example">
        <svg viewBox="0 0 300 210" role="img" aria-label="Иллюстрация к примеру"></svg>
        <div><h2></h2><p>Это высказывание?</p>
          <div class="ll-row">${choices('claim',['Да','Нет'], -1)}</div>
          <div class="ll-row" data-truth hidden>${choices('value',['0 · Ложь','1 · Истина'], -1)}</div>
          <div role="status"></div>
        </div>
      </div>
      ${note('159–161', `<p><b>Логика</b> — это наука о законах и формах правильного мышления.</p>
        <p><b>Логическое высказывание</b> — это повествовательное предложение, про которое можно однозначно сказать, истинно оно или ложно.</p>
        <p><b>Алгебра логики</b> — это математический аппарат, с помощью которого записывают, вычисляют, упрощают и преобразуют логические высказывания.</p>
        <p>Простые высказывания нельзя разделить на более мелкие высказывания.</p>
        <p>Сложные (составные) высказывания строятся из простых с помощью логических связок (операций) «И», «ИЛИ», «НЕ», «если..., то», «тогда и только тогда».</p>`)}
      <p class="ll-muted">Джордж Буль разработал основы алгебры логики. &nbsp; <b>0</b> — ложь, <b>1</b> — истина.</p>`;
  }

  function select(root, key, index) {
    root.querySelectorAll(`[data-${key}]`).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
  }
  function mountExamples(root) {
    const panel = root.querySelector('.ll-example');
    const status = panel.querySelector('[role=status]');
    const truth = panel.querySelector('[data-truth]');
    const labels = {rain:'За окном идёт дождь', shape:'Синий квадрат', book:'Аня говорит «Мне интересна история!»',
      city:'Город', math:'X + Y = 36'};
    let index;
    function show(i) {
      index = i;
      const [scene, phrase] = statements[i];
      select(root,'example',i);
      select(root,'claim',-1);
      select(root,'value',-1);
      truth.hidden = true;
      status.textContent = '';
      panel.querySelector('h2').textContent = phrase;
      const picture = panel.querySelector('svg');
      picture.innerHTML = scenes[scene];
      picture.setAttribute('aria-label',labels[scene]);
    }
    root.querySelectorAll('[data-example]').forEach((button,i)=>button.onclick=()=>show(i));
    root.querySelectorAll('[data-claim]').forEach((button,i)=>button.onclick=()=>{
      select(root,'claim',i);
      select(root,'value',-1);
      const [,,value,why] = statements[index];
      const correct = (value === null) === (i === 1);
      truth.hidden = !correct || value === null;
      status.textContent = truth.hidden ? (correct ? 'Верно. ' : 'Проверь свой выбор. ') + why : 'Каково его значение?';
    });
    root.querySelectorAll('[data-value]').forEach((button,i)=>button.onclick=()=>{
      select(root,'value',i);
      const [,,value,why] = statements[index];
      status.textContent = (value === i ? 'Верно. ' : 'Проверь ещё раз. ') + why;
    });
    show(0);
  }

  const operations = [
    {
      tab:'НЕ', name:'Отрицание · инверсия', sign:'¬', formula:'¬A', calc:a=>1-a,
      phrase:'Сейчас нет дождя.', rule:'Значение меняется на противоположное.',
      identities:'¬(¬A) = A', page:162,
      quote:'Операцию «НЕ» называют отрицанием или инверсией (англ. <i>inverse</i> — обратный). В алгебре логики всего два возможных значения (0 и 1), поэтому логическое отрицание — это переход от одного значения к другому, от 1 к 0 или наоборот. Если высказывание A истинно, то НЕ A ложно, и наоборот.'
    },
    {
      tab:'И', name:'Конъюнкция · логическое умножение', sign:'∧', formula:'A · B', calc:(a,b)=>a*b,
      phrase:'Идёт дождь, и форточка открыта.', rule:'Нужны обе единицы.',
      identities:'A ∧ B = A · B &nbsp; &nbsp; A · 0 = 0 &nbsp; &nbsp; A · 1 = A', page:163,
      quote:'Пусть есть два высказывания: A — «Сейчас идёт дождь», B — «Форточка открыта». Сложное высказывание «A И B» выглядит так: «Сейчас идёт дождь и открыта форточка». Оно будет истинным в том и только в том случае, когда оба высказывания A и B истинны одновременно.'
    },
    {
      tab:'ИЛИ', name:'Дизъюнкция · логическое сложение', sign:'∨', formula:'A + B', calc:(a,b)=>Math.max(a,b),
      phrase:'Идёт дождь или форточка открыта.', rule:'Достаточно одной единицы. Две тоже подходят.',
      identities:'A ∨ B = A + B &nbsp; &nbsp; A + 0 = A &nbsp; &nbsp; A + 1 = 1', page:164,
      quote:'Высказывание «Сейчас идёт дождь или форточка открыта» истинно тогда, когда истинно хотя бы одно из входящих в него высказываний (в том числе когда истинны оба высказывания одновременно).'
    },
    {
      tab:'XOR', name:'Исключающее ИЛИ · сложение по модулю 2', sign:'⊕', formula:'A ⊕ B', calc:(a,b)=>a^b,
      phrase:'Либо идёт дождь, либо открыта форточка. Только одно из двух.', rule:'Значения должны различаться.',
      identities:'A ⊕ B = (¬A · B) + (A · ¬B) <br> A ⊕ 0 = A &nbsp; &nbsp; A ⊕ 1 = ¬A &nbsp; &nbsp; A ⊕ A = 0', page:165,
      quote:'Операция «исключающее ИЛИ» отличается от обычного «ИЛИ» только тем, что её результат равен 0, если оба значения равны 1 (последняя строка в таблице истинности). То есть результат этой операции — истина в том и только в том случае, когда два значения не равны (рис. 3.6).'
    },
    {
      tab:'Импликация', name:'Импликация · следование', sign:'→', formula:'A → B', calc:(a,b)=>Number(a<=b),
      phrase:'Если идёт дождь, то форточка открыта.', rule:'Ложь только при A = 1 и B = 0.',
      identities:'A → B = ¬A ∨ B', page:167,
      quote:'Мы часто используем логическую связку «если..., то», например: «Если пойдёт дождь, то я надену плащ» или «Если все стороны прямоугольника равны, то это квадрат». В логике эта связка называется импликацией (следованием) и обозначается стрелкой: A → B («если A, то B», «из A следует B»).'
    },
    {
      tab:'Эквивалентность', name:'Эквивалентность · эквиваленция', sign:'↔', formula:'A ↔ B', calc:(a,b)=>Number(a===b),
      phrase:'Дождь идёт тогда и только тогда, когда форточка открыта.', rule:'Значения должны совпадать. Два нуля тоже подходят.',
      identities:'A ↔ B = ¬(A ⊕ B) = (¬A · ¬B) + (A · B)', page:168,
      quote:'Эквивалентность (или эквиваленция, равносильность) — это логическая операция, которая соответствует связке «тогда и только тогда». Высказывание A ↔ B истинно в том и только в том случае, когда A = B (см. таблицу истинности — рис. 3.9).'
    },
    {
      tab:'И-НЕ', name:'Штрих Шеффера · И-НЕ', sign:'|', formula:'A | B', calc:(a,b)=>1-a*b,
      phrase:'Неверно, что идёт дождь и открыта форточка.', rule:'Сначала И, затем отрицание результата.',
      identities:'A | B = ¬(A · B)'
    },
    {
      tab:'ИЛИ-НЕ', name:'Стрелка Пирса · ИЛИ-НЕ', sign:'↓', formula:'A ↓ B', calc:(a,b)=>1-Math.max(a,b),
      phrase:'Нет дождя, и форточка закрыта.', rule:'Сначала ИЛИ, затем отрицание результата.',
      identities:'A ↓ B = ¬(A + B)'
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
    return `<div class="ll-row ll-sub">${choices('operation', operations.map(op=>op.tab))}</div>
      <div class="ll-operation"></div>`;
  }
  function mountLab(root) {
    const area = root.querySelector('.ll-operation');
    const bits = [1,0];
    let covered = false;
    function show(i) {
      select(root,'operation',i);
      const op = operations[i];
      const single = i===0;
      const rows = single ? [[0],[1]] : pairs;
      area.innerHTML = `<h2>${op.name}</h2><p>${op.phrase}</p>
        <div class="ll-panel ll-lab">
          <div>
            <div class="ll-machine">
              <div>${inputs(single ? ['A · Идёт дождь'] : ['A · Идёт дождь','B · Открыта форточка'])}</div>
              <svg viewBox="0 0 200 140" preserveAspectRatio="none" aria-hidden="true">
                <path d="${single?'M0 70H80':'M0 34H45V55H90'}"/>
                ${single?'':'<path d="M0 106H45V85H90"/>'}<path d="M120 70H200"/>
              </svg>
              <strong>${op.sign}</strong><span>${bulb}</span>
            </div>
            <div class="ll-equation" aria-live="polite"></div>
            <div class="ll-row" data-predict hidden>Результат ${choices('guess',['0','1'],-1)}</div>
            <p data-reason role="status"></p>
          </div>
          <div class="ll-table">
            ${table(single?['A',op.formula]:['A','B',op.formula], rows.map(values=>[...values,op.calc(...values)]))}
            <button data-cover>Заполнить таблицу</button>
          </div>
        </div>
        <p class="ll-identity">${op.identities}</p>
        ${op.quote ? note(single ? '162–163' : op.page, `<p>${op.quote}</p>` + (single ?
          '<p>Эта таблица состоит из двух частей: слева перечисляются все возможные значения исходной величины (их всего два — 0 и 1), а в последнем столбце записывают результат выполнения логической операции для каждого из этих вариантов. Такая таблица называется таблицей истинности логической операции.</p><p>Таблица истинности задаёт логическую функцию, т. е. правила преобразования входных логических значений в выходные.</p>' : '')) : ''}`;
      const cover = area.querySelector('[data-cover]');
      const solved = new Set();
      const reason = area.querySelector('[data-reason]');
      const cells = area.querySelectorAll('tbody td:last-child');
      const wires = area.querySelectorAll('.ll-machine > svg path');
      const currentRow = ()=>single ? bits[0] : 2*bits[0]+bits[1];
      function render() {
        const [a,b] = bits;
        const row = currentRow();
        const value = op.calc(a,b);
        const waiting = covered && !solved.has(row);
        cover.textContent = covered ? 'Показать таблицу' : 'Заполнить таблицу';
        cells.forEach((cell,j)=>{
          cell.parentElement.classList.toggle('ll-active',row===j);
          cell.textContent = covered && !solved.has(j) ? '?' : op.calc(...rows[j]);
        });
        area.querySelector('[data-predict]').hidden = !waiting;
        area.querySelector('.ll-machine span').classList.toggle('ll-lit',!waiting && !!value);
        wires.forEach((wire,j)=>wire.classList.toggle('ll-on',j===wires.length-1 ? !waiting && !!value : !!bits[j]));
        const expression = op.formula.replace('A',a).replace('B',b);
        area.querySelector('.ll-equation').textContent = `${op.formula} = (${expression}) = ${waiting?'?':value}`;
        reason.textContent = waiting ? '' : i===4 && !a ?
          'Дождя нет. Условие ничего не требует от форточки. Оба значения B подходят.' : op.rule;
      }
      cover.onclick=()=>{
        covered = !covered;
        solved.clear();
        render();
      };
      area.querySelectorAll('[data-guess]').forEach((button,j)=>button.onclick=()=>{
        if (j!==op.calc(...bits)) {
          reason.textContent = 'Попробуй ещё раз. ' + op.rule;
          return;
        }
        solved.add(currentRow());
        render();
        reason.textContent = (solved.size===rows.length ? 'Таблица заполнена. ' : 'Верно. ') + reason.textContent;
      });
      mountBits(area,bits,render);
    }
    root.querySelectorAll('[data-operation]').forEach((button,i)=>button.onclick=()=>show(i));
    show(0);
  }

  function expressions() {
    return `<div class="ll-row ll-sub">${choices('topic',['Порядок действий','Отрицание фразы','Обратимость','Сколько операций?'])}</div>
      <div class="ll-panel" data-demo>
        <h2>(A + B) · (B + C) + A · C</h2>
        <p>Скобки → НЕ → И → ИЛИ и XOR → импликация → эквивалентность</p>
        <div class="ll-row">${inputs(['A','B','C'])}</div>
        <div class="ll-equation" aria-live="polite"></div>
        <div class="ll-row"><button data-prev>Назад</button><button data-next>Следующий шаг</button></div>
        <p class="ll-muted">В тесте знак * обозначает И, знак + обозначает ИЛИ.</p>
        ${note(171,'<p><b>Формализация</b> — это переход от конкретного содержания к формальной записи с помощью некоторого языка.</p>')}
      </div>
      <div class="ll-panel" data-demo hidden>
        <h2>Как опровергнуть фразу?</h2>
        <p>«Свет включён и дверь открыта».</p>
        <div class="ll-row">${inputs(['A · Свет включён','B · Дверь открыта'])}</div>
        <div class="ll-equation" aria-live="polite"></div>
        <p>Достаточно, чтобы не выполнялось хотя бы одно условие.</p>
        <details><summary>Отрицание</summary><p>«Свет выключен или дверь закрыта».</p>
          <p class="ll-identity">¬(A · B) = ¬A + ¬B</p>
          <p>А если в исходной фразе стоит «или»?</p>
          <p class="ll-identity">¬(A + B) = ¬A · ¬B</p>
        </details>
      </div>
      <div class="ll-panel" data-demo hidden>
        <h2>Вернётся ли A после двух действий?</h2>
        <p>Во второй раз берём то же значение B.</p>
        <div class="ll-row">${inputs(['A','B'])}</div>
        <div class="ll-reverse"></div>
        <p>Проверь все четыре пары. Для НЕ и XOR исходное значение возвращается всегда.</p>
      </div>
      <div class="ll-panel" data-demo hidden>
        <h2>Сколько операций с двумя переменными?</h2>
        <p>Меняй последний столбец. Получится ли собрать ИЛИ?</p>
        <div class="ll-count">
          ${table(['A','B','F'],pairs.map(([a,b],i)=>[a,b,`<button data-out="${i}" aria-label="F при A = ${a}, B = ${b}">0</button>`]))}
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
    root.querySelectorAll('[data-topic]').forEach((button,i)=>button.onclick=()=>{
      select(root,'topic',i);
      demos.forEach((demo,j)=>demo.hidden=i!==j);
    });
    const [order, negative, reverse, count] = demos;
    const prev = order.querySelector('[data-prev]');
    const next = order.querySelector('[data-next]');
    mountBits(order,[1,0,1],(a,b,c)=>{
      const x = Math.max(a,b), y = Math.max(b,c);
      const steps = [
        `(${a} + ${b}) · (${b} + ${c}) + ${a} · ${c}`,
        `${x} · ${y} + ${a} · ${c}`,
        `${x*y} + ${a*c}`,
        String(Math.max(x*y,a*c))
      ];
      function show(i) {
        order.querySelector('.ll-equation').textContent = steps[i];
        prev.disabled = i===0;
        next.textContent = i===steps.length-1 ? 'Сначала' : 'Следующий шаг';
        prev.onclick = ()=>show(i-1);
        next.onclick = ()=>show((i+1)%steps.length);
      }
      show(0);
    });
    mountBits(negative,[1,1],(a,b)=>{
      negative.querySelector('.ll-equation').textContent = `A · B = ${a*b}　 ¬(A · B) = ${1-a*b}`;
    });
    mountBits(reverse,[1,0],(a,b)=>{
      const rows = operations.slice(0,5).map(({tab,calc})=>{
        const first = calc(a,b);
        const second = calc(first,b);
        return [tab,a,first,second,second===a?'Да':'Нет'];
      });
      reverse.querySelector('.ll-reverse').innerHTML = table(['','A','Шаг 1','Шаг 2','A вернулось?'],rows);
    });
    const names = ['0','И','A · ¬B','A','¬A · B','B','XOR','ИЛИ','ИЛИ-НЕ','Эквивалентность','¬B','B → A','¬A','A → B','И-НЕ','1'];
    const outputs = count.querySelectorAll('[data-out]');
    function identify() {
      const column = Array.from(outputs,button=>button.textContent).join('');
      count.querySelector('.ll-equation').textContent = `${column} → ${names[parseInt(column,2)]}`;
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
        'Например, «12 больше 8» — истина. «3 больше 8» — ложь.'],
      ['Запиши отрицание фразы «Файл сохранён и окно закрыто».',
        'Файл не сохранён или окно не закрыто. Достаточно одного нарушения.'],
      ['Построй таблицу истинности для (A + B) · ¬(A · B). Узнай операцию.',
        table(['A','B','A + B','¬(A · B)','F'],pairs.map(([a,b])=>[a,b,Math.max(a,b),1-a*b,a^b]))+'Это исключающее ИЛИ.'],
      ['Вычисли (A + C) · (B + C) + A · ¬B при A = 1, B = 0, C = 0. Запиши промежуточные значения.',
        '(1 + 0) · (0 + 0) + 1 · ¬0 = 1 · 0 + 1 · 1 = 0 + 1 = 1.']
    ];
    return `<h2>Самостоятельно в тетради</h2><ol class="ll-tasks">${tasks.map(([task,solution])=>
      `<li>${task}<details><summary>Сверить</summary>${solution}</details></li>`).join('')}</ol>`;
  }

  // Упражнения на те же умения, что и в тесте № 17, с другими условиями.
  const quiz = [
    ['Какие фразы являются высказываниями?',
      ['У треугольника четыре стороны.', 'Открой окно.', 'Завтра понедельник?', 'В неделе семь дней.', 'В городе N есть метро.'], [0,3],
      'Ложное утверждение тоже подходит. В последней фразе город не указан.'],
    ['Кто разработал основы алгебры логики?',
      ['Блез Паскаль','Аристотель','Джордж Буль','Клод Шеннон'], [2], 'Алгебру логики также называют булевой алгеброй.'],
    ['Как записать конъюнкцию?', ['A + B','A · B','¬A','A ⊕ B'], [1], 'Конъюнкция — это И. Нужны две единицы.'],
    ['У какой операции результат равен 0 только для пары 00?',
      ['Конъюнкция','Импликация','Дизъюнкция','Исключающее ИЛИ'], [2], 'У обычного ИЛИ достаточно одной единицы.'],
    ['«Лампа горит тогда и только тогда, когда цепь замкнута». Какая это операция?',
      ['Импликация','Эквивалентность','Дизъюнкция','Инверсия'], [1], 'Значения должны совпадать в обоих направлениях.'],
    ['«Если число делится на 10, то оно делится на 5». Какая это операция?',
      ['Конъюнкция','Эквивалентность','Импликация','Дизъюнкция'], [2], '«Если …, то …» записывают стрелкой →.'],
    ['Какие выражения всегда равны 0?',
      ['A · ¬A','A xor 0','0 · A','A + A','A xor A'], [0,2,4], 'Подставь по очереди 0 и 1. У XOR равные входы дают ноль.'],
    ['Какие выражения всегда равны 1?',
      ['A · 1','A + ¬A','A xor 1','1 + A','(A xor A) xor 1'], [1,3,4], 'Проверь оба значения A. Запись xor означает ⊕.'],
    ['Сколько разных последних столбцов может быть в таблице истинности операции с двумя переменными?',
      null,'16','Для каждой из четырёх строк есть два варианта. Перемножь числа вариантов.'],
    ['Какие из этих операций всегда возвращают A после двух применений? В обоих шагах B одинаково.',
      ['И','НЕ','ИЛИ','Импликация','XOR'], [1,4], 'Два отрицания отменяют друг друга. Для XOR проверь отдельно B = 0 и B = 1.'],
    ['Вычисли (A + B) · (A + C) + B · C при A = 0, B = 1, C = 1.',
      null,'1','В обеих скобках получается 1. Вспомни, чему равно логическое 1 + 1.'],
    ['Какой операции равносильно ¬X ∨ Y?',
      ['Y → X','X ↔ Y','X → Y','X ∧ Y'], [2], 'Выражение ложно только при X = 1 и Y = 0.'],
    ['Что задаёт выражение (A ∧ ¬B) ∨ (¬A ∧ B)?',
      ['Эквиваленцию','Сложение по модулю 2','И','Обычное ИЛИ'], [1], 'Единица получается только для пар 10 и 01.'],
    ['Выбери отрицание фразы «Идёт дождь и дует ветер».',
      ['Нет дождя и нет ветра.', 'Идёт дождь или дует ветер.', 'Нет дождя или нет ветра.', 'Нет дождя и дует ветер.'], [2],
      'Достаточно, чтобы хотя бы одно из двух утверждений было ложным.']
  ];

  function checkup() {
    return `<div class="ll-row ll-numbers">${choices('question',quiz.map((_,i)=>i+1))}</div>
      <div class="ll-panel">${quiz.map(([question,options,answer],i)=>{
        const many = options && answer.length>1;
        return `<form data-test="${i}" hidden>
          <h2>${question}</h2>
          ${options ? `<p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>
            ${options.map((option,j)=>`<label><input type="${many?'checkbox':'radio'}" name="choice" value="${j}">${option}</label>`).join('')}` :
            '<label>Ответ <input name="number" inputmode="numeric" autocomplete="off"></label>'}
          <div role="status"></div><button class="ll-primary">Проверить</button>
        </form>`;
      }).join('')}
      <div data-result hidden><h2>Проверка завершена</h2><p></p><button>Пройти ещё раз</button></div></div>`;
  }
  function mountQuiz(root) {
    const forms = root.querySelectorAll('form');
    const buttons = root.querySelectorAll('[data-question]');
    const result = root.querySelector('[data-result]');
    const solved = new Set(), mistakes = new Set();
    function show(i) {
      select(root,'question',i);
      forms.forEach((form,j)=>form.hidden=i!==j);
      result.hidden = i!==quiz.length;
      result.querySelector('p').textContent = `С первой попытки решено ${quiz.length-mistakes.size} из ${quiz.length}.`;
    }
    result.querySelector('button').onclick=()=>{
      root.innerHTML = checkup();
      mountQuiz(root);
    };
    buttons.forEach((button,i)=>button.onclick=()=>show(i));
    forms.forEach((form,i)=>{
      const [,options,answer,reason] = quiz[i];
      const message = form.querySelector('[role=status]');
      const submit = form.querySelector('button');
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
        if (!correct) {
          mistakes.add(i);
          message.textContent = 'Попробуй ещё раз. ' + reason;
          return;
        }
        solved.add(i);
        message.textContent = 'Верно. ' + reason;
        form.querySelectorAll('input').forEach(input=>input.disabled=true);
        buttons[i].classList.add('ll-solved');
        buttons[i].setAttribute('aria-description','Решено');
        submit.textContent = 'Дальше';
        if (solved.size===quiz.length) forms.forEach(item=>item.querySelector('button').textContent='Итог');
      };
    });
    show(0);
  }

  function page() {
    return crumb([['10 класс','#/class/10'],['Логика','#/class/10/lessons/logic'],['Урок']])+
      `<div class="ll">
        <div class="ll-head"><h1>${title}</h1><button data-expand>На весь экран</button></div>
        <div class="ll-row ll-tabs">${choices('section',sections)}</div>
        ${[examples,lab,expressions,practice,checkup].map(content=>`<section hidden>${content()}</section>`).join('')}
      </div><dialog class="ll-dialog" aria-label="Логические операции"></dialog>`;
  }
  function mount(main) {
    const lesson = main.querySelector('.ll');
    const panels = lesson.querySelectorAll('section');
    lesson.querySelectorAll('[data-section]').forEach((button,i)=>button.onclick=()=>{
      select(lesson,'section',i);
      panels.forEach((panel,j)=>panel.hidden=i!==j);
    });
    panels[0].hidden = false;
    mountExamples(panels[0]);
    mountLab(panels[1]);
    mountExpressions(panels[2]);
    mountQuiz(panels[4]);

    const dialog = main.querySelector('.ll-dialog');
    const expand = lesson.querySelector('[data-expand]');
    expand.onclick=()=>{
      if (dialog.open) return dialog.close();
      dialog.append(lesson);
      expand.textContent = 'Свернуть';
      dialog.showModal();
    };
    dialog.onclose=()=>{
      dialog.before(lesson);
      expand.textContent = 'На весь экран';
      expand.focus({preventScroll:true});
    };
  }
  return {title, route, card, page, mount};
})();
