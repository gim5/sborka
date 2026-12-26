const ogeSixCourse = (() => {
  const {one,two,logo,back} = ogeSix;
  const base = '/class/9/lessons/oge6';
  const bank = '#/oge/sections/6';
  const button = (cmd,label,cls='') => `<button type="button" class="${cls}" data-cmd="${cmd}">${label}</button>`;
  const scenes = {
    launch: [0,'Ретрокомпьютер считывает карточку и печатает результат'],
    and: [1,'Для И нужны два замкнутых выключателя'],
    or: [2,'Для ИЛИ достаточно одного замкнутого выключателя'],
    not: [3,'Инвертор меняет сигнал на противоположный'],
    fruit: [4,'Корзины для раздачи яблок поровну'],
    limit: [5,'Передвижная граница разделяет предметы на две группы'],
    yes: [6,'Сортировщик отделяет пары с готовым ДА'],
    no: [7,'Сортировщик отделяет пары с готовым НЕТ']
  };
  function scene(key) {
    if (!key) return '';
    const [n,alt] = scenes[key];
    const x = n%2 ? 537 : 55;
    const y = [74,435,792,1151][Math.floor(n/2)];
    // Brass contact posts join the levers to the terminals in the lit circuits.
    const posts = key === 'and' ? [[144,171],[292,171]] : key === 'or' ? [[258,177]] : [];
    const contacts = posts.map(([cx,cy]) => `<rect x="${cx-8}" y="${cy}" width="16" height="23" rx="4" fill="url(#six-brass)"/>`).join('');
    return `<svg class="six-scene" role="img" aria-label="${alt}" viewBox="0 0 432 307">
      <image href="class-art/oge6-lab.webp" x="-${x}" y="-${y}" width="1024" height="1536"/>
      ${contacts ? `<defs><linearGradient id="six-brass"><stop stop-color="#80502d"/><stop offset=".35" stop-color="#ffce88"/><stop offset="1" stop-color="#774124"/></linearGradient></defs>${contacts}` : ''}
    </svg>`;
  }
  const artStyle = `<style>
    .sixlab svg.six-scene{display:block;width:min(100%,36vh,360px);height:auto;overflow:hidden;
      margin:0 auto .8em;border-radius:16px;box-shadow:0 4px 14px #0003}
    .sixlab.math6 svg.six-scene{width:min(100%,29vh,300px)}
    @media(max-width:850px){.sixlab svg.six-scene{width:min(100%,280px)}}
    .sixlab .sixpaper table{width:100%;border-collapse:collapse;font:600 clamp(17px,2vw,30px)/1.35 monospace;font-variant-numeric:tabular-nums}
    .sixlab .sixpaper :is(th,td){padding:.26em .15em;text-align:center;white-space:nowrap;border-bottom:1px solid #394451}
    .sixlab .sixpaper th{color:#afbaca;font-weight:400}
    .sixlab .sixpaper td:first-of-type{color:#8fddff}
    .sixlab .sixpaper td:last-child{color:#ffda91}
    .sixlab .sixpaper tr:nth-child(6){border-top:2px solid #8595ab;background:#ffffff06}
    .sixlab .sixpaper tr:last-child{background:#ffffff06}
    @media(max-width:850px){
      .sixlab .sixpaper>div{display:contents}
      .sixlab .sixpaper aside{order:1}
      .sixlab .sixpaper table{font-size:clamp(14px,4.4vw,21px)}
    }
  </style>`;
  function program(q) {
    const vars = q.condition.includes('A')?'s, t, A':'s, t';
    return `<pre>алг
нач
  цел ${vars}
  ввод ${vars}
  если <b>${safe(q.condition)}</b>
    то вывод "${q.labels[0]}"
    иначе вывод "${q.labels[1]}"
  все
кон</pre>`;
  }
    const models={
      warm:['Одна пара – один запуск','Для пары (7; 3) подставь первое число вместо s, второе вместо t.','s > 6 и t < 5','7 > 6 и 3 < 5','Оба сравнения верны. При И важны оба условия.','Замени 3 на 5. Сколько сравнений останутся верными?',1,'Сравни 5 с 5. Знак < строгий.'],
      0:['Модуль – расстояние до нуля','Перемести точку от −4 к 4. Сравни расстояния до нуля.','abs(x) < 5','x = s − 2 · t','Голубой отрезок показывает расстояние, зелёный – где условие верно.','Для (1; 3) найди модуль разности s − 2 · t.',5,'Вычисли 1 − 6. Расстояние до нуля не бывает отрицательным.'],
      3:['Частное и остаток','Раздай целые яблоки поровну трём детям.','','','Сравни остатки для 8 и 9 яблок.','11 яблок делят на четверых. Сколько останется?',3,'Выдай каждому по два яблока. Сколько из 11 осталось?'],
      9:['Достаточно одного совпадения','В условии с ИЛИ проверь первую часть. Если она верна, пару уже можно засчитать.','t + 2 = s или div(t, s) = 2','(3; 1) → 1 + 2 = 3','Первое сравнение верно. Даже если верны оба, это один запуск.','Для (4; 9) первое сравнение ложно. Чему равно div(t, s)?',2,'Дели второе число на первое. Сколько четвёрок в девяти?'],
      11:['Одна граница для всех запусков','Какую границу выбрать, чтобы программа вывела ДА ровно два раза? Одно целое A действует для всех пар.','s > A','', 'В условии нет t. Берём первые числа и ставим их по порядку. Сдвигай границу. Справа остаются ДА.','Найди наименьшее A, при котором останутся ровно два ДА.',5,'Чтобы исключить 5, достаточно поставить границу на само число 5.'],
      13:['ИЛИ – какие пары уже дают ДА?','Если s > 6, значение t уже ничего не изменит. Убери такие пары.','s > 6 или t > A','', 'У оставшихся пар для НЕТ нужно t ≤ A. Двигай границу и считай числа слева, включая границу.','Найди наибольшее целое A для двух НЕТ.',7,'Восьмёрка должна остаться справа.'],
      15:['И – какие пары уже дают НЕТ?','Если t ≥ 4, второе сравнение ложно при любом A. Убери эти пары.','s > A и t < 4','', 'Два НЕТ уже есть. Чтобы получить три НЕТ, среди оставшихся нужен ещё один запуск с s ≤ A.','Сколько целых A дают три НЕТ, если 0 ≤ A ≤ 10?',5,'Первое подходящее A равно 1. При A = 6 сразу два числа не больше A. Считай оба конца подходящего отрезка.']
    };
    const axes={0:[-7,7,-4,[]],11:[0,12,4,[2,5,8,11]],13:[0,10,4,[2,5,8]],15:[0,10,4,[1,6,8]]};
    const filters={13:['7; 1','1; 2','2; 5','3; 8'],15:['2; 5','9; 4','1; 2','6; 1','8; 3']};
    const nestedPairs=[[2,6],[9,2],[5,4],[1,2],[8,7],[0,0],[4,2],[7,1],[3,5]];
    function exercise(title,condition,pairs,test,target,labels=['ДА','НЕТ'],hint=''){
      const matches=pairs.map(([s,t])=>labels[test(s,t)?0:1]===target);
      return {title,condition,pairs,labels,matches,answer:matches.filter(Boolean).length,
        question:`Сколько раз программа выведет «${target}»?`,hint};
    }
    const additions={nested:exercise('Упрости условие перед подсчётом','не ((s < 2 и s > 7) или t = 2)',nestedPairs,
      (s,t)=>!((s<2&&s>7)||t===2),'ДА',['ДА','НЕТ'],'Может ли одно число быть одновременно меньше 2 и больше 7?')};
    // The existing follow-up questions now live in a separate optional route within the lesson.
    const variations={
      1: ['s >= t',(s,t)=>s>=t,'НЕТ'],
      3: ['s > t',(s,t)=>s>t,'ДА'],
      5: ['s >= 5 и t <= 4',(s,t)=>s>=5&&t<=4,'ДА'],
      7: ['s > 5 и t < 4',(s,t)=>s>5&&t<4,'НЕТ'],
      9: ['не (s > 6 или t < 5)', (s,t)=>!(s>6||t<5),'ДА']
    };
    const extra=Object.keys(variations).map(k=>{
      const id='extra-'+k,q=one[k],[condition,test,target]=variations[k];
      additions[id]=exercise('Доп: '+q.title,condition,q.pairs,test,target,q.labels,'Проверь знак сравнения и обе ветви программы.');
      return id;
    });
  const name='ОГЭ № 6. Анализ программы';
  const example=(title,rule,steps,conclusion)=>({title,rule,steps,conclusion});
  const sample=[[7,2],[4,1],[9,4],[6,3],[2,5],[8,2]];
  const param=(title,condition,question,answer,hint,reason)=>({
    title,condition,question,answer,hint,reason,pairs:sample,labels:['ДА','НЕТ']
  });
  Object.assign(additions,{
    notebook:{title:'Частное и остаток в тетради',rule:'Вычисли оба выражения в каждой строке. Запиши результаты в тетрадь.'},
    code:example('Как программа выбирает ответ','цел объявляет целые переменные. ввод записывает в них числа пары. Если условие истинно, выполняется ветвь «то», иначе – «иначе». Слово «все» завершает ветвление.',
      ['алг','нач','  цел s, t','  ввод s, t','  если s > t','    то вывод "ДА"','    иначе вывод "НЕТ"','  все','кон'],'Какой ответ дадут пары (8; 3) и (5; 5)? Объясни выбор ветви.'),
    rules:example('Когда условие ложно?','И требует двух истинных частей. Для ИЛИ достаточно одной. НЕ меняет истину на ложь и наоборот.',
      ['x > 5 и x < 3 → невозможно','x > 5 или x < 3 → например, 6','x < 5 или x ≥ 5 → всегда','x < 5 и x ≥ 5 → никогда'],'Какие значения x подходят для не (x < 5 и x ≥ 5)?'),
    both:exercise('Два способа получить ДА','(s > 6 и t < 5) или s + t = 10',sample,(s,t)=>s>6&&t<5||s+t===10,'ДА',undefined,'Сначала проверь скобки. Если верны обе части ИЛИ, засчитай пару один раз.'),
    calc1:exercise('Модуль','abs(s - 2 * t) <= 3',sample,(s,t)=>Math.abs(s-2*t)<=3,'ДА'),
    calc2:exercise('Частное и остаток','mod(s, t) < div(s, t)',sample,(s,t)=>s%t<Math.floor(s/t),'НЕТ'),
    calcMore:exercise('Проверь порядок деления','div(s, 3) = t или mod(s, 3) = 0',sample,(s,t)=>Math.floor(s/3)===t||s%3===0,'ДА',undefined,'Проверь частное, затем делимость на 3.'),
    bounds:example('Один промежуток – три вопроса','Для двух ДА в ряду 2, 5, 8, 11 условие s > A должно исключить 5 и сохранить 8.',
      ['5 ≤ A < 8','Целые A – 5, 6, 7','Минимум – 5','Максимум – 7','Количество – 7 − 5 + 1 = 3'],'Запиши обе границы в тетрадь. При подсчёте целых чисел включи оба допустимых конца.'),
    repeats:example('Равные числа меняют ответ вместе','В ряду 1, 6, 6, 9 две шестёрки означают два разных запуска. Сохрани обе.',
      ['s > A','A = 5 → три ДА','A = 6 → одно ДА','Два ДА получить нельзя'],'Если вопрос о количестве подходящих A, ответ может быть нулём.'),
    shift:param('Прибавь 2 до сортировки','s > 6 или t + 2 > A','Сколько целых A дают ровно два НЕТ?',2,'Оставь пары с s ≤ 6 и прибавь 2 к каждому t.','Получаем 3, 5, 7. Для двух НЕТ нужно 5 ≤ A < 7.'),
    par1:param('Наибольшее A','s > A или t > 3','Найди наибольшее целое A для двух НЕТ.',6,null,'Среди пар с t ≤ 3 получаем 4, 6, 7, 8. Нужно 6 ≤ A < 7.'),
    parMore:param('Подсчёт границ','s > A и t < 4','Сколько целых A дают ровно три ДА?',2,'Сохрани s при t < 4.','Ряд 4, 6, 7, 8 даёт три ДА при A = 4 или A = 5.')
  });
  const units=[
    {title:'Ветвление и логика',route:base,steps:['code',0,1,2,3,4,5,6,7,8,9,'rules',10,'nested'],exam:[11,12,13],extra,bank:[1,2,3,11]},
    {title:'Вычисления',route:base+'-math',steps:['warm',0,1,2,3,4,'notebook',5,6,7,8,9,10,'both'],exam:['calc1','calc2',20],extra:['calcMore'],bank:[4,5,6,7,8,9,10]},
    {title:'Параметр A',route:base+'-parameter',steps:[11,'bounds',12,13,14,15,'repeats',16,17,18,19,'shift'],exam:['par1',21,22],extra:['parMore'],bank:[12,13,14,15,16,17,18,19,20,21,22]}
  ];
  const bankIds='6-2027-2 6-2027-1 6-task-1 6-2027-5 6-task-3 6-2027-3 6-2027-4 6-task-7 6-task-5 6-2027-6 6-task-9 6-2026-3 6-2026-1 6-2026-2 6-task-8 6-task-4 6-2027-7 6-task-6 6-task-2 6-2027-8 6-task-10 6-2027-9'.split(' ');
  const bankLinks=u=>`<details class="sixbank"><summary>Задачи ОГЭ (${u.bank.length})</summary>${u.bank.map(i=>`<a href="#/oge/tasks/${bankIds[i-1]}">№ ${i}</a>`).join('')}</details>`;
  const url=(u,id)=>'#'+u.route+'/'+id;
  function home(){
    return crumb([['9 класс','#/class/9'],[name]])+`<div class="sixhome"><h1>${name}</h1>
      ${units.map((u,i)=>`<article><a class="sixmain" href="#${u.route}"><span>${i+1}</span><strong>${u.title}</strong>${icon('arrow')}</a>
      <div><a href="${url(u,u.steps[0])}">С начала</a><a href="${url(u,u.exam[0])}">Самостоятельная</a>${bankLinks(u)}</div></article>`).join('')}
      <a class="action" href="${bank}">Все задания № 6</a></div>`;
  }
  function mount(main,index,start){
    const u=units[index],logic=index===0,hub=window.sborkaStudy;
    const root=main.querySelector('.sixlab'),area=root.querySelector('section'),menu=root.querySelector('dialog'),rail=root.querySelector('.sixbar');
    const storage=hub?.active?hub.storage:sessionStorage,key='six:blocks:v1:'+(logic?0:1);
    let d={};
    try{d=JSON.parse(storage.getItem(key))||{}}catch{}
    d.answers??={};d.read??={};d.positions??={};
    // Keep the original answer IDs and report keys across the split.
    const pages=[...u.steps,...u.exam,'end'],all=[...pages,...u.extra];
    const slot=k=>k==='end'?'end'+index:!logic&&k===3?'apples':k;
    const qFor=k=>typeof k==='number'?(logic?one:two)[k]:additions[k];
    const model=k=>logic?null:models[k];
    const state=k=>d.answers[slot(k)];
    const reading=k=>!model(k)&&!!qFor(k)?.rule;
    const ok=k=>reading(k)?!!(d.read[k]||state(k)?.ok):!!state(k)?.ok;
    const old=d.page??d.i;
    let id=start??d.positions[index]??(logic&&old===14?'end':old);
    if(!all.includes(id))id=pages[0];
    const save=()=>{
      d.positions[index]=id;
      try{storage.setItem(key,JSON.stringify(d))}catch{}
    };
    const num=x=>String(x).replace('-','−');
    const title=k=>k==='end'?'Итоги':u.exam.includes(k)?'Задача '+(u.exam.indexOf(k)+1):model(k)?.[0]||qFor(k).title;
    const kind=k=>k==='notebook'?'practice':k==='end'?'result':u.exam.includes(k)?'final':reading(k)||model(k)?'example':'practice';
    const types={example:['Разбор','#bea6ff'],practice:['Практика','#93ccff'],final:['Самостоятельная работа','#ffda83'],result:['Итоги','#97e3ce']};
    const progress=k=>ok(k)?(reading(k)?'Изучено':'Решено'):state(k)?.seen?'Начато':'';
    const entry=k=>`<button data-cmd="${k}" ${id===k?'aria-current="step"':''}><span class="index">${ok(k)?'✓':(u.extra.includes(k)?u.extra:pages).indexOf(k)+1}</span><span>${safe(title(k))}<small>${types[kind(k)][0]} ${progress(k)}</small></span></button>`;
    root.querySelector('h1').innerHTML=`<a href="${back}" aria-label="Все занятия № 6">${logo}</a><b>${index+1}. ${u.title}</b><button data-cmd="open" aria-label="Содержание урока"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/></svg><span>Содержание</span></button>`;
    root.querySelector('.sixlinks').innerHTML=`<a href="${back}">ОГЭ № 6</a>${units.map((a,i)=>`<a href="#${a.route}" aria-label="${a.title}" ${i===index?'aria-current="page"':''}>${i+1}</a>`).join('')}<a href="${bank}">Банк</a>`;
    function nav(list){
      const inExtra=u.extra.includes(id);
      rail.innerHTML=list.map((k,j)=>`<button data-cmd="${k}" class="${ok(k)?'solved':state(k)?.seen?'started':''}" style="--tone:${types[kind(k)][1]}" ${id===k?'aria-current="step"':''} aria-label="${j+1}. ${safe(title(k))} ${progress(k)}" title="${safe(title(k))}">${j+1}</button>`).join('');
      lessonUI.steps(rail);
      menu.querySelector('nav').innerHTML=pages.map(entry).join('')+`<details ${inExtra?'open':''}><summary>Дополнительные задания</summary>${u.extra.map(entry).join('')}</details>${bankLinks(u)}`;
      history.replaceState(history.state,'',url(u,id));
      save();
    }
    const apple=`<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 13Q18 6 14 3" fill="none" stroke="#ffce8b" stroke-width="3"/><path d="M18 9Q19 1 30 2Q28 10 18 9" fill="#86e4a6"/><path d="M18 12C3 3 -2 23 10 33Q13 35 18 33Q24 35 27 32C38 17 30 5 18 12" fill="#ff766a"/><path d="M9 21Q8 16 13 15" fill="none" stroke="#ffd8b3" stroke-width="3" stroke-linecap="round"/></svg>`;
    function apples(v){
      const q=Math.floor(v/3),r=v%3;
      return `<div class="children">${['Аня','Боря','Вера'].map(name=>`<div><b>${name}</b><div class="fruit" aria-label="Яблок у ребёнка – ${q}">${apple.repeat(q)||'0'}</div></div>`).join('')}</div>
        <div class="rest">Осталось <b>${r}</b>${apple.repeat(r)}</div>
        <div class="identity">${v} : 3 = <b>${q}</b> (ост. <em>${r}</em>)</div>`;
    }
    function division(v){
      return `<div><b>div(${v}, 3) = ${Math.floor(v/3)}</b>Сколько получил каждый</div><div><em>mod(${v}, 3) = ${v%3}</em>Сколько осталось</div>`;
    }
    function graph(v){
      if(id===3)return apples(v);
      const [lo,hi,,values]=axes[id],abs=id===0;
      const pos=x=>100*(x-lo)/(hi-lo)+'%';
      const count=values.filter(x=>x>v).length;
      const result=abs?'|'+num(v)+'| = '+Math.abs(v)+'　'+(Math.abs(v)<5?'ДА':'НЕТ'):
        'ДА – '+(count+(id===13?1:0))+'　 НЕТ – '+(values.length-count+(id===15?2:0));
      let ticks='';
      for(let x=lo;x<=hi;x++){
        const point=values.includes(x);
        ticks+='<span style="left:'+pos(x)+'" class="'+(point&&x>v?'yes':'')+'">'+
          (point?'<b>'+(x>v?'ДА':'НЕТ')+'</b>':'')+num(x)+'</span>';
      }
      return '<div class="axis">'+(abs?'<i style="left:'+pos(-5)+';right:'+pos(-5)+'"></i><u style="left:'+pos(Math.min(v,0))+';width:'+pos(lo+Math.abs(v))+'"></u>':'')+
        ticks+'<mark style="left:'+pos(v)+'"></mark></div><strong>'+result+'</strong>';
    }
    const tableRows=[['(9; 2)','9 > 2','ДА'],['(4; 4)','4 > 4','НЕТ'],['(−1; 0)','−1 > 0','НЕТ'],['(0; −3)','0 > −3','ДА']];
    function worked(q){
      if(logic&&id===0){
        return `<div class="desk"><div class="desk-title">Таблица запусков</div><div class="desk-body"><div class="formula">если s &gt; t → ДА, иначе → НЕТ</div>
          <table><thead><tr><th>Пара (s; t)</th><th>Подстановка</th><th>Вывод</th></tr></thead><tbody>${tableRows.map(([pair,sub,out])=>`<tr><td>${pair}</td><td>${safe(sub)}</td><td class="${out==='ДА'?'yes':'no'}">${out}</td></tr>`).join('')}</tbody></table><p class="sample-result">НЕТ: 2 запуска. ДА: 2 запуска.</p></div></div>`;
      }
      return `<div class="desk"><div class="desk-title">Разбираем по шагам</div><div class="desk-body"><pre class="worked">${q.steps.map((line,j)=>j===q.steps.length-1?'<b>'+safe(line)+'</b>':safe(line)).join('\n')}</pre></div></div>`;
    }
    const practice=u.steps.filter(k=>!reading(k)&&!model(k));
    const total=ids=>ids.filter(ok).length+' из '+ids.length;
    const valid=s=>/^-?\d+$/.test((s?.value??'').toString().trim().replace('−','-'));
    const number=s=>Number(String(s.value).replace('−','-'));
    const report=(k,s)=>hub?.record('six',(logic?'block1:':'block2:')+k,s.value,s.ok);
    function summary(){
      const pending=[...practice,...u.exam].filter(k=>!ok(k));
      const repeat=practice.filter(k=>state(k)?.tries>1);
      const groups=[['Практика',practice],['Самостоятельная',u.exam],['Доп',u.extra]];
      return `<div class="sixscores">${groups.map(([label,ids])=>`<div><strong>${total(ids)}</strong>${label}</div>`).join('')}</div>
        ${d.first?.[index]?`<p>Первая сдача – ${d.first[index].score} из 3</p>`:''}
        ${[['Осталось решить',pending],['Повтори после ошибок',repeat],['Доп',u.extra]].map(([label,ids])=>ids.length?`<details ${label==='Доп'||ids.length>4?'':'open'}><summary>${label} (${ids.length})</summary><div class="review">${ids.map(entry).join('')}</div></details>`:'').join('')}
        ${bankLinks(u)}<footer>${button(u.exam[0],'К работе')}${button('retry','Повторить работу')}${units[index+1]?`<a href="#${units[index+1].route}">Следующее занятие →</a>`:`<a href="${bank}">Банк № 6 →</a>`}</footer>`;
    }
    function render(){
      const more=u.extra.includes(id),list=more?u.extra:pages,i=list.indexOf(id);
      const q=qFor(id),m=model(id),final=u.exam.includes(id);
      const st=d.answers[slot(id)]??={};
      // Old versions accepted a correct count even with contradictory marks.
      if(st.ok&&q?.matches&&st.marks?.length)st.marks=q.matches.flatMap((yes,j)=>yes?[j]:[]);
      st.marks??=[];st.value??='';st.tries??=0;st.seen=true;
      root.style.setProperty('--tone',types[kind(id)][1]);
      nav(list);
      const prev=i?button('prev','← Назад'):more?button('end','← Итоги'):`<a href="${back}">← К занятиям</a>`;
      const next=list[i+1]??'end';
      const forward=button('next',next==='end'?'Итоги →':'Далее →','primary');
      const heading=`<div class="stage" ${id==='end'?'hidden':''}>${more?'Доп':types[kind(id)][0]}</div><h2 tabindex="-1">${safe(title(id))}</h2>`;
      if(id==='end'){area.innerHTML=heading+summary();return}
      if(id==='notebook'){
        const pairs=[[17,5],[24,6],[3,7],[0,4],[4,3],[-6,3],[-4,3]];
        const rows=pairs.map(([a,b],j)=>`<tr><th scope="row">${j+1})</th><td>div(${num(a)}, ${b})</td><td>mod(${num(a)}, ${b})</td></tr>`).join('');
        area.innerHTML=`${heading}<div class="sixcols sixpaper">
          <div><p>${q.rule}</p><aside>Сравни строки 5 и 7. Что изменится, если у делимого поменять знак?</aside></div>
          <table aria-label="Примеры на деление"><tbody>${rows}</tbody></table>
          </div><footer>${prev}${forward}</footer>`;
        return;
      }
      if(reading(id)){
        const art=logic?scene({0:'launch',4:'and',6:'or',8:'not'}[id]):'';
        area.innerHTML=`<div class="sixcols"><div>${heading}<p>${safe(q.rule)}</p>${art}${['code','rules'].includes(id)?'<p>'+safe(q.conclusion)+'</p>':''}<aside><b>В тетрадь</b><br>${safe(({code:"Условие истинно → то. Условие ложно → иначе.",rules:"И – оба условия. ИЛИ – хотя бы одно. НЕ – противоположное значение."})[id]||q.conclusion)}${logic&&id===0?' В тетради запиши пару, подстановку и вывод.':''}</aside></div>${worked(q)}</div><footer>${prev}${forward}</footer>`;
        return;
      }
      let left,right;
      if(m){
        const range=id===3?[0,15,8]:axes[id];
        left='<div><p>'+m[1]+'</p><div class="formula">'+safe(m[2])+'</div><p>'+m[4]+'</p></div>';
        if(index===2)left=left.replace('<div><p>', '<div class="sixlimit">'+scene({11:'limit',13:'yes',15:'no'}[id])+'<p>');
        if(range){
          const v=(id===3?st.fruit:st.slider)??range[2],label=id===0?'x':id===3?'Яблок':'A';
          if(id===3)left='<p>'+m[1]+'</p><div class="division">'+division(v)+'</div><p>'+m[4]+'</p>';
          const rows=filters[id]?.map((pair,j)=>'<span>'+pair+' → '+(j<(id===13?1:2)?id===13?'ДА':'НЕТ':(id===13?'t = '+pair.split('; ')[1]:'s = '+pair.split('; ')[0]))+'</span>').join('');
          right='<div class="model">'+(rows?'<div class="filter">'+rows+'</div>':'')+
            '<div class="drawing">'+graph(v)+'</div><label>'+label+' = <output>'+num(v)+'</output><input type="range" min="'+range[0]+'" max="'+range[1]+'" value="'+v+'" aria-label="'+label+'"></label></div>';
        }else right='<div class="model"><strong>'+safe(m[3])+'</strong><p>'+(id==='warm'?'Что изменится на границе?':'(4; 9) → 9 + 2 ≠ 4')+'</p></div>';
      }else{
        left=`<div><p>${safe(q.question)}</p>${program(q)}</div>`;
        const tip=final?'Запиши решение в тетради.':q.matches?'Можно отметить пары с нужным выводом.':'Можно отметить пары, у которых вывод зависит от A. Во всех запусках A одинаково.';
        right=`<div><p>${tip}</p><div class="sixpairs">${q.pairs.map(([s,t],j)=>{
          const pair=`<span>${j+1}</span>(${num(s)}; ${num(t)})`;
          return final?`<div>${pair}</div>`:`<button type="button" data-pair="${j}" aria-pressed="${st.marks.includes(j)}" ${st.ok?'disabled':''}>${pair}</button>`;
        }).join('')}</div>${!final&&q.matches?`<div class="marked">Отмечено: ${st.marks.length}</div>`:''}</div>`;
      }
      const notes={
        0:'Модуль – абсолютное значение числа. Он показывает величину числа без учёта знака, то есть расстояние от нуля. По-английски <i>absolute value</i>, отсюда <b>abs()</b>.<br>abs(−4) = abs(4) = 4',
        3:`Три вида деления в программировании<br>Обычное деление &nbsp; 8 : 3 = 2,(6)
          <div class="divnote"><span>8 : 3 = </span><span>2<b>div(8, 3)<small>частное нацело</small></b></span><span>(ост. </span><span>2<b>mod(8, 3)<small>остаток</small></b></span><span>)</span></div>`,
        9:'Сначала вычисли значения функций, затем сравни числа. В div(t, s) делимое – t, делитель – s.',
        11:'A одинаково для всех запусков. При s > A число на границе даёт НЕТ.',
        13:'ИЛИ ложно, только если обе части ложны.',
        15:'И истинно, только если обе части истинны.'
      };
      if(m&&notes[id])left+='<aside class="sixnote"><b>В тетрадь</b><div>'+notes[id]+'</div></aside>';
      const submitted=final&&st.graded;
      const submit=final?(id===u.exam.at(-1)?'Сдать работу':'Далее →'):'Проверить';
      const action=(st.ok||submitted)&&!(final&&id===u.exam.at(-1)&&u.exam.some(k=>!state(k)?.graded&&!ok(k)))?forward:`<button class="primary" type="submit">${submit}</button>`;
      const memo=logic?'Прочитай вопрос. Найди нужную ветвь. Подставь каждую пару и посчитай подходящие запуски.':index===1?'Сначала вычисли выражения в скобках и функции. Затем сравни числа и проверь логические операции.':'Отдели готовые ответы. Отсортируй оставшиеся значения с повторами. Проверь обе границы и перечитай вопрос.';
      area.innerHTML=`<form>${heading}<div class="sixcols"><div>${left}${!m&&!final?`<details><summary>Как решать</summary>${memo}</details>`:''}</div>
        <div class="work">${!m?`<div class="sixpin">${safe(q.condition)}<br>${safe(q.question)}</div>`:''}${right}
        <div class="attempt">${m?`<p>${m[5]}</p>`:''}<label>Ответ <input name="answer" inputmode="numeric" autocomplete="off" ${st.ok||submitted?'readonly':''}></label>
        <div role="status"></div></div></div></div>
        <footer>${prev}${m&&!st.ok?button('next','Далее →'):''}${submitted?button('retry','Заново'):''}${action}</footer></form>`;
      const form=area.querySelector('form'),input=form.elements.answer,status=form.querySelector('[role=status]');
      input.value=st.value;
      const explanation={warm:'7 > 6 верно, а 5 < 5 ложно. Вся связка И ложна.',3:'11 : 4 = 2 (ост. 3). Каждый получил по 2 яблока, осталось 3.',9:'9 : 4 = 2 (ост. 1). Второе сравнение верно.',0:'|1 − 6| = 5. При строгом сравнении 5 не подходит.',11:'При A = 5 исключаем 5. При A = 8 теряем 8. Значит, 5 ≤ A < 8.',13:'5 ≤ A < 8. Наибольшее целое – 7.',15:'1 ≤ A < 6. Подходят 1, 2, 3, 4 и 5.'};
      const reason=m?explanation[id]:q.reason||'Номера подходящих пар – '+(q.matches.flatMap((b,j)=>b?[j+1]:[]).join(', ')||'ни одной')+'.';
      status.textContent=st.ok?'Верно. '+reason:submitted?'Ошибка. '+reason:st.error||'';
      status.classList.toggle('correct',!!st.ok);
      const slider=form.querySelector('[type=range]');
      if(slider)slider.oninput=()=>{
        const value=Number(slider.value);
        if(id===3){
          st.fruit=value;
          form.querySelector('.division').innerHTML=division(value);
        }else st.slider=value;
        form.querySelector('output').textContent=num(value);
        form.querySelector('.drawing').innerHTML=graph(value);
        save();
      };
      input.oninput=()=>{st.value=input.value;st.error='';status.textContent='';save();};
      form.querySelectorAll('[data-pair]').forEach((el,j)=>el.onclick=()=>{
        st.marks=st.marks.includes(j)?st.marks.filter(x=>x!==j):[...st.marks,j];
        el.setAttribute('aria-pressed',String(st.marks.includes(j)));
        const count=form.querySelector('.marked');
        if(count)count.textContent='Отмечено: '+st.marks.length;
        st.error=status.textContent='';save();
      });
      form.onsubmit=e=>{
        e.preventDefault();
        if((st.ok||submitted)&&action===forward)return go(next);
        if(!valid(st)){status.textContent='Введи целое число.';return input.focus()}
        if(final){
          if(id!==u.exam.at(-1))return go(next);
          const missing=u.exam.find(k=>!valid(state(k)));
          if(missing!==undefined){go(missing);area.querySelector('[role=status]').textContent='Заполни ответ перед сдачей.';return}
          for(const k of u.exam){
            const s=state(k);
            if(s.ok)continue;
            s.tries++;s.graded=true;s.ok=number(s)===qFor(k).answer;
            report(k,s);
          }
          d.first??={};
          d.first[index]??={score:u.exam.filter(ok).length,values:u.exam.map(k=>number(state(k)))};
          return go('end');
        }
        const matches=m?[]:q.matches||q.pairs.map(([s,t])=>{
          switch(id){
            case 14:return s<=5;
            case 16:return t<5;
            case 18:return s>3;
            case 19:return t>0;
            case 'shift':return s<=6;
            case 'parMore':return t<4;
            default:return true;
          }
        });
        const errors=st.marks.length?matches.flatMap((b,j)=>b!==st.marks.includes(j)?[j+1]:[]):[];
        st.tries++;
        st.ok=!errors.length&&number(st)===(m?m[6]:q.answer);
        if(!m)report(id,st);
        if(st.ok){st.error='';render();area.querySelector('.primary').focus({preventScroll:true});return}
        let tip=m?m[7]:q.hint;
        if(errors.length)tip='Проверь выбор пар № '+errors.join(', ')+'. '+(q.matches?'Сверь вывод с вопросом.':'Выбери только пары, зависящие от A.');
        else if(st.marks.length&&q.matches)tip='Пары выбраны верно. Пересчитай их.';
        else if(st.tries>=2&&!m&&q.matches)tip+=' Проверь первую пару. Она '+(q.matches[0]?'подходит.':'не подходит.');
        st.error='Пока неверно. '+tip;
        status.textContent=st.error;
        if(st.tries>=3)status.innerHTML+=`<details><summary>Разбор</summary>${safe(reason)}</details>`;
        save();input.select();
      };
    }
    function go(k){
      if(!all.includes(k))return;
      if(reading(id)&&pages[pages.indexOf(id)+1]===k)d.read[id]=true;
      id=k;menu.close();render();
      const view=root.closest('.lesson-view');
      if(view)view.scrollTop=0;else window.scrollTo(0,0);
      area.querySelector('h2').focus({preventScroll:true});
    }
    function move(delta){
      const list=u.extra.includes(id)?u.extra:pages;
      const to=list[list.indexOf(id)+delta];
      if(to!==undefined)go(to);else if(list===u.extra)go('end');
    }
    root.onclick=async e=>{
      const el=e.target.closest('[data-cmd]'),c=el?.dataset.cmd;
      if(!c)return;
      if(c==='open')lessonUI.contents(menu);
      else if(c==='close')menu.close();
      else if(c==='copy'){
        try{await navigator.clipboard.writeText(location.href);el.textContent='Готово';setTimeout(()=>el.textContent='Скопировать ссылку',1400)}
        catch{prompt('Скопируй ссылку на карточку',location.href)}
      }else if(c==='reset'||c==='retry'){
        const full=c==='reset';
        if(!confirm(full?'Очистить ответы этого занятия и начать заново? Другие занятия и история в кабинете сохранятся.':'Решить три задачи заново? Результат первой сдачи сохранится.'))return;
        for(const k of full?all:u.exam){delete d.answers[slot(k)];delete d.read[k]}
        if(full&&d.first)delete d.first[index];
        id=full?pages[0]:u.exam[0];go(id);
      }else if(c==='prev'||c==='next')move(c==='next'?1:-1);
      else go(isNaN(c)?c:Number(c));
    };
    const keys=e=>{
      if(!root.isConnected||menu.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input,textarea,select,summary,[contenteditable]'))return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
    };
    document.addEventListener('keydown',keys);
    window.pythonUnmount=()=>document.removeEventListener('keydown',keys);
    render();
  }
  function resolve(route){
    if('#'+route===back)return {title:name,page:home,mount:()=>{}};
    const alias=route===base+'-logic'?[0,4]:route===base+'-final'?[1,20]:null;
    const index=alias?alias[0]:units.findIndex(u=>route===u.route||route.startsWith(u.route+'/'));
    if(index<0)return null;
    const u=units[index],raw=route.slice(u.route.length+1);
    const start=alias?alias[1]:raw?(/^\d+$/.test(raw)?Number(raw):raw):undefined;
    return {title:name+' – '+u.title,page:()=>`<div data-lesson class="sl sixlab ${index?'math6':'logic6'}">${artStyle}
      <h1>${u.title}</h1><nav class="sixlinks" aria-label="Занятия"></nav>
      <div class="sixbar" role="navigation" aria-label="Карточки"></div>
      <section></section><dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание урока</b>${button('close','Закрыть')}</div><div class="six-actions"><button data-cmd="copy">Скопировать ссылку</button>
      <button data-cmd="reset">Начать заново</button></div><nav></nav></dialog></div>`,
      mount:main=>mount(main,index,start)};
  }
  return {resolve,lessons:[{route:back.slice(1),card:ogeSix.launch}]};
})();
