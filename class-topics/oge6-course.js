const ogeSixCourse = (() => {
  const {one,two,logo,back} = ogeSix;
  const base = '/class/9/lessons/oge6';
  const bank = '#/oge/sections/6';
  const titles = ['Ветвление и логика','Вычисления и параметр A'];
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
  function mountMath(root,area,menu,hub,start){
    // Numeric keys remain the original task IDs used in saved work and reports.
    const main=['warm',0,1,3,4,9,10,11,12,13,14,15,20,21,22,'end'];
    const extra=[2,5,6,7,8,16,17,18,19];
    const models={
      warm:['Одна пара – один запуск','Для пары (7; 3) подставь первое число вместо s, второе вместо t.','s > 6 и t < 5','7 > 6 и 3 < 5','Оба сравнения верны. При И важны оба условия.','Замени 3 на 5. Сколько сравнений останутся верными?',1,'Сравни 5 с 5. Знак < строгий.'],
      0:['Модуль – расстояние до нуля','Модуль числа – расстояние до нуля. Перемести точку от −4 к 4.','abs(x) < 5','x = s − 2 · t','Голубым отмечено расстояние до нуля. Зелёным – значения, при которых условие верно.','Для (1; 3) найди модуль разности s − 2 · t.',5,'Вычисли 1 − 6. Расстояние до нуля не бывает отрицательным.'],
      3:['Частное и остаток','У тебя 8 яблок. Раздай их поровну трём детям. Яблоки разрезать нельзя.','','','Добавь одно яблоко. Сколько теперь у каждого? Что стало с остатком?','Теперь раздели 11 яблок между четырьмя детьми. Сколько яблок останется?',3,'Выдай каждому по два яблока. Сколько из 11 осталось?'],
      9:['Достаточно одного совпадения','В условии с ИЛИ проверь первую часть. Если она верна, пару уже можно засчитать.','t + 2 = s или div(t, s) = 2','(3; 1) → 1 + 2 = 3','Первое сравнение верно. Даже если верны оба, это один запуск.','Для (4; 9) первое сравнение ложно. Чему равно div(t, s)?',2,'Дели второе число на первое. Сколько четвёрок в девяти?'],
      11:['Одна граница для всех запусков','Было s > 4. Теперь вместо 4 стоит целое число A. Оно одинаково для всех пар.','s > A','', 'В условии нет t. Берём первые числа и ставим их по порядку. Сдвигай границу. Справа остаются ДА.','Найди наименьшее A, при котором останутся ровно два ДА.',5,'Чтобы исключить 5, достаточно поставить границу на само число 5.'],
      13:['ИЛИ – какие пары уже дают ДА?','Если s > 6, значение t уже ничего не изменит. Убери такие пары.','s > 6 или t > A','', 'У оставшихся пар для НЕТ нужно t ≤ A. Двигай границу и считай числа слева, включая границу.','Найди наибольшее целое A для двух НЕТ.',7,'Восьмёрка должна остаться справа.'],
      15:['И – какие пары уже дают НЕТ?','Если t ≥ 4, второе сравнение ложно при любом A. Убери эти пары.','s > A и t < 4','', 'Два НЕТ уже есть. Чтобы получить три НЕТ, среди оставшихся нужен ещё один запуск с s ≤ A.','Сколько целых A дают три НЕТ, если 0 ≤ A ≤ 10?',5,'Первое подходящее A равно 1. При A = 6 сразу два числа не больше A. Считай оба конца подходящего отрезка.']
    };
    const axes={0:[-7,7,-4,[]],11:[0,12,4,[2,5,8,11]],13:[0,10,4,[2,5,8]],15:[0,10,4,[1,6,8]]};
    const filters={13:['7; 1','1; 2','2; 5','3; 8'],15:['2; 5','9; 4','1; 2','6; 1','8; 3']};
    const storage=hub?.active?hub.storage:sessionStorage,key='six:blocks:v1:1';
    let d={i:0,answers:{}};
    try{d=JSON.parse(storage.getItem(key))||d;}catch{}
    for(const answer of Object.values(d.answers))if(answer)answer.seen=true;
    let id=start??d.page??(d.i===0?'warm':d.i===two.length?'end':d.i);
    if(!main.includes(id)&&!extra.includes(id))id='warm';
    const save=()=>{d.page=id;d.i=typeof id==='number'?id:id==='end'?two.length:0;
      try{storage.setItem(key,JSON.stringify(d));}catch{}};
    const exams={20:'Задача 1. Модуль и остаток',21:'Задача 2. Наименьшее A',22:'Задача 3. Сколько значений A?'};
    const title=k=>exams[k]||models[k]?.[0]||two[k]?.title||'Итоги';
    const tasks=main.filter(k=>two[k]?.question);
    const state=k=>d.answers[k===3?'apples':k];
    const reading=k=>!models[k]&&!!two[k]?.rule;
    const ok=k=>k==='end'?tasks.every(ok):!!state(k)?.ok;
    const progress=k=>ok(k)?(reading(k)?'Изучено':k==='end'?'Завершено':'Решено'):state(k)?.seen?'Начато':'Не пройдено';
    const num=x=>String(x).replace('-','−');
    const lineIcon=path=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
    root.querySelector('h1').innerHTML=`<a href="${back}" aria-label="К урокам темы" title="К урокам темы">${logo}</a><b>Вычисления и параметр&nbsp;A</b><span class="tag">ОГЭ № 6</span>
      <button type="button" aria-label="Содержание урока" aria-haspopup="dialog" data-cmd="open">${lineIcon('M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1')}<span>Содержание</span></button>`;
    menu.innerHTML='<div class="menuTitle"><b>Содержание урока</b><button aria-label="Закрыть" data-cmd="close">✕</button></div><nav></nav>';
    const rail=root.querySelector('.sixbar');
    rail.setAttribute('role','navigation');
    rail.setAttribute('aria-label','Этапы урока');
    const types={
      theory:['Теория','#ffb68a'],example:['Разбор примера','#bea6ff'],
      practice:['Практика','#93ccff'],final:['Самостоятельная работа','#ffda83'],result:['Итоги','#86e4a6']
    };
    const kind=k=>k==='end'?'result':exams[k]?'final':reading(k)||['warm',9,13,15].includes(k)?'example':models[k]?'theory':'practice';
    const tone=k=>types[kind(k)][1];
    const apple=`<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 13Q18 6 14 3" fill="none" stroke="#ffce8b" stroke-width="3"/><path d="M18 9Q19 1 30 2Q28 10 18 9" fill="#86e4a6"/><path d="M18 12C3 3 -2 23 10 33Q13 35 18 33Q24 35 27 32C38 17 30 5 18 12" fill="#ff766a"/><path d="M9 21Q8 16 13 15" fill="none" stroke="#ffd8b3" stroke-width="3" stroke-linecap="round"/></svg>`;
    function apples(v){
      const q=Math.floor(v/3),r=v%3;
      return `<div class="children">${['Аня','Боря','Вера'].map(name=>`<div><b>${name}</b><div class="fruit" aria-label="Яблок у ребёнка – ${q}">${apple.repeat(q)||'0'}</div></div>`).join('')}</div>
        <div class="rest">Осталось <b>${r}</b>${apple.repeat(r)}</div>
        <div class="identity">${v} = 3 · <b>${q}</b> + <em>${r}</em></div>`;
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
    function render(){
      const more=extra.includes(id),list=more?extra:main,i=list.indexOf(id);
      const q=two[id],m=models[id],st=d.answers[id===3?'apples':id]??={marks:[],value:'',tries:0};

      st.seen=true;
      const section=types[kind(id)][0],final=kind(id)==='final';
      root.style.setProperty('--tone',tone(id));
      const attrs=k=>`data-cmd="${k}" style="--tone:${tone(k)}" ${id===k?'aria-current="step"':''}`;
      rail.innerHTML=list.map((k,j)=>`<button ${attrs(k)} class="${ok(k)?'solved':state(k)?.seen?'started':''}" title="${j+1}. ${types[kind(k)][0]} — ${title(k)} — ${progress(k)}" aria-label="${j+1}. ${types[kind(k)][0]} — ${title(k)} — ${progress(k)}"></button>`).join('');
      const entry=k=>`<button ${attrs(k)}><span class="index">${ok(k)?'✓':(extra.includes(k)?extra:main).indexOf(k)+1}</span><span>${title(k)}<small>${types[kind(k)][0]} — ${progress(k)}</small></span></button>`;
      menu.querySelector('nav').innerHTML=main.map(entry).join('')+
        '<details '+(more?'open':'')+'><summary>Дополнительная практика</summary>'+extra.map(entry).join('')+'</details><a href="#'+base+'">← Блок 1. '+titles[0]+'</a><a href="'+bank+'">Банк № 6 →</a><a href="'+back+'">К урокам темы →</a>';
      const prev=i?button(list[i-1],'← Назад'):more?button('end','← Итоги'):'<a href="'+back+'">← К теме</a>';
      const next=list[i+1]??'end';
      const forward=button(next,next==='end'?'Итоги →':'Далее →','primary');
      const heading='<div class="stage">'+section+'</div><h2 tabindex="-1">'+(id==='end'?'Результаты':title(id))+'</h2>';
      if(id==='end'){
        const pending=tasks.filter(k=>!ok(k)),retry=tasks.filter(k=>ok(k)&&d.answers[k].tries>1);
        area.innerHTML=heading+'<p>Основные задачи – '+tasks.filter(ok).length+' из '+tasks.length+'. Самостоятельно – '+[20,21,22].filter(ok).length+' из 3.</p>'+
          [['Разминка и примеры',main.filter(k=>models[k]&&!ok(k))],['Осталось решить',pending],['Повтори после ошибок',retry],['Доп',extra]].map(([label,ids])=>ids.length?'<h3>'+label+'</h3><div class="review">'+ids.map(entry).join('')+'</div>':'').join('')+
          '<footer>'+prev+'<a href="'+bank+'">Банк № 6 →</a></footer>';
        return save();
      }
      if(!m&&q.rule){
        area.innerHTML='<div class="sixcols"><div>'+heading+q.rule+'<aside>'+q.conclusion+'</aside></div><pre>'+safe(q.steps.join('\n'))+'</pre></div><footer>'+prev+forward+'</footer>';
        return save();
      }
      let left,right;
      if(m){
        const range=id===3?[0,15,8]:axes[id];
        left='<div><p>'+m[1]+'</p><div class="formula">'+safe(m[2])+'</div><p>'+m[4]+'</p></div>';
        left+=scene({11:'limit',13:'yes',15:'no'}[id]);
        if(range){
          const v=(id===3?st.fruit:st.slider)??range[2],label=id===0?'x':id===3?'Яблок':'A';
          if(id===3)left=scene('fruit')+'<p>'+m[1]+'</p><div class="division">'+division(v)+'</div><p>'+m[4]+'</p>';
          const rows=filters[id]?.map((pair,j)=>'<span>'+pair+' → '+(j<(id===13?1:2)?id===13?'ДА':'НЕТ':(id===13?'t = '+pair.split('; ')[1]:'s = '+pair.split('; ')[0]))+'</span>').join('');
          right='<div class="model">'+(rows?'<div class="filter">'+rows+'</div>':'')+
            '<div class="drawing">'+graph(v)+'</div><label>'+label+' = <output>'+num(v)+'</output><input type="range" min="'+range[0]+'" max="'+range[1]+'" value="'+v+'" aria-label="'+label+'"></label></div>';
        }else right='<div class="model"><strong>'+safe(m[3])+'</strong><p>'+(id==='warm'?'7 > 6　 и　 3 < 5':'(4; 9) → 9 + 2 ≠ 4')+'</p></div>';
      }else{
        left='<div><p>'+q.question+'</p>'+program(q)+'</div>';
        right='<div><p>'+(final?'Пары чисел для запусков':q.matches?'Можно отметить пары для подсчёта.':id===12?'Запиши в тетради первые числа по возрастанию. Здесь все пары зависят от A.':'Можно отметить пары, для которых ответ зависит от A.')+'</p><div class="sixpairs">'+
          q.pairs.map(([s,t],j)=>'<button type="button" data-pair="'+j+'" aria-pressed="'+st.marks.includes(j)+'" '+(st.ok?'disabled':'')+'><span>'+(j+1)+'</span>('+num(s)+'; '+num(t)+')</button>').join('')+'</div>'+
          (!final&&q.reason?'<p>Во всех запусках A одинаково.</p>':'')+'</div>';
      }
      area.innerHTML='<form><div class="sixcols"><div>'+heading+left+'</div><div class="work">'+right+'<div class="attempt">'+
        (m?'<p>'+m[5]+'</p>':'')+'<label>Ответ <input name="answer" inputmode="numeric" autocomplete="off" '+(st.ok?'readonly':'')+'></label> <span role="status"></span>'+
        (q?.extra?'<details><summary>Доп</summary>'+safe(q.extra[0])+'<details><summary>Сверить</summary>'+q.extra[1]+'</details></details>':'')+
        '</div></div></div><footer>'+prev+(m&&!st.ok?button(next,'Далее →'):'')+(st.ok?forward:'<button class="primary">Проверить</button>')+'</footer></form>';
      const form=area.querySelector('form'),input=form.elements.answer,status=form.querySelector('[role=status]');
      input.value=st.value;
      const explanation={warm:'7 > 6 верно, а 5 < 5 ложно. Вся связка И ложна.',3:'11 = 4 · 2 + 3. Каждый получил по 2 яблока, осталось 3.',9:'9 = 4 · 2 + 1. Второе сравнение верно.',0:'|1 − 6| = 5. При строгом сравнении 5 не подходит.',11:'При A = 5 исключаем 5. При A = 8 теряем 8. Значит, 5 ≤ A < 8.',13:'5 ≤ A < 8. Наибольшее целое – 7.',15:'1 ≤ A < 6. Подходят 1, 2, 3, 4 и 5.'};
      status.textContent=st.ok?final?'Верно.':'Верно. '+(explanation[id]||q?.reason||(q?.matches?'Подходят пары № '+q.matches.flatMap((b,j)=>b?[j+1]:[]).join(', ')+'.':'')):'';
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
      input.oninput=()=>{st.value=input.value;status.textContent='';save();};
      form.querySelectorAll('[data-pair]').forEach((el,j)=>el.onclick=()=>{
        st.marks=st.marks.includes(j)?st.marks.filter(x=>x!==j):[...st.marks,j];
        el.setAttribute('aria-pressed',st.marks.includes(j));
        status.textContent='';save();
      });
      form.onsubmit=e=>{
        e.preventDefault();
        if(st.ok)return go(next);
        const val=input.value.trim().replace('−','-');
        if(!/^-?\d+$/.test(val)){status.textContent='Введи целое число.';return input.focus();}
        const expected=m?m[6]:q.answer;
        const matches=m?[]:q.matches||q.pairs.map(([s,t])=>{
          switch(id){
            case 14:return s<=5;
            case 16:case 21:return t<5;
            case 18:return s>3;
            case 19:return t>0;
            case 22:return s<=6;
            default:return true;
          }
        });
        const errors=!final&&st.marks.length?matches.flatMap((b,j)=>b!==st.marks.includes(j)?[j+1]:[]):[];
        st.tries++;
        st.ok=!errors.length&&Number(val)===expected;
        save();
        if(!m)hub?.record('six','block2:'+id,val,st.ok);
        if(st.ok){render();area.querySelector('.primary').focus({preventScroll:true});return;}
        const hints={1:'Сначала найди 3 · t. При расстоянии ровно 6 условие ложно.',4:'Остаток меньше 4. При s < 4 он равен s.',12:'Нужен максимум. Проверь, останутся ли два числа строго справа от границы.',14:'Выпиши t при s ≤ 5. Посчитай все целые границы, включая наименьшую.'};
        status.textContent=final?'Ответ неверный. Попробуй ещё раз.':errors.length?'Проверь выбор пар № '+errors.join(', ')+'. '+(q.matches?'Учитывай, какой вывод требуется.':'Оставь только зависящие от A пары.'):
          m?m[7]:hints[id]||q.hint;
        input.select();
      };
      save();
    }
    function go(k){
      const dir=[...main,...extra].indexOf(k)<[...main,...extra].indexOf(id)?-1:1;
      if(reading(id)&&k===extra[extra.indexOf(id)+1])state(id).ok=true;
      id=k;menu.close();render();
      const view=root.closest('.lesson-view');
      if(view)view.scrollTop=0;
      else if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        area.animate([{opacity:.3,transform:'translateX('+dir*16+'px)'},{opacity:1,transform:'none'}],{duration:180});
      area.querySelector('h2').focus({preventScroll:true});
    }
    root.onclick=e=>{
      const c=e.target.closest('[data-cmd]')?.dataset.cmd;
      if(c==='open'){menu.showModal();menu.querySelector('[aria-current]')?.scrollIntoView({block:'center'});}
      else if(c==='close')menu.close();
      else if(c)go(isNaN(c)?c:Number(c));
    };
    render();
  }
  function mount(main,block,start) {
    const root=main.querySelector('.sixlab'), area=root.querySelector('section');
    const menu=root.querySelector('dialog'), hub=window.sborkaStudy;
    if(block){
      root.classList.add('math6');
      return mountMath(root,area,menu,hub,start);
    }
    root.classList.add('logic6');
    // Keep numeric IDs (including the old final page) and report keys stable.
    const n=one.length, finalIds=[n-3,n-2,n-1];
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
    const pages=[0,1,2,3,4,5,6,7,8,9,10,'nested',...finalIds,n];
    const page=k=>one[k]??additions[k];
    const key='six:blocks:v1:0',storage=hub?.active?hub.storage:sessionStorage;
    let data={i:0,answers:{},read:{}};
    try { data=JSON.parse(storage.getItem(key)) || data; } catch {}
    data.answers??={};data.read??={};
    let id=start??data.page??data.i;
    if(!pages.includes(id)&&!extra.includes(id))id=0;
    const title=k=>k===n?'Итоги':finalIds.includes(k)?'Задача '+(finalIds.indexOf(k)+1):page(k).title;
    const kind=k=>k===n?'result':finalIds.includes(k)?'final':k===0||k===2?'theory':page(k).rule?'example':'practice';
    const kinds={theory:'Теория',example:'Разбор',practice:'Практика',final:'Самостоятельная работа',result:'Итоги'};
    const tones={theory:'#ffb68a',example:'#bea6ff',practice:'#93ccff',final:'#ffda83',result:'#97e3ce'};
    const tone=k=>tones[kind(k)];
    const taskIds=pages.filter(k=>page(k)?.question);
    const done=k=>k===n?taskIds.every(j=>data.answers[j]?.ok):!!(page(k)?.rule?data.read[k]:data.answers[k]?.ok);
    const started=k=>!!(data.answers[k]?.value||data.answers[k]?.marks?.length||data.answers[k]?.tries||data.read[k]===false);
    const stateLabel=k=>done(k)?(page(k)?.rule?'Изучено':'Решено'):started(k)?'Начато':'Не пройдено';
    function save(){
      data.page=id;
      if(typeof id==='number')data.i=id;
      try {storage.setItem(key,JSON.stringify(data));} catch {}
    }
    const lineIcon=path=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
    const headerLogo=`<svg class="sl-logo" viewBox="0 0 80 80" aria-hidden="true"><rect x="3" y="7" width="74" height="70" rx="19" fill="#294866"/><rect x="3" y="3" width="74" height="69" rx="19" fill="#8acbff"/><path d="M39 34H18V55M41 34H62V55" fill="none" stroke="#294866" stroke-width="4" stroke-linecap="round"/><path d="M40 11 60 31 40 51 20 31Z" fill="#c98d4d" stroke="#294866" stroke-width="2" transform="translate(0 3)"/><path d="M40 11 60 31 40 51 20 31Z" fill="#ffda91" stroke="#294866" stroke-width="2"/><rect x="9" y="53" width="20" height="13" rx="3" fill="#e3f7fa" stroke="#294866" stroke-width="2"/><rect x="51" y="53" width="20" height="13" rx="3" fill="#d5b9ff" stroke="#294866" stroke-width="2"/></svg>`;
    root.querySelector('h1').innerHTML=`<a href="${back}" aria-label="К урокам темы" title="К урокам темы">${headerLogo}</a><b>Ветвление и логика</b><span class="tag">ОГЭ № 6</span>
      <button type="button" data-cmd="open" aria-label="Содержание урока" aria-haspopup="dialog">${lineIcon('M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1')}<span>Содержание</span></button>`;
    menu.innerHTML=`<div class="menuTitle"><b>Содержание урока</b><button type="button" aria-label="Закрыть" data-cmd="close">${lineIcon('M5 5l14 14M19 5L5 19')}</button></div><nav></nav>`;
    const rail=root.querySelector('.sixbar');rail.setAttribute('role','navigation');rail.setAttribute('aria-label','Этапы урока');
    const num=x=>String(x).replace('-','−');
    const attrs=k=>`data-cmd="${k}" style="--tone:${tone(k)}" ${id===k?'aria-current="step"':''}`;
    const entry=k=>`<button type="button" ${attrs(k)}><span class="index">${done(k)?'✓':extra.includes(k)?extra.indexOf(k)+1:pages.indexOf(k)+1}</span><span>${safe(title(k))}<small>${stateLabel(k)}</small></span></button>`;
    function nav(){
      const list=extra.includes(id)?extra:pages;
      rail.innerHTML=list.map((k,j)=>`<button type="button" ${attrs(k)} class="${done(k)?'solved':started(k)?'started':''}" title="${safe(`${j+1}. ${title(k)} — ${stateLabel(k)}`)}" aria-label="${safe(`${j+1}. ${title(k)} — ${stateLabel(k)}`)}"></button>`).join('');
      menu.querySelector('nav').innerHTML=pages.map(entry).join('')+
        `<details ${extra.includes(id)?'open':''}><summary>Дополнительная практика</summary>${extra.map(entry).join('')}</details><a href="#${base}-math">Блок 2: ${titles[1]} →</a><a href="${bank}">Банк № 6 →</a><a href="${back}">К урокам темы →</a>`;
    }
    const tableRows=[['(9; 2)','9 > 2','ДА'],['(4; 4)','4 > 4','НЕТ'],['(−1; 0)','−1 > 0','НЕТ'],['(0; −3)','0 > −3','ДА']];
    function worked(q){
      if(id===0){
        return `<div class="desk"><div class="desk-title">Таблица запусков</div><div class="desk-body"><div class="formula">если s &gt; t → ДА, иначе → НЕТ</div>
          <table><thead><tr><th>Пара (s; t)</th><th>Подстановка</th><th>Вывод</th></tr></thead><tbody>${tableRows.map(([pair,sub,out])=>`<tr><td>${pair}</td><td>${safe(sub)}</td><td class="${out==='ДА'?'yes':'no'}">${out}</td></tr>`).join('')}</tbody></table><p class="sample-result">НЕТ: 2 запуска. ДА: 2 запуска.</p></div></div>`;
      }
      return `<div class="desk"><div class="desk-title">Разбираем по шагам</div><div class="desk-body"><pre class="worked">${q.steps.map((line,j)=>j===q.steps.length-1?'<b>'+safe(line)+'</b>':safe(line)).join('\n')}</pre></div></div>`;
    }
    function heading(k){return `<div class="stage">${extra.includes(k)?'Дополнительная практика':kinds[kind(k)]}</div><h2 tabindex="-1">${safe(title(k))}</h2>`;}
    function move(delta){
      const list=extra.includes(id)?extra:pages,i=list.indexOf(id);
      if(delta>0&&page(id)?.rule){data.read[id]=true;save();}
      if(list[i+delta]!==undefined)go(list[i+delta]);
      else if(extra.includes(id))go(n);
    }
    function render(){
      const q=page(id),more=extra.includes(id),list=more?extra:pages,i=list.indexOf(id),final=finalIds.includes(id);
      if(q?.rule&&data.read[id]===undefined)data.read[id]=false;
      root.style.setProperty('--tone',tone(id));nav();
      const prev=i?button('back','← Назад'):more?button(n,'← Итоги'):`<a href="${back}">← К теме</a>`;
      const nextLabel=list[i+1]===n||i===list.length-1?'Итоги':'Далее →';
      const next=button('next',nextLabel,'primary');
      if(id===n){
        const solved=taskIds.filter(done),pending=taskIds.filter(k=>!done(k)),mistakes=solved.filter(k=>data.answers[k].tries>1);
        area.innerHTML=`${heading(id)}<div class="summary-grid"><div><strong>${solved.length} из ${taskIds.length}</strong><span>Основные задания</span></div><div><strong>${finalIds.filter(done).length} из ${finalIds.length}</strong><span>Самостоятельно</span></div><div><strong>${solved.length-mistakes.length}</strong><span>С первой попытки</span></div></div>
          ${pending.length?`<h3>Осталось решить</h3><div class="review">${pending.map(entry).join('')}</div>`:'<p>Все основные задания решены. Теперь можно перейти к блоку 2.</p>'}
          ${mistakes.length?`<h3>Повтори после ошибок</h3><div class="review">${mistakes.map(entry).join('')}</div>`:''}
          <details><summary>Дополнительная практика</summary><div class="review">${extra.map(entry).join('')}</div></details>
          <footer>${prev}<a href="${bank}">Банк № 6 →</a>${pending.length?button(pending[0],'Продолжить','primary'):`<a class="primary" href="#${base}-math">Блок 2 →</a>`}</footer>`;
      }else if(q.rule){
        area.innerHTML=`<div class="sixcols"><div>${heading(id)}<p>${safe(q.rule)}</p>${scene({0:"launch",4:"and",6:"or",8:"not"}[id])}<aside>${safe(q.conclusion)}${id===0?' В тетради удобно чертить три столбца: пара, подстановка, вывод.':''}</aside></div>${worked(q)}</div><footer>${prev}${next}</footer>`;
      }else{
        const st=data.answers[id]??={marks:[],value:'',tries:0};st.marks??=[];
        const reason='Подходят пары '+(q.matches.flatMap((v,j)=>v?[j+1]:[]).join(', ')||'— ни одной')+'.';
        area.innerHTML=`<form><div class="sixcols"><div>${heading(id)}<p>${safe(q.question)}</p>${program(q)}</div>
          <div class="desk"><div class="desk-title">${q.pairs.length} запусков программы</div><div class="desk-body"><p>${final?'Реши задачу самостоятельно.':'Можно отмечать подходящие пары, чтобы не сбиться при подсчёте.'}</p>
          <div class="sixpairs" aria-label="Пары чисел">${q.pairs.map(([s,t],j)=>`<button type="button" data-pair="${j}" aria-pressed="${st.marks.includes(j)}" aria-label="Пара ${j+1}: ${s}, ${t}" ${st.ok?'disabled':''}><span>${j+1}</span>(${num(s)}; ${num(t)})</button>`).join('')}</div>
          ${!final?`<div class="marked" aria-live="polite">Отмечено: ${st.marks.length}</div>`:''}</div><div class="attempt"><label for="six-answer">Ответ <input id="six-answer" name="answer" autocomplete="off" inputmode="numeric" value="${safe(st.value)}" ${st.ok?'readonly':''}></label>
          <div role="status" class="${st.ok?'correct':''}">${st.ok?'<b>Верно.</b> '+safe(reason):safe(st.error||'')}</div></div></div></div>
          <footer>${prev}${st.ok?next:'<button type="submit" class="primary">Проверить</button>'}</footer></form>`;
        const form=area.querySelector('form'),input=form.elements.answer,status=form.querySelector('[role=status]');
        input.oninput=()=>{st.value=input.value;st.error='';status.textContent='';save();};
        form.onsubmit=e=>{
          e.preventDefault();
          if(st.ok)return move(1);
          const val=st.value.trim().replace('−','-');
          if(!/^-?\d+$/.test(val)){status.textContent='Введи целое число.';input.focus();return;}
          st.tries++;st.ok=Number(val)===q.answer;
          st.error=st.ok?'':'Пока неверно. '+(final?'Проверь решение.':q.hint);
          save();
          if(!more)hub?.record('six','block1:'+id,val,st.ok);
          render();area.querySelector(st.ok?'.primary':'input').focus({preventScroll:true});
        };
      }
      save();
    }
    function go(k){
      if(!pages.includes(k)&&!extra.includes(k))return;
      if(menu.open)menu.close();id=k;render();
      const view=root.closest('.lesson-view');
      if(view)view.scrollTop=0;
      else if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'});
      area.querySelector('h2').focus({preventScroll:true});
    }
    root.onclick=e=>{
      const el=e.target.closest('button');if(!el)return;
      if(el.hasAttribute('data-pair')){
        const j=Number(el.dataset.pair),st=data.answers[id];if(st.ok)return;
        st.marks=st.marks.includes(j)?st.marks.filter(x=>x!==j):[...st.marks,j];
        el.setAttribute('aria-pressed',String(st.marks.includes(j)));
        const count=area.querySelector('.marked');if(count)count.textContent='Отмечено: '+st.marks.length;
        save();return;
      }
      const c=el.dataset.cmd;
      if(c==='open'){menu.showModal();menu.querySelector('[aria-current]')?.scrollIntoView({block:'center'});}
      else if(c==='close')menu.close();
      else if(c==='next')move(1);
      else if(c==='back')move(-1);
      else if(c!==undefined)go(isNaN(c)?c:Number(c));
    };
    const keys=e=>{
      if(!root.isConnected||menu.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest?.('input,textarea,select,button,a,summary,[contenteditable]'))return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();
        const list=extra.includes(id)?extra:pages,at=list.indexOf(id),next=list[at+(e.key==='ArrowRight'?1:-1)];
        if(next!==undefined)go(next);
      }
    };
    document.addEventListener('keydown',keys);
    render();
    window.pythonUnmount=()=>document.removeEventListener('keydown',keys);
  }
  function lesson(suffix,block,start){
    const title=titles[block],route=base+suffix;
    return {title,route,card:()=>start!==undefined?'':`<a class="sl-card o6-card" href="#${route}">${logo}<strong>ОГЭ № 6 / Блок ${block+1} – ${title}</strong>${icon('arrow')}</a>`,
      page:()=>`<div data-lesson class="sl sixlab">${artStyle}<h1>${title}</h1>
        <div class="sixbar">${button('open','Содержание')}<progress max="1" aria-label="Положение в блоке"></progress><small></small></div>
        <section></section><dialog aria-label="Содержание">${button('close','Закрыть')}<nav></nav></dialog></div>`,
      mount:main=>mount(main,block,start)};
  }
  return {lessons:[lesson('',0),lesson('-math',1),lesson('-logic',0,4),lesson('-parameter',1,11),lesson('-final',1,two.length-3)]};
})();

