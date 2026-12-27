const graphLesson = (() => {
  const title = 'Ориентированный и взвешенный граф';
  const route = '/class/9/lessons/directed-weighted-graph';
  function card() {
    return `<a class="sl-card" href="#${route}">
      <svg class="sl-logo" viewBox="0 0 80 80" fill="none" stroke="#d3bfff" stroke-width="3">
        <path d="M12 58 38 14 67 58Z M50 46l17 12-17 5"/>
        <g fill="#283735" stroke="#97e3ce"><circle cx="12" cy="58" r="9"/><circle cx="38" cy="14" r="9"/><circle cx="67" cy="58" r="9"/></g>
      </svg><strong>${title}</strong>${icon('arrow')}</a>`;
  }

  function homeworkMatrix(names, rows) {
    return `<table aria-label="Весовая матрица, расстояния в километрах">
      <thead><tr><th>→</th>${[...names].map(name=>`<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((row,i)=>`<tr><th scope="row">${names[i]}</th>${row.map(km=>`<td>${km ?? '–'}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>`;
  }

  function homework() {
    return `<section hidden>
      <h2>Домашнее задание</h2>
      <p>Выполни задания в тетради. Для каждого пути запиши маршрут и вычисления. В одном маршруте не посещай одну и ту же вершину дважды.</p>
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
          <li>Построй ориентированный взвешенный граф по весовой матрице.</li>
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
        <summary>№ 3. Неизвестный вес (повышенная сложность)</summary>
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

  const back = '#/class/9/lessons/modeling';
  const names = 'ДБКМШ';
  const places = ['Дом','Библиотека','Кафе','Музей','Школа'];
  const coords = [[32,112],[154,35],[154,189],[308,189],[308,35]];
  const base = [[0,1,3],[0,2,7],[2,1,2],[1,4,8],[2,3,4],[3,4,1]];
  const weights = list => base.map(([a,b],i)=>[a,b,list[i]]);
  const minutes = weights([6,5,4,12,6,2]);
  const pathText = (path,n=names)=>path.map(i=>n[i]).join(' → ');
  const edge = (edges,a,b,one)=>edges.find(([x,y])=>x===a&&y===b||!one&&x===b&&y===a);
  function routes(edges,one,path=[0],km=0) {
    const a=path.at(-1);
    if(a===4) return [{path,km}];
    return coords.flatMap((_,b)=>{
      const road=edge(edges,a,b,one);
      return road&&!path.includes(b)?routes(edges,one,[...path,b],km+road[2]):[];
    });
  }
  const kinds=['Теория','Разбор примера','Практика','Самостоятельная работа'];
  const steps=[
    ['vertices',0,'Вершины и рёбра','Представь дорогу из дома в школу. Места обозначим кружками, прямые дороги между ними проведём линиями. В пути Д → Б → Ш три вершины и два ребра.','Граф – информационная модель системы, в которой объекты представлены вершинами, а связи между объектами – рёбрами.'],
    ['weight',0,'Вес ребра','На этой карте веса заданы только для рёбер. Например, от дома до библиотеки 3 км. Переключись на минуты. По той же дороге идти 6 минут.','Граф называется взвешенным, если его вершины или рёбра характеризуются некоторой дополнительной информацией – весами вершин или рёбер.'],
    ['sum',1,'Как найти длину пути','Идём через библиотеку. Проследи за выделенными дорогами от дома до школы. Числа у остальных рёбер в сумму не входят.','Путь – последовательность вершин, в которой каждые две соседние вершины соединены ребром. Длина пути равна числу его рёбер, а для графа с весами рёбер – сумме их весов.'],
    ['walk',2,'Через кафе и музей','Пройди от дома через кафе и музей до школы. Нажимай вершины по порядку, начиная с К. Запиши сумму в тетради и введи длину пути в километрах.'],
    ['compare',2,'Расстояние и время','Сравни две дороги в школу. Переключай карту между километрами и минутами. Заполни оба столбца.'],
    ['matrix',0,'Матрица смежности','Найди строку Д и столбец Б. На пересечении стоит 1. Значит, дом и библиотеку соединяет прямая дорога.','Матрица смежности – квадратная таблица, строки и столбцы которой соответствуют вершинам графа. Единица означает наличие ребра, нуль – его отсутствие.'],
    ['row',1,'Весовая матрица','Из К дороги ведут в Д, Б и М. Запишем длины в строку К по порядку столбцов. В К и Ш прямых дорог из К нет.','В весовой матрице вместо единиц записывают веса рёбер. В наших таблицах прочерк означает отсутствие ребра. Весовая матрица неориентированного графа симметрична относительно главной диагонали.'],
    ['fill',2,'Заполни матрицу','Впиши длины прямых дорог. Если прямой дороги нет, оставь клетку пустой. Проверь обе стороны диагонали.'],
    ['build',2,'Построй граф по таблице','Выбери две вершины, введи длину дороги и нажми «Добавить». Дороги двусторонние. Каждую пару достаточно соединить один раз.'],
    ['arcs',0,'Направление движения','У дуг тоже есть веса. Теперь движение одностороннее. Наконечник стрелки у Б разрешает ехать из К в Б. Обратной стрелки нет.','Граф, каждому ребру которого задано направление, называется ориентированным. Направленное ребро называют дугой. Путь проходит по направлению дуг.'],
    ['read',1,'Читаем по стрелкам','Проследи путь Д → К → Б → Ш. Из К можно попасть в Б, а из Б по стрелке можно двигаться только в Ш. Поэтому в строке К под Б стоит 2, а в строке Б под К стоит прочерк.','Строка матрицы соответствует началу дуги, столбец – её концу. Матрица ориентированного графа может быть несимметричной.'],
    ['travel',2,'Путь с двумя остановками','Построй маршрут от дома до школы через кафе и библиотеку. Соблюдай направления стрелок. Начальная вершина Д уже выбрана. Запиши маршрут в тетради.'],
    ['direct',2,'Только исходящие дуги','Заполни матрицу по стрелкам. Впиши веса дуг. Если дуги в этом направлении нет, оставь клетку пустой.'],
    ['short',0,'Кратчайший путь','Через библиотеку до школы два ребра и 11 км. Через библиотеку, кафе и музей четыре ребра, но всего 10 км. Чтобы доказать, что путь кратчайший, сравним его со всеми остальными.','Кратчайший путь между двумя вершинами – путь наименьшей длины из всех путей, соединяющих эти вершины.'],
    ['tree',1,'Как не пропустить путь','Начнём с Д. Первый переход ведёт либо в Б, либо в К. Для каждой ветви переберём все продолжения до Ш без повторения вершин. Выбирай строки, чтобы проследить пути на карте.'],
    ['minimum',2,'Найди кратчайший путь','На карте изменились расстояния. Запиши в тетради все пути из Д в Ш без повторения вершин, вычисли их длины и введи наименьшую.'],
    ['limit',1,'Обязательная остановка','Нужно пройти через К, минуя Б. Вычеркнем пути с Б. Оставшийся путь проходит через К. Если закрыта только дорога, исключаем пути с этим ребром.'],
    ['avoid',2,'Дорога закрыта','Из Д нужно попасть в Ш через К. Дорога К ↔ М закрыта. Запиши допустимые маршруты и введи длину кратчайшего.'],
    ['unknown',2,'Неизвестный вес','Если весь путь занимает 13 минут, а два участка занимают 5 и 2 минуты, третий займёт 13 − 5 − 2 = 6 минут. Теперь реши задачу на расстояние. Путь Д → К → Б → Ш равен 19 км. Найди вес К → Б.'],
    ['exam-table',3,'Задача 1. Таблица расстояний','Между пунктами проложены двусторонние дороги. В таблице приведены их длины в километрах. Прочерк означает отсутствие прямой дороги. Найди длину кратчайшего пути из А в Д.'],
    ['exam-stop',3,'Задача 2. Обязательный пункт','Дороги двусторонние. Найди длину кратчайшего пути из А в Д, проходящего через В. Посещать пункт Б нельзя. Длины дорог указаны в километрах.'],
    ['exam-one',3,'Задача 3. Односторонние дороги','Между пунктами разрешено движение только по стрелкам. Найди длину кратчайшего пути из А в Д. Длины дорог указаны в километрах.']
  ];
  const tasks=steps.filter(s=>s[1]>=2);
  const variants={
    build:[[0,1,4],[0,2,3],[1,2,5],[2,3,2],[3,4,7]],
    minimum:weights([6,3,2,9,7,3]),avoid:weights([5,4,3,6,2,1]),
    unknown:weights([3,6,'x',9,4,1]),
    'exam-table':[[0,1,5],[0,2,9],[1,2,1],[1,3,7],[2,3,2],[2,4,8],[3,4,3]],
    'exam-stop':weights([2,8,1,3,4,2]),
    'exam-one':[[0,1,7],[0,2,3],[1,2,1],[1,4,4],[2,3,5],[3,4,2]]
  };
  const btn=(action,text,attr='')=>`<button type="button" class="ui-button secondary" data-act="${action}" ${attr}>${text}</button>`;
  function map(edges,n,one,path=[],interactive=false,bare=false) {
    const lines=edges.map(([a,b,w])=>{
      const [x,y]=coords[a], [u,v]=coords[b];
      const used=path.some((p,i)=>i&&(path[i-1]===a&&p===b||!one&&path[i-1]===b&&p===a));
      const color=used?'#92ecd1':'#c6b7fb';
      return `<g stroke="${color}" fill="${color}">
        <line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke-width="${used?5:2.5}"/>
        ${one?`<path transform="translate(${u} ${v}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" d="M-26 0l-14 -7v14Z"/>`:''}
        ${bare?'':`<text x="${(x+u)/2}" y="${(y+v)/2}" stroke="#181d25" stroke-width="9" paint-order="stroke">${w}</text>`}
      </g>`;
    }).join('');
    const desc=edges.map(([a,b,w])=>n[a]+(one?' → ':' ↔ ')+n[b]+(bare?'':' '+w)).join(', ');
    return `<div class="gm"><svg viewBox="0 0 340 224" role="img" aria-label="${desc||'Вершины без дорог'}">${lines}
      ${interactive?'':coords.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="22" fill="#303947" stroke="${path.includes(i)?'#92ecd1':'#c6b7fb'}" stroke-width="2"/><text x="${x}" y="${y}" fill="white">${n[i]}</text>`).join('')}</svg>
      ${interactive?coords.map(([x,y],i)=>btn('node',n[i],`data-i="${i}" aria-label="${n[i]}, ${places[i]}" aria-pressed="${path.includes(i)}" style="left:${x/3.4}%;top:${y/2.24}%"`)).join(''):''}</div>`;
  }
  const input=(key,label)=>`<input class="ui-field" aria-label="${label}" name="${key}" inputmode="numeric" maxlength="4" autocomplete="off">`;
  function matrix(edges,n,one,edit=false,only=-1,binary=false){
    const L=[...n];
    return `<table aria-label="${binary?'Матрица смежности':'Расстояния в километрах'}"><thead><tr><th>→</th>${L.map(l=>`<th scope="col">${l}</th>`).join('')}</tr></thead><tbody>${L.map((l,i)=>only>=0&&i!==only?'':`<tr><th scope="row">${l}</th>${L.map((m,j)=>`<td>${binary?Number(!!edge(edges,i,j,one)):edit&&i!==j?input('c'+i+j,l+' → '+m):edge(edges,i,j,one)?.[2]??'–'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function page(){
    return `<div class="gl grade-9" data-lesson><h1><a class="ui-button secondary icon-only graph-exit" href="${back}" title="К урокам темы" aria-label="Выйти из урока к урокам темы"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg></a>${title}</h1>
      <div class="glrow"><div id="gstage"></div>${btn('menu','Содержание')}</div>
      <nav aria-label="Этапы урока"></nav>
      <form class="ui-card" novalidate><div id="gbody"></div><p role="status"></p>
        <div class="glrow">${btn('prev','← Назад')}<button class="ui-button" id="gnext">Далее →</button></div>
      </form><dialog aria-label="Содержание урока" class="ui-card"></dialog></div>`;
  }
  function mount(main){
    const root=main.querySelector('.gl'), $=s=>root.querySelector(s);
    const dialog=$('dialog'), hub=window.sborkaStudy;
    const slot='draft:graph-course-v1';
    let data={},store;
    try{
      store=hub?.active?hub.storage:sessionStorage;
      data=JSON.parse(store.getItem(slot)||'{}')||{};
    }catch{}
    let pos=data.current==='results'?steps.length:Math.max(0,steps.findIndex(s=>s[0]===data.current));
    let id,type,d,edges,n,one,selected=0,time=false;
    function save(){
      data.current=id;
      try{store.setItem(slot,JSON.stringify(data))}catch{}
    }
    const status=key=>data[key]?.done?'Пройдено':data[key]?'Начато':'Не начато';
    const completed=()=>tasks.filter(([k])=>data[k]?.done).length;
    function header(){
      $('#gstage').innerHTML=pos===steps.length?'Итоги':`<b class="gk${type}">${kinds[type]}</b> ${pos+1} из ${steps.length}${type===3?' / ОГЭ № 4':''}`;
      $('nav').innerHTML=steps.map(([k,kind,t],i)=>`<button type="button" data-act="go" data-i="${i}" aria-label="${i+1}. ${kinds[kind]}. ${t}. ${status(k)}" title="${i+1}. ${kinds[kind]}. ${t}. ${status(k)}" class="gk${kind} ${data[k]?.done?'passed':data[k]?'started':''}" ${i===pos?'aria-current="step"':''}></button>`).join('');
      lessonUI.steps($('nav'));
      $('#gnext').textContent=pos===steps.length?'К урокам темы':type>=2&&!d.done?'Проверить':pos===steps.length-1?'Итоги':'Далее →';
      $('[data-act=prev]').disabled=!pos;
    }
    function feedback(msg='',error=false){
      $('[role=status]').textContent=msg;
      $('[role=status]').className=error?'ui-error':'';
    }
    const noteTitle=key=>['vertices','weight'].includes(key)?'В тетрадь':'В тетрадь (дополнение)';
    function menu(view='menu'){
      const list=steps.map(([key,k,t],i)=>btn('go',`<span>${i+1}. ${t}<small class="gk${k}">${kinds[k]}</small></span><small>${key===id?'Сейчас / ':''}${status(key)}</small>`,`data-i="${i}" ${key===id?'aria-current="step"':''}`)).join('');
      dialog.innerHTML=`<div class="glrow"><strong>${view==='menu'?'Содержание урока':view==='notes'?'Конспект':'Задания в тетради'}</strong>${view==='menu'?'':btn('menu','Содержание')}${btn('close','Закрыть')}</div>`+
        (view==='menu'?list+btn('go','Итоги',`data-i="${steps.length}"`)+btn('notes','Весь конспект для тетради')+btn('home','Домашнее задание')+`<a href="${back}">К урокам темы</a>`:
        view==='home'?homework():steps.filter(s=>s[4]).map(s=>`${s[0]==='sum'?'<h2>Дополнение к параграфу</h2>':''}<h3>${s[2]}</h3><p>${s[4]}</p>`).join(''));
      if(view==='menu')return lessonUI.contents(dialog);
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
      dialog.querySelector('button').focus();
    }
    function work(){
      let left='',right='';
      const graph=(path=[],e=edges)=>map(e,n,one,path,false,id==='vertices'||id==='matrix');
      const all=routes(base,false);
      const switcher=btn('km','Км',`aria-pressed="${!time}"`)+btn('min','Мин',`aria-pressed="${time}"`);
      const number=`<label>Ответ ${input('answer','Ответ в километрах')} км</label>`;
      switch(id){
        case 'vertices': right=graph([0,1,4])+'<p>Д – дом, Б – библиотека, К – кафе, М – музей, Ш – школа.</p>';break;
        case 'weight':right=switcher+graph([0,1],time?minutes:base);break;
        case 'sum':right=graph([0,1,4])+'<strong>Д → Б → Ш<br>3 + 8 = 11 км</strong>';break;
        case 'walk':case 'travel':
          right=map(edges,n,one,d.path,true)+`<p>${pathText(d.path)}</p>`+btn('undo','Отменить шаг',d.path.length===1?'disabled':'')+(id==='walk'?number:'');break;
        case 'compare':
          left=switcher+graph([],time?minutes:base);
          right='<table><tr><th>Путь</th><th>Км</th><th>Мин</th></tr>'+['Д → Б → Ш','Д → К → М → Ш'].map((l,i)=>`<tr><th>${l}</th><td>${input('km'+i,l+' км')}</td><td>${input('min'+i,l+' мин')}</td></tr>`).join('')+'</table>';break;
        case 'matrix':case 'row':case 'fill':case 'direct':case 'read':
          left=graph(id==='read'?[0,2,1,4]:id==='matrix'?[0,1]:[]);
          right=matrix(edges,n,one,type===2,id==='row'?2:-1,id==='matrix');break;
        case 'build':
          left=matrix(edges,n,false);
          right=map(d.links,n,false,d.path,true)+`<p>${pathText(d.path)||'Выбери начало дороги'}</p><label>Длина ${input('distance','Длина дороги')} км</label>`+btn('add','Добавить')+btn('undo','Отменить шаг',d.links.length||d.path.length?'':'disabled');break;
        case 'arcs':right=graph([2,1]);break;
        case 'short':right=graph([0,1,2,3,4])+'<strong>3 + 2 + 4 + 1 = 10 км</strong>';break;
        case 'tree':case 'limit':
          left=graph(all[selected].path);
          right=all.map(({path,km},i)=>btn('show',pathText(path)+' = '+km+' км',`data-i="${i}" aria-pressed="${i===selected}" ${id==='limit'&&path.includes(1)?'disabled':''}`)).join('')+`<strong>${id==='tree'?'Минимум 10 км':'Через К без Б получаем 12 км'}</strong>`;break;
        case 'exam-table':right=matrix(edges,n,false)+number;break;
        default:right=graph()+number;
      }
      return [left,right];
    }
    function render(focus=false){
      const step=steps[pos];
      if(!step){
        root.dataset.step='results';
        id='results'; type=0;
        $('#gbody').innerHTML=`<h2 tabindex="-1">Итоги урока</h2><p>Решено заданий: ${completed()} из ${tasks.length}. Самостоятельно: ${steps.slice(-3).filter(([k])=>data[k]?.done).length} из 3.</p>`+
          steps.map(([k,t,label],i)=>t>=2&&!data[k]?.done?btn('go',label,`data-i="${i}"`):'').join('')+
          '<p>'+btn('notes','Конспект')+btn('home','Домашнее задание')+'</p>';
      }else{
        [id,type]=step;
        d=data[id]??={answers:{},path:id==='build'?[]:[0],links:[]};
        edges=variants[id]||base;
        one=['arcs','read','travel','direct','exam-one'].includes(id);
        n=type===3?'АБВГД':names;
        const [left,right]=work();
        const note=step[4]?`<aside><b>${noteTitle(id)}</b><br>${step[4]}</aside>`:'';
        root.dataset.step=id;
        $('#gbody').innerHTML=`<div><h2 tabindex="-1">${step[2]}</h2><p>${step[3]}</p>${left?"":note}${left}</div><div class="gwork">${right}${left?note:""}</div>`;
        root.querySelectorAll('input').forEach(el=>el.value=d.answers[el.name]||'');
      }
      feedback(step&&d.done&&type>=2?(id==='compare'?'Верно! Через библиотеку короче, а через кафе и музей быстрее.':'Верно!'):'');
      header();save();
      if(focus){
        $('h2').focus({preventScroll:true});
        if(root.closest('dialog.lesson-view'))root.closest('dialog.lesson-view').scrollTop=0;
        else if(innerWidth>760)window.scrollTo({top:0,behavior:'instant'});
        else root.scrollIntoView({block:'start',behavior:'instant'});
      }
    }
    function go(i){
      if(dialog.open)dialog.close();
      pos=i;time=false;selected=steps[i]?.[0]==='limit'?3:0;
      render(true);
    }
    function edit(){
      if(d.done){d.done=false;header()}
      feedback();
      root.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'));
      save();
    }
    root.oninput=e=>{
      d.answers[e.target.name]=e.target.value;
      edit();
    };
    root.onclick=e=>{
      const b=e.target.closest('[data-act]');
      if(!b)return;
      const a=b.dataset.act,i=Number(b.dataset.i);
      if(a==='go')return go(i);
      if(a==='prev')return go(pos-1);
      if(a==='close')return dialog.close();
      if(['menu','notes','home'].includes(a))return menu(a);
      if(a==='show')selected=i;
      if(a==='km'||a==='min')time=a==='min';
      if(a==='node'){
        const last=d.path.at(-1);
        if(d.path.includes(i))return feedback('Эта вершина уже выбрана.',true);
        if(id==='build'){
          if(d.path.length===2)return feedback('Добавь дорогу или отмени последний шаг.',true);
        }else{
          if(last===4)return feedback('Ты уже в школе. Чтобы изменить путь, отмени шаг.',true);
          if(!edge(edges,last,i,one))return feedback(edge(edges,i,last,one)?'Стрелка направлена в обратную сторону.':'Прямой дороги нет.',true);
        }
        d.path.push(i);edit();
      }
      if(a==='undo'){
        if(id==='build'&&!d.path.length)d.links.pop();
        else d.path.pop();
        edit();
      }
      if(a==='add'){
        const [x,y]=d.path;
        if(y==null)return feedback('Сначала выбери две вершины.',true);
        if(edge(d.links,x,y,false))return feedback('Эта дорога уже есть. Отмени шаг и выбери другую вершину.',true);
        if(!/^[1-9]\d{0,3}$/.test(d.answers.distance||''))return feedback('Введи длину целым положительным числом.',true);
        d.links.push([x,y,+d.answers.distance]); d.path=[]; d.answers.distance='';edit();
      }
      render();
      const target=$('[data-act="'+a+'"]'+(b.dataset.i?'[data-i="'+i+'"]':''));
      (target?.disabled?$('#gnext'):target)?.focus({preventScroll:true});
    };
    function check(){
      const val=d.answers;
      const wrong=(k,msg)=>{
        const field=$('[name="'+k+'"]');
        field?.setAttribute('aria-invalid','true');field?.focus();
        return msg;
      };
      if(id==='build'){
        if(d.path.length)return 'Заверши добавление дороги или отмени выбор.';
        for(const [a,b,w] of d.links)if(edge(edges,a,b,false)?.[2]!==w)return 'Сверь дорогу '+n[a]+' ↔ '+n[b]+' с таблицей.';
        return d.links.length===edges.length?'':'Добавь недостающие дороги.';
      }
      if(id==='fill'||id==='direct'){
        for(const el of root.querySelectorAll('input')){
          const [,a,b]=el.name;
          if(el.value.trim()!==String(edge(edges,+a,+b,one)?.[2]??''))return wrong(el.name,'Проверь строку '+n[a]+' и столбец '+n[b]+(one?'. Учитывай направление стрелки.':'. Нужна прямая дорога.'));
        }
        return '';
      }
      if(id==='compare'){
        for(const [key,value] of Object.entries({km0:11,min0:18,km1:12,min1:13}))
          if(val[key]!==String(value))return wrong(key,'Проверь выделенное поле и единицы измерения.');
        return '';
      }
      if(id==='travel')return d.path.join('')==='0214'?'':'Проверь обе остановки и конечную вершину.';
      if(id==='walk'&&d.path.join('')!=='0234')return 'Сначала пройди через К и М до Ш.';
      if(!/^\d+$/.test(val.answer||''))return wrong('answer','Введи целое число в километрах.');
      const paths=routes(id==='unknown'?base:edges,one).filter(({path})=>{
        if(id==='avoid')return path.includes(2)&&!path.some((v,i)=>i&&[2,3].includes(v)&&[2,3].includes(path[i-1]));
        if(id==='exam-stop')return path.includes(2)&&!path.includes(1);
        return true;
      });
      const expected=id==='walk'?12:id==='unknown'?4:Math.min(...paths.map(p=>p.km));
      return Number(val.answer)===expected?'':wrong('answer',type===3?'Ответ пока неверный. Попробуй ещё раз.':id==='unknown'?'Вычти длины двух известных дорог.':id==='walk'?'Сложи веса трёх выделенных рёбер.':'Проверь допустимые пути и сравни их длины.');
    }
    $('form').onsubmit=e=>{
      e.preventDefault();
      if(!steps[pos]){location.hash=back;return}
      if(type<2||d.done){d.done=true;save();return go(pos+1)}
      if(id==='build'&&document.activeElement?.name==='distance')return $('[data-act=add]').click();
      const error=check();
      hub?.record('quiz',route+':'+id,JSON.stringify([d.answers,d.path,d.links]),!error);
      if(error)return feedback(error,true);
      d.done=true;render();$('#gnext').focus();
    };
    if(steps[pos]?.[0]==='limit')selected=3;
    render();
  }
  return {title,route,card,page,mount};
})();
