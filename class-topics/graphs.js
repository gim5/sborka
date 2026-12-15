const graphLesson = (() => {
  const title = 'Ориентированный и взвешенный граф';
  const route = '/class/9/lessons/directed-weighted-graph';
  const back = '#/class/9/lessons/modeling';
  const tabs = ['Вес ребра', 'Направление', 'Матрица', 'Кратчайший путь', 'Проверка'];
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

  const notes = [
    'Вершины графа обозначают объекты, рёбра — связи между ними. Во взвешенном графе каждому ребру приписано число — его вес. Длина маршрута равна сумме весов пройденных рёбер в одних единицах (км, мин). Чтобы найти неизвестный вес, вычитаем из суммы все известные веса маршрута. Без весов считаем число рёбер.',
    'В ориентированном графе у каждой связи есть направление. Направленное ребро называют дугой. Дуга К → Б разрешает переход из К в Б. Для обратного перехода нужна отдельная дуга. У дуг тоже могут быть веса.',
    'Матрица смежности — квадратная таблица связей. Строка показывает, откуда идём, столбец — куда. Без весов пишем 1 при наличии связи и 0 при её отсутствии. Для дорог с весами пишем вес или прочерк, если дороги нет. У неориентированного графа таблица симметрична относительно главной диагонали. У ориентированного симметрия необязательна.',
    'Чтобы найти кратчайший путь в небольшом графе, выпиши все допустимые пути от старта до цели без повторения вершин. Сложи веса на каждом пути и выбери наименьшую сумму. При положительных весах возвращение в уже пройденную вершину только увеличит сумму.'
  ];
  const note = i=>`<aside><strong>В тетрадь</strong>${notes[i]}</aside>`;
  const legend = 'Д — дом, Б — библиотека, К — кафе, М — музей, Ш — школа.';
  const example = (name,body)=>`<details><summary>${name}</summary>${body}</details>`;
  function lab(i) {
    return `<div class="sl-lab" data-lab="${i}">
      <div class="sl-row">${['Без весов','Км','Мин'].map((s,j)=>`<button data-mode="${j}">${s}</button>`).join('')}
      ${i?'<button data-direction>Стрелки</button>':''}</div>
      <div class="gr-pair"><div><div data-map></div><small>${legend}</small></div>
      <div><div aria-live="polite"><b data-path></b><p class="gr-total"></p><p data-info></p></div>
      <div class="sl-row"><button data-undo>Шаг назад</button><button data-reset>Сначала</button></div>
      ${i===3?'<h3>Найденные пути</h3><div data-found></div>':''}</div></div></div>`;
  }
  function matrix(mode,directed,edit=false,weights=null) {
    return `<table aria-label="Матрица смежности"><thead><tr><th>→</th>${labels.map((_,i)=>`<th>${letters[i]}</th>`).join('')}</tr></thead><tbody>
      ${labels.map((_,a)=>`<tr><th>${letters[a]}</th>${labels.map((_,b)=>{
        const edge = edgeAt(a,b,directed);
        const value = edge ? (weights?.[roads.indexOf(edge)] ?? weight(edge,mode)) : mode?'—':0;
        return `<td>${edit && a!==b?`<button data-cell="${a}${b}" aria-label="${labels[a]} → ${labels[b]}, ${value}">${value}</button>`:value}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function page() {
    return crumb([['9 класс','#/class/9'],['Моделирование как метод познания',back],['Урок']])+`
      <div class="sl gr" data-lesson><h1>${title}</h1>
      <div class="sl-tabs">${tabs.map((t,i)=>`<button data-tab="${i}">${t}</button>`).join('')}</div>
      <section>
        <h2>Всегда ли короткая дорога быстрее?</h2>
        <p>Построй путь от дома до школы через библиотеку. Дом уже выбран. Нажми Б, затем Ш. Сколько дорог ты прошёл? Переключись на «Км», затем на «Мин».</p>
        ${lab(0)}
        <p>Места на схеме — вершины, дороги — рёбра. Число на дороге называют её <b>весом</b>. На одной и той же схеме можно показать расстояние или время поездки. Время в этом примере условное.</p>
        ${example('Разбор пути через библиотеку','<p>Три вершины, но всего два перехода. Расстояние равно 3 + 8 = 11 км. Время в пути равно 6 + 12 = 18 мин. Складывать минуты с километрами нельзя.</p>')}
        <p>Нажми «Сначала» и пройди через кафе и музей. Сравни расстояние и время с первым путём.</p>
        ${prediction('Какой путь быстрее?', ['Через библиотеку','Через кафе и музей'],1,'Сравни минуты на обоих путях.','Через кафе и музей выходит 5 + 6 + 2 = 13 мин. Это на 5 мин быстрее, хотя путь на 1 км длиннее.')}
        ${example('Как найти неизвестный вес?', '<p>Путь Д → К → М → Ш занимает 13 мин. До кафе ехали 5 мин, от музея до школы — 2 мин. На участок К → М осталось 13 − 5 − 2 = 6 мин. Проверь по схеме в режиме «Мин».</p>')}
        ${note(0)}
      </section>
      <section hidden>
        <h2>Можно ли пройти путь в обратную сторону?</h2>
        <p>Теперь на дорогах одностороннее движение. Стрелка указывает, куда можно ехать. Попробуй пройти Д → Б → К. На каком шаге придётся остановиться?</p>
        ${lab(1)}
        <p>Участок К → Б называют <b>дугой</b>. Из кафе можно доехать до библиотеки, а проехать по этой же дороге обратно нельзя. Отключи стрелки и повтори попытку. Веса дорог сохранились.</p>
        ${prediction('Верни стрелки. Какой маршрут разрешён?', ['Д → К → Б → Ш','Д → Б → К → М → Ш'],0,'Проверь, у какого конца дороги между Б и К стоит стрелка.','Все три дуги направлены по ходу движения. Сумма весов равна 7 + 2 + 8 = 17 км.')}
        ${note(1)}
      </section>
      <section hidden>
        <h2>Как записать граф в таблице?</h2>
        <p>В матрице смежности каждой вершине соответствует одна строка и один столбец. Найди строку К и столбец Б. Нажми на их пересечение, затем на клетку Б → К. Почему числа одинаковые?</p>
        <div class="sl-lab" data-table>
          <div class="sl-row"><button data-arrows>Стрелки</button><button data-weights>Веса в км</button><button data-clear>Сначала</button></div>
          <div class="gr-pair"><div data-picture></div><div data-grid></div></div>
          <small>Строка — откуда, столбец — куда. ${legend}</small><p role="status"></p>
        </div>
        <p>Включи стрелки. Снова сравни эти две клетки. Отключи веса и посмотри, чем заменились расстояния.</p>
        ${example('Как восстановить схему по матрице?',`<p>Нарисуй пять вершин по заголовкам таблицы. Включи стрелки и веса. Прочитай строку К. В столбцах Б и М стоят 2 и 4. Проведи дуги К → Б и К → М, подпиши их веса. Повтори для остальных строк. В строке Ш только прочерки, поэтому из школы дуги не выходят.</p><p>Если стрелок нет, две симметричные записи обозначают одно ребро. Рисуй его один раз.</p>`)}
        <h3>Восстанови строку таблицы</h3>
        <p>Пользуйся схемой ниже. Впиши веса дорог из библиотеки в километрах. Если прямой дуги нет, оставь поле пустым.</p>
        <div class="sl-lab gr-pair">${diagram(1,true)}
          <form data-fill><div class="sl-row">${[0,2,3,4].map(b=>`<label>Б → ${letters[b]}<input inputmode="numeric" name="v${b}"></label>`).join('')}</div>
          <p role="status"></p><button>Проверить строку</button></form>
        </div>
        ${note(2)}
      </section>
      <section hidden>
        <h2>Как убедиться, что путь самый короткий?</h2>
        <p>Из дома можно пойти в библиотеку или в кафе. Начни с библиотеки. Оттуда можно сразу пойти в школу или свернуть к кафе. Испытай обе ветви, затем начни с кафе.</p>
        <p>Собери четыре пути без повторения вершин. После каждого нажимай «Новый путь». Сравни суммы в километрах, затем переключись на минуты.</p>
        ${lab(3)}
        ${example('Разбор всех вариантов',`<p>Через библиотеку получаем Д → Б → Ш (3 + 8 = 11 км) и Д → Б → К → М → Ш (3 + 2 + 4 + 1 = 10 км).</p>
          <p>Через кафе получаем Д → К → Б → Ш (7 + 2 + 8 = 17 км) и Д → К → М → Ш (7 + 4 + 1 = 12 км).</p>
          <p>У пути через кафе и музей четыре вершины. У кратчайшего — пять. Мы перебрали все варианты первого шага и все продолжения до школы, поэтому путь длиной 10 км действительно кратчайший.</p>`)}
        ${prediction('Включи стрелки и выбери «Км». Что станет с прежним минимумом в 10 км?', ['Сохранится','Увеличится','Уменьшится'],1,'Проверь переход Б → К на пути длиной 10 км.','Переход Б → К запрещён. Из оставшихся длин 11, 12 и 17 км наименьшая равна 11 км.')}
        ${note(3)}
      </section>
      <section hidden><h2>Проверка</h2><div class="sl-picker">
        ${[theory,practice].map((group,g)=>{
          const name = g?'Практика':'Теория';
          return `<div class="sl-set"><b>${name}</b><div class="sl-numbers">${group.map((_,i)=>`<button aria-label="${name}, задание ${i+1}">${i+1}</button>`).join('')}</div></div>`;
        }).join('')}</div>
      <details class="lesson-notes"><summary>Весь конспект для тетради</summary>${notes.map((n,i)=>`<h3>${tabs[i]}</h3>${note(i)}`).join('')}</details>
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
      mode = index===0?0:1;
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
        get('[data-found]').innerHTML = `<button data-new>Новый путь</button><p>${paths.length} из ${count}</p>`+
          paths.map((p,i)=>`<p>${pathName(p)}<br>${sum(p,mode,directed)}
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
      let edge, text = 'Выбери клетку таблицы.';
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
        <h3>${q}</h3>${figure}
        ${isTheory?`<p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>
          ${data.map((opt,j)=>`<label class="sl-option"><input type="${many?'checkbox':'radio'}" name="answer" value="${j}">${opt}</label>`).join('')}`:
          `<p><label>Ответ <input inputmode="decimal" autocomplete="off"> ${key}</label></p>`}
        <p role="status"></p><button>Проверить</button>`;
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
