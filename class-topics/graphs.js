const graphLesson = (() => {
  const title = 'Ориентированный и взвешенный граф';
  const route = '/class/9/lessons/directed-weighted-graph';
  const back = '#/class/9/lessons/modeling';
  const tabs = ['Вес ребра', 'Матрица', 'Направление', 'Кратчайший путь', 'Домашнее задание', 'Проверка'];
  const labels = ['Дом', 'Библиотека', 'Кафе', 'Музей', 'Школа'];
  const letters = 'ДБКМШ';
  const positions = [[31,102],[145,36],[145,168],[289,168],[289,36]];
  // Начало, конец, километры, минуты. Порядок задаёт направление в режиме со стрелками.
  const roads = [[0,1,3,6],[0,2,7,5],[2,1,2,4],[1,4,8,12],[2,3,4,6],[3,4,1,2]];
  const units = ['уч.', 'км', 'мин'];
  const weight = (edge, mode) => mode ? edge[mode+1] : 1;
  const edgeAt = (a,b,directed) => roads.find(([x,y]) =>
    (x===a && y===b) || (!directed && x===b && y===a));
  const pathName = path => path.map(i=>letters[i]).join(' → ');
  const segments = (path,directed) => path.slice(1).map((b,i)=>edgeAt(path[i],b,directed));
  function sum(path,mode,directed) {
    const values = segments(path,directed).map(edge=>weight(edge,mode));
    return values.length ? `${values.join(' + ')}${values.length>1?' = '+values.reduce((a,b)=>a+b):''} ${units[mode]}` : 'Старт у дома';
  }

  function card() {
    return `<a class="sl-card" href="#${route}">
      <svg class="sl-logo" viewBox="0 0 80 80" fill="none" stroke="#d3bfff" stroke-width="3">
        <path d="M12 58 38 14 67 58Z M50 46l17 12-17 5"/>
        <g fill="#283735" stroke="#97e3ce"><circle cx="12" cy="58" r="9"/><circle cx="38" cy="14" r="9"/><circle cx="67" cy="58" r="9"/></g>
      </svg><strong>${title}</strong>${icon('arrow')}</a>`;
  }

  function diagram(mode,directed,active=[],visited=[],interactive=false) {
    const lines = roads.map(edge=>{
      const [a,b] = edge;
      const [x,y] = positions[a], [u,v] = positions[b];
      const angle = Math.atan2(v-y,u-x)*180/Math.PI;
      const color = active.includes(edge)?'#97e3ce':'#b0a4d5';
      return `<g stroke="${color}" fill="${color}">
        <line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke-width="${active.includes(edge)?5:2}"/>
        ${directed?`<path transform="translate(${u} ${v}) rotate(${angle})" d="M-23 0l-14 -7v14Z"/>`:''}
        ${mode?`<text x="${(x+u)/2}" y="${(y+v)/2}" stroke="#191d23" stroke-width="10" paint-order="stroke">${weight(edge,mode)}</text>`:''}
      </g>`;
    }).join('');
    const description = roads.map(e=>letters[e[0]]+(directed?' → ':' — ')+letters[e[1]]+(mode?' '+weight(e,mode)+' '+units[mode]:'')).join(', ');
    return `<div class="gr-map"><svg viewBox="0 0 320 204" role="img" aria-label="${description}">
      ${lines}${interactive?'':positions.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="22" fill="#343040" stroke="#d3bfff"/><text x="${x}" y="${y}" fill="white">${letters[i]}</text>`).join('')}</svg>
      ${interactive?positions.map(([x,y],i)=>`<button data-node="${i}" aria-label="${labels[i]}" class="${visited.includes(i)?'gr-used':''}" style="left:${x/3.2}%;top:${y/2.04}%">${letters[i]}</button>`).join(''):''}</div>`;
  }

  const sketch = `<svg viewBox="0 0 240 102" width="240" style="display:block;max-width:100%;margin:8px auto"
      role="img" aria-label="Дуги из А в Б, из Б в В и из А в В">
    <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">
      <circle cx="24" cy="78" r="18"/><circle cx="120" cy="23" r="18"/><circle cx="216" cy="78" r="18"/>
      <path d="M40 69 102 33m-12 0h12l-6 11 M136 32 198 68m-6-11 6 11h-12 M42 78H195l-10-6m10 6-10 6"/>
    </g>
    <g fill="currentColor" text-anchor="middle" font-size="18">
      <text x="24" y="84">А</text><text x="120" y="29">Б</text><text x="216" y="84">В</text>
    </g></svg>`;
  const notes = [
    '<b>Взвешенный граф</b> — граф, каждому ребру которого поставлено в соответствие некоторое число. Такое число называется <b>весом ребра</b>.',
    'Если граф невзвешенный, то считают, что вес каждого ребра равен 1.',
    '<b>Матрица смежности</b> графа — таблица с одинаковым количеством строк и столбцов, в ячейках которой указаны веса рёбер, соединяющих смежные вершины.',
    '<b>Ориентированный граф</b> — граф, рёбрам которого присвоены направления.' + sketch,
    'Если каждому ребру ориентированного графа присвоен вес, граф называют <b>взвешенным ориентированным графом</b>.',
    '<b>Длина пути</b> во взвешенном графе — сумма весов пройденных рёбер.',
    '<b>Кратчайший путь</b> — путь наименьшей длины между двумя вершинами.'
  ];
  const entries = (start,end)=>notes.slice(start-1,end).map(text=>`<p>${text}</p>`).join('');
  function note(start,end) {
    return `<details class="gr-note"><summary>В тетрадь</summary>${entries(start,end)}</details>`;
  }
  const legend = 'Д — дом, Б — библиотека, К — кафе, М — музей, Ш — школа.';
  const example = (name,body)=>`<details><summary>${name}</summary>${body}</details>`;
  function lab(i) {
    return `<div class="sl-lab" data-lab="${i}">
      <div class="sl-row">${['Без весов','Км','Мин'].map((s,j)=>`<button data-mode="${j}">${s}</button>`).join('')}
      ${i?'<button data-direction>Стрелки</button>':''}
      <button data-undo>Шаг назад</button><button data-reset>Сначала</button></div>
      <div class="sl-grid"><div data-map></div>
      <div><small>${legend}</small>
      <div class="gr-status" aria-live="polite"><b data-path></b><p class="gr-total"></p><p data-info></p></div>
      ${i===3?'<div data-found></div>':''}</div></div></div>`;
  }
  function matrix(mode,directed,edit=false,weights=null) {
    return `<table aria-label="Матрица смежности"><thead><tr><th>→</th>${labels.map((_,i)=>`<th>${letters[i]}</th>`).join('')}</tr></thead><tbody>
      ${labels.map((_,a)=>`<tr><th>${letters[a]}</th>${labels.map((_,b)=>{
        const edge = edgeAt(a,b,directed);
        const value = edge ? (weights?.[roads.indexOf(edge)] ?? weight(edge,mode)) : mode?'—':0;
        return `<td>${edit && a!==b?`<button data-cell="${a}${b}" aria-label="${labels[a]} → ${labels[b]}, ${value}">${value}</button>`:value}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function homeworkMatrix(names, rows) {
    return `<table aria-label="Матрица смежности, расстояния в километрах">
      <thead><tr><th>→</th>${[...names].map(name=>`<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((row,i)=>`<tr><th scope="row">${names[i]}</th>${row.map(km=>`<td>${km ?? '—'}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  }

  function homework() {
    return `<section hidden>
      <h2>Домашнее задание</h2>
      <p>Выполни все три задания в тетради. Для каждого пути запиши маршрут и вычисления. В одном маршруте не посещай одну и ту же вершину дважды.</p>
      <details class="gr-task sl-lab" open>
        <summary>№ 1. Построение графа</summary>
        <p>Движение одностороннее. В таблице указаны расстояния в километрах. Строка показывает, откуда едем, столбец – куда. Прочерк означает, что прямой дороги нет.</p>
        ${homeworkMatrix('АБВГД',[
          [null,4,7,null,null],
          [null,null,1,6,null],
          [null,null,null,2,6],
          [null,null,null,null,2],
          [null,3,null,null,null]
        ])}
        <ol>
          <li>Построй ориентированный взвешенный граф по матрице смежности.</li>
          <li>Запиши все возможные пути из А в Д.</li>
          <li>Найди длину каждого пути и выбери кратчайший.</li>
        </ol>
      </details>
      <details class="gr-task sl-lab">
        <summary>№ 2. Обязательная остановка</summary>
        <p>Движение двустороннее. Расстояния указаны в километрах.</p>
        ${homeworkMatrix('АБВГДЕ',[
          [null,3,6,null,null,null],
          [3,null,2,7,null,null],
          [6,2,null,2,7,null],
          [null,7,2,null,3,9],
          [null,null,7,3,null,2],
          [null,null,null,9,2,null]
        ])}
        <p>Построй граф. Найди кратчайший путь из А в Е и его длину для каждого случая отдельно.</p>
        <p>а) Все дороги открыты.</p>
        <p>б) Нужно посетить пункт Г. Проезжать через пункт В нельзя.</p>
        <p>в) Закрыта только дорога между Г и Д. Других ограничений нет.</p>
      </details>
      <details class="gr-task sl-lab">
        <summary>№ 3. Неизвестный вес</summary>
        <p>Движение одностороннее. Длина дороги из В в Г равна <var>x</var> км, где <var>x</var> – натуральное число.</p>
        <table>
          <thead><tr><th>Дорога</th><th>Длина, км</th></tr></thead>
          <tbody>${[['А → Б',4],['А → В',7],['Б → В',1],['Б → Г',6],['В → Г','<var>x</var>'],['В → Д',6],['Г → Д',2]]
            .map(([road,km])=>`<tr><td>${road}</td><td>${km}</td></tr>`).join('')}</tbody>
        </table>
        <ol>
          <li>Построй граф.</li>
          <li>При каком значении <var>x</var> длина кратчайшего пути из А в Д равна 10 км?</li>
          <li>При каком значении <var>x</var> из А в Д ведут ровно два разных кратчайших пути?</li>
          <li>Найди все натуральные значения <var>x</var>, при которых А → Б → В → Г → Д – единственный кратчайший путь из А в Д.</li>
        </ol>
      </details>
    </section>`;
  }

  function page() {
    return crumb([['9 класс','#/class/9'],['Моделирование как метод познания',back],['Урок']])+`
      <div class="sl gr" data-lesson><h1>${title}</h1>
      <div class="sl-tabs">${tabs.map((t,i)=>`<button data-tab="${i}">${t}</button>`).join('')}</div>
      <section>
        ${note(1,2)}
        <p>Нажимай на вершины. Сравни Д → Б → Ш и Д → К → М → Ш в километрах и минутах.</p>
        ${lab(0)}
        ${prediction('Какой путь быстрее?', ['Через библиотеку','Через кафе и музей'],1,'Выбери «Мин» и сложи числа на каждом пути.','Через кафе и музей — 13 мин, через библиотеку — 18 мин.')}
        ${example('Сравнить расчёты','<p>Д → Б → Ш &nbsp; 3 + 8 = 11 км, 6 + 12 = 18 мин.</p><p>Д → К → М → Ш &nbsp; 7 + 4 + 1 = 12 км, 5 + 6 + 2 = 13 мин.</p>')}
      </section>
      <section hidden>
        ${note(3,3)}
        <p>Нажми К → Б и Б → К в таблице. Включи стрелки. Что изменилось?</p>
        <div class="sl-lab" data-table>
          <div class="sl-row"><button data-arrows>Стрелки</button><button data-weights>Веса в км</button><button data-clear>Сначала</button></div>
          <div class="sl-grid"><div data-picture></div><div data-grid></div></div>
          <small>Строка — откуда, столбец — куда. ${legend}</small><p role="status"></p>
        </div>
        ${example('Как читать таблицу?', '<p>С весами пишем длину дороги, без весов — 1. Если прямой дороги нет, ставим прочерк или 0 соответственно.</p><p>Без стрелок таблица симметрична. Со стрелками читай каждое направление отдельно.</p>')}
        ${example('Как нарисовать граф?', '<p>Включи стрелки и веса. Нарисуй пять вершин. Из строки К получатся две стрелки — к Б с весом 2 и к М с весом 4. Повтори для остальных строк.</p>')}
      </section>
      <section hidden>
        ${note(4,5)}
        <p>Открой «В тетрадь» и зарисуй граф. Затем попробуй пройти Д → Б → К.</p>
        ${lab(1)}
        ${prediction('Какой путь разрешён при включённых стрелках?', ['Д → К → Б → Ш','Д → Б → К → М → Ш'],0,'Проверь направление между Б и К.','Из К в Б проехать можно. Обратно — нельзя.')}
        <details class="gr-task"><summary>Заполни строку Б</summary>
        <p>Впиши веса дорог из Б. Нет прямой стрелки — оставь поле пустым.</p>
        <div class="sl-lab sl-grid">${diagram(1,true)}
          <form data-fill><div class="sl-row">${[0,2,3,4].map(b=>`<label>Б → ${letters[b]}<input inputmode="numeric" name="v${b}"></label>`).join('')}</div>
          <p role="status"></p><button>Проверить строку</button></form>
        </div></details>
      </section>
      <section hidden>
        ${note(6,7)}
        <p>Найди четыре пути из Д в Ш без повторения вершин. Сравни их длины.</p>
        ${lab(3)}
        ${example('Сверить пути без стрелок',`<p>Д → Б → К → М → Ш &nbsp; 3 + 2 + 4 + 1 = <b>10 км</b></p>
          <p>Д → Б → Ш &nbsp; 3 + 8 = 11 км</p>
          <p>Д → К → М → Ш &nbsp; 7 + 4 + 1 = 12 км</p>
          <p>Д → К → Б → Ш &nbsp; 7 + 2 + 8 = 17 км</p>`)}
        ${prediction('Включи стрелки. Как изменится кратчайшее расстояние?', ['Не изменится','Увеличится','Уменьшится'],1,'Проверь переход Б → К.','Участок Б → К закрыт. Теперь кратчайший путь — Д → Б → Ш, 11 км.')}
        ${example('Как найти неизвестный вес?', 'Весь путь Д → К → М → Ш занимает 13 мин. На К → М остаётся 13 − 5 − 2 = 6 мин.')}
      </section>
      ${homework()}
      <section hidden><h2>Проверка</h2><div class="sl-picker">
        ${[theory,practice].map((group,g)=>{
          const name = g?'Практика':'Теория';
          return `<div class="sl-set"><b>${name}</b><div class="sl-numbers">${group.map((_,i)=>`<button aria-label="${name}, задание ${i+1}">${i+1}</button>`).join('')}</div></div>`;
        }).join('')}</div>
      <details class="lesson-notes"><summary>Весь конспект для тетради</summary>${entries(1,notes.length)}</details>
      <div data-quiz class="sl-lab"></div>
      </section>
      <button id="forward"></button></div>`;
  }

  function prediction(q,answers,right,hint,why) {
    return `<div class="sl-check"><h3>${q}</h3><div class="sl-row">
      ${answers.map((answer,i)=>`<button data-feedback="${i===right?'Верно! '+why:hint}">${answer}</button>`).join('')}
      </div><p role="status"></p></div>`;
  }

  function mountLab(box) {
    const index = Number(box.dataset.lab);
    const get = selector=>box.querySelector(selector);
    let path, mode, directed, found;
    function reset() {
      path = [0];
      mode = 1;
      directed = index===1;
      found = [];
      draw();
    }
    function draw(message='') {
      box.querySelectorAll('[data-mode]').forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
      get('[data-direction]')?.setAttribute('aria-pressed',directed);
      get('[data-undo]').disabled = path.length===1;
      get('[data-path]').textContent = pathName(path);
      get('.gr-total').textContent = sum(path,mode,directed);
      get('[data-map]').innerHTML = diagram(mode,directed,segments(path,directed),path,true);
      const atEnd = path.at(-1)===4;
      get('[data-info]').textContent = message || (atEnd?'Ты у школы.': 'Нажми на следующую вершину.');
      if(index===3) {
        const paths = found.filter(p=>segments(p,directed).every(Boolean));
        const count = directed?3:4;
        const totals = paths.map(p=>segments(p,directed).reduce((s,e)=>s+weight(e,mode),0));
        get('[data-found]').innerHTML = `<button data-new>Новый путь</button><span>Найдено путей — ${paths.length} из ${count}</span>`+
          paths.map((p,i)=>`<p>${pathName(p)} &nbsp; ${sum(p,mode,directed)}
            ${paths.length===count && totals[i]===Math.min(...totals)?'<b class="gr-total">Минимум</b>':''}</p>`).join('');
      }
    }
    box.onclick = e=>{
      const b = e.target.closest('button');
      if(!b) return;
      const d = b.dataset;
      let info = '';
      if('reset' in d) return reset();
      if('new' in d) path = [0];
      if('undo' in d && path.length>1) path.pop();
      if('mode' in d) mode = Number(d.mode);
      if('direction' in d) {
        directed = !directed;
        const invalid = segments(path,directed).findIndex(edge=>!edge);
        if(invalid>=0) {
          info = `Участок ${pathName(path.slice(invalid,invalid+2))} теперь закрыт в этом направлении. Продолжи с последней доступной вершины.`;
          path = path.slice(0,invalid+1);
        }
      }
      if('node' in d) {
        const a = path.at(-1), n = Number(d.node);
        if(a===4) info = 'Путь завершён. Начни новый или отмени последний шаг.';
        else if(path.includes(n)) info = 'Здесь уже были. Строим путь без повторений.';
        else if(!edgeAt(a,n,directed)) info = edgeAt(n,a,directed)
          ? `Стрелка ведёт в обратную сторону, ${pathName([n,a])}.`
          : 'Прямой дороги нет. Выбери соседнюю вершину.';
        else {
          path.push(n);
          if(n===4 && index===3) {
            if(found.some(p=>pathName(p)===pathName(path))) info = 'Этот путь уже записан. Попробуй другую ветвь.';
            else found.push([...path]);
          }
        }
      }
      draw(info);
      if('node' in d) get(`[data-node="${d.node}"]`).focus({preventScroll:true});
    };
    reset();
  }
  function mountMatrix(root) {
    const box = root.querySelector('[data-table]');
    const get = selector=>box.querySelector(selector);
    let directed = false, mode = 1, pair = '';
    function render() {
      get('[data-arrows]').setAttribute('aria-pressed',directed);
      get('[data-weights]').setAttribute('aria-pressed',!!mode);
      get('[data-grid]').innerHTML = matrix(mode,directed,true);
      let edge, text = '';
      if(pair) {
        const [a,b] = [...pair].map(Number);
        edge = edgeAt(a,b,directed);
        text = pathName([a,b])+(edge ? mode?` — ${weight(edge,mode)} км.`:' — связь есть.':' — прямого перехода нет.');
        const button = get(`[data-cell="${pair}"]`);
        button.setAttribute('aria-pressed',true);
        if(!directed) get(`[data-cell="${b}${a}"]`).classList.add('gr-used');
      }
      get('[data-picture]').innerHTML = diagram(mode,directed,edge?[edge]:[]);
      get('[role=status]').textContent = text;
    }
    box.onclick = e=>{
      const b = e.target.closest('button');
      if(!b) return;
      const d = b.dataset;
      if('cell' in d) pair = d.cell;
      if('arrows' in d) directed = !directed;
      if('weights' in d) mode = 1-mode;
      if('clear' in d) { directed=false; mode=1; pair=''; }
      render();
      if(d.cell) get(`[data-cell="${pair}"]`).focus({preventScroll:true});
    };
    render();
    const form = root.querySelector('[data-fill]');
    form.onsubmit = e=>{
      e.preventDefault();
      const wrong = [...form.querySelectorAll('input')].find(field=>{
        const edge = edgeAt(1,Number(field.name.slice(1)),true);
        return field.value.trim()!==(edge?String(edge[2]):'');
      });
      form.querySelector('p').textContent = wrong
        ? `Проверь Б → ${letters[wrong.name.slice(1)]}. Ищи стрелку, которая выходит из Б.`
        : 'Верно! Из Б выходит только одна дуга. Она ведёт в Ш и весит 8 км.';
      wrong?.focus();
    };
  }

  const theory = [
    ['Какой граф показан?',diagram(1,false),
      ['Ориентированный без весов','Взвешенный неориентированный','Взвешенный ориентированный'],[1],
      'Посмотри отдельно на числа и на концы линий.','У рёбер есть веса, стрелок нет.'],
    ['Какие маршруты разрешены?',diagram(0,true),
      ['Д → Б → К','К → Б → Ш','Д → К → М → Ш','Ш → М → К'],[1,2],
      'Проверь каждую стрелку по ходу движения.','Из К можно идти и в Б, и в М. Дуг Б → К и Ш → М нет.'],
    ['Какие утверждения верны для дорог с положительными весами?','',
      ['Без весов длину пути считают по числу вершин.','Матрица двусторонних дорог с одинаковыми весами в обе стороны симметрична.','Путь с большим числом рёбер может оказаться короче.','Прочерк исключает даже путь через другие вершины.'],[1,2],
      'Вспомни, что записано в одной клетке и что суммируется на пути.','В обеих половинах таблицы повторяется вес одной дороги. Два участка по 2 км короче одного в 5 км. Прочерк исключает только прямой переход.'],
    ['Какие дуги выходят из К по этой матрице?',matrix(1,true),
      ['К → Б и К → М','К → Д','К → Б и К → Ш'],[0],
      'Начни со строки К, затем прочитай заголовки столбцов с числами.','В строке К стоят 2 под Б и 4 под М. Дуга Д → К входит в К.']
  ];
  const practice = [
    ['Сколько рёбер в пути Д → Б → К → М → Ш?',diagram(0,false),4,'рёбер',
      'Считай переходы между соседними буквами.','Пять вершин соединяют четыре ребра.'],
    ['Сколько минут займёт путь Д → К → Б → Ш? Веса даны в минутах.',diagram(2,true),21,'мин',
      'Найди три дуги по порядку.','5 + 4 + 12 = 21 мин.'],
    ['В таблице указано время в минутах. Найди время пути Ш → М → К → Б.',matrix(2,false),12,'мин',
      'Посмотри клетки в строках Ш, М и К.','2 + 6 + 4 = 12 мин.'],
    ['Каков вес дуги К → Б в километрах, если весь путь Д → К → Б → Ш равен 19 км?', 'Д → К весит 6 км, Б → Ш весит 9 км.',4,'км',
      'Вычти оба известных веса из общей длины.','19 − 6 − 9 = 4 км.'],
    ['Найди длину кратчайшего пути из Д в Ш. Веса даны в километрах.',matrix(1,true,false,[4,3,2,6,5,3]),10,'км',
      'Из Д можно идти в Б или К. У пути через К два продолжения.','Через Б получается 4 + 6 = 10 км. Через К и Б выходит 3 + 2 + 6 = 11 км, через К и М — 3 + 5 + 3 = 11 км.']
  ];

  function mountQuiz(root) {
    const buttons = [...root.querySelectorAll('.sl-numbers button')];
    const box = root.querySelector('[data-quiz]');
    const solved = new Set();
    let score = 0;
    const cards = buttons.map((_,i)=>{
      const isTheory = i<theory.length;
      const [q,figure,data,key,hint,why] = isTheory?theory[i]:practice[i-theory.length];
      const many = isTheory && key.length>1;
      const form = document.createElement('form');
      form.innerHTML = `${isTheory?'':'<p class="sl-paper">Задачи из практики решай в тетради. На сайте введи только ответ.</p>'}
        <h3>${q}</h3>
        ${figure ? `<div class="sl-grid">${figure}<div>` : ''}
        ${isTheory?`<p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>
          ${data.map((opt,j)=>`<label class="sl-option"><input type="${many?'checkbox':'radio'}" name="answer" value="${j}">${opt}</label>`).join('')}`:
          `<p><label>Ответ <input inputmode="decimal" autocomplete="off"> ${key}</label></p>`}
        <p role="status"></p><button>Проверить</button>
        ${figure ? '</div></div>' : ''}`;
      const msg = form.querySelector('p[role]');
      let first = true;
      form.onsubmit = e=>{
        e.preventDefault();
        if(solved.has(i)) {
          if(solved.size===buttons.length) return show(buttons.length);
          let next = (i+1)%buttons.length;
          while(solved.has(next)) next = (next+1)%buttons.length;
          return show(next);
        }
        let ok;
        if(isTheory) {
          const values = [...form.querySelectorAll(':checked')].map(b=>Number(b.value));
          if(!values.length) { msg.textContent='Выбери ответ.'; return; }
          ok = values.length===key.length && values.every(v=>key.includes(v));
        } else {
          const value = form.querySelector('input').value.replace(/\s/g,'').replace(',','.');
          if(!/^\d+(\.\d+)?$/.test(value)) { msg.textContent='Введи число без единиц измерения.'; return; }
          ok = Number(value)===data;
        }
        if(!ok) { first=false; msg.textContent='Попробуй ещё раз. '+hint; return; }
        solved.add(i);
        if(first) score++;
        form.querySelectorAll('input').forEach(field=>field.disabled=true);
        msg.textContent='Верно! '+why;
        buttons[i].classList.add('sl-done');
        buttons[i].setAttribute('aria-description','Решено');
        form.querySelector('button').textContent=solved.size===buttons.length?'Итог':'Дальше';
        form.querySelector('button').focus();
      };
      return form;
    });
    function show(i) {
      buttons.forEach((b,j)=>{
        if(i===j) b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
      });
      if(i===cards.length) {
        box.innerHTML=`<h3>Проверка завершена</h3><p>С первой попытки — ${score} из ${cards.length}</p><button>Пройти ещё раз</button>`;
        box.querySelector('button').onclick=()=>{
          buttons.forEach(b=>{b.classList.remove('sl-done'); b.removeAttribute('aria-description');});
          mountQuiz(root);
        };
      } else {
        box.replaceChildren(cards[i]);
        if(solved.size===cards.length) cards[i].querySelector('button').textContent='Итог';
      }
      if(!box.closest('[hidden]')) {
        const heading = box.querySelector('h3');
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
        root.querySelector('.sl-picker').scrollIntoView({block:'start'});
      }
    }
    buttons.forEach((b,i)=>b.onclick=()=>show(i));
    show(0);
  }

  function mount(main) {
    const root = main.querySelector('.gr');
    const buttons = root.querySelectorAll('[data-tab]');
    const forward = root.querySelector('#forward');
    function open(i,scroll=true) {
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
      root.querySelectorAll('section').forEach((panel,j)=>panel.hidden=i!==j);
      forward.innerHTML = (tabs[i+1]||'К урокам темы')+icon('arrow');
      forward.onclick = ()=>tabs[i+1]?open(i+1):location.hash=back;
      if(scroll) {
        root.querySelector('.lesson-notes').open=false;
        buttons[i].focus({preventScroll:true});
        root.scrollIntoView();
      }
    }
    buttons.forEach((b,i)=>b.onclick=()=>open(i));
    root.querySelectorAll('[data-feedback]').forEach(b=>b.onclick=()=>{
      b.parentElement.querySelectorAll('button').forEach(choice=>choice.setAttribute('aria-pressed',choice===b));
      b.closest('.sl-check').querySelector('p').textContent=b.dataset.feedback;
    });
    root.querySelectorAll('[data-lab]').forEach(mountLab);
    mountMatrix(root);
    mountQuiz(root);
    open(0,false);
  }
  return {title,route,card,page,mount};
})();
