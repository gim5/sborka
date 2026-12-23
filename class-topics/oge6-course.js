const ogeSixCourse = (() => {
  const {one,two,logo,back} = ogeSix;
  const base = '/class/9/lessons/oge6';
  const bank = '#/oge/sections/6';
  const titles = ['Ветвление и логика','Вычисления и параметр A'];
  const button = (cmd,label,cls='') => `<button type="button" class="${cls}" data-cmd="${cmd}">${label}</button>`;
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
      3:['Частное и остаток','Разложи точки по три. Меняй число точек и следи за последней группой.','s = 3 · div(s, 3) + mod(s, 3)','', 'div – число полных групп. mod – сколько точек осталось. Остаток всегда меньше делителя.','Сколько точек останется, если 14 точек разбить на группы по четыре?',2,'Три полные группы займут 12 точек.'],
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
    let id=start??d.page??(d.i===0?'warm':d.i===two.length?'end':d.i);
    if(!main.includes(id)&&!extra.includes(id))id='warm';
    const save=()=>{d.page=id;d.i=typeof id==='number'?id:id==='end'?two.length:0;
      try{storage.setItem(key,JSON.stringify(d));}catch{}};
    const title=k=>models[k]?.[0]||two[k]?.title||'Итоги';
    const tasks=main.filter(k=>two[k]?.question);
    const ok=k=>!!d.answers[k]?.ok;
    const num=x=>String(x).replace('-','−');
    function graph(v){
      if(id===3){
        const q=Math.floor(v/3),r=v%3;
        return '<div class="groups" aria-hidden="true">'+Array.from({length:q},()=>'<span>● ● ●</span>').join('')+
          (r?'<em>'+('● '.repeat(r))+'</em>':'')+'</div><strong>'+v+' = 3 · '+q+' + '+r+'</strong><div>div('+v+', 3) = '+q+'　 mod('+v+', 3) = '+r+'</div>';
      }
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
      const q=two[id],m=models[id],st=d.answers[id]??={marks:[],value:'',tries:0};

      const section=more?'Доп':i<7?'Вычисления':i<12?'Параметр A':id==='end'?'Итоги':'Самостоятельно';
      root.querySelector('small').textContent=section+'　'+(i+1)+' / '+list.length;
      root.querySelector('progress').value=(i+1)/list.length;
      const entry=k=>button(k,(ok(k)?'✓　':'')+title(k),k===id?'current':'');
      menu.querySelector('nav').innerHTML=main.map((k,j)=>({0:'<strong>Вычисления</strong>',7:'<strong>Параметр A</strong>',12:'<strong>Самостоятельно</strong>'}[j]||'')+entry(k)).join('')+
        '<strong>Доп</strong>'+extra.map(entry).join('')+'<a href="#'+base+'">'+titles[0]+'</a><a href="'+bank+'">Банк № 6</a><a href="'+back+'">К урокам темы</a>';
      const prev=i?button(list[i-1],'← Назад'):more?button('end','← Итоги'):'<a href="'+back+'">← К теме</a>';
      const next=list[i+1]??'end';
      const forward=button(next,next==='end'?'Итоги →':'Далее →','primary');
      const heading='<h2 tabindex="-1">'+title(id)+'</h2>';
      if(id==='end'){
        const pending=tasks.filter(k=>!ok(k)),retry=tasks.filter(k=>ok(k)&&d.answers[k].tries>1);
        area.innerHTML=heading+'<p>Основные задачи – '+tasks.filter(ok).length+' из '+tasks.length+'. Самостоятельно – '+[20,21,22].filter(ok).length+' из 3.</p>'+
          [['Разминка и примеры',main.filter(k=>models[k]&&!ok(k))],['Осталось решить',pending],['Повтори после ошибок',retry],['Доп',extra]].map(([label,ids])=>ids.length?'<h3>'+label+'</h3><div class="review">'+ids.map(entry).join('')+'</div>':'').join('')+
          '<footer>'+prev+'<a href="'+bank+'">Банк № 6 →</a></footer>';
        return save();
      }
      if(!m&&q.rule){
        area.innerHTML=heading+'<div class="sixcols"><div>'+q.rule+'<aside>'+q.conclusion+'</aside></div><pre>'+safe(q.steps.join('\n'))+'</pre></div><footer>'+prev+forward+'</footer>';
        return save();
      }
      let left,right;
      if(m){
        const range=id===3?[0,20,17]:axes[id];
        left='<div><p>'+m[1]+'</p><div class="formula">'+safe(m[2])+'</div><p>'+m[4]+'</p></div>';
        if(range){
          const v=st.slider??range[2],label=id===0?'x':id===3?'s':'A';
          const rows=filters[id]?.map((pair,j)=>'<span>'+pair+' → '+(j<(id===13?1:2)?id===13?'ДА':'НЕТ':(id===13?'t = '+pair.split('; ')[1]:'s = '+pair.split('; ')[0]))+'</span>').join('');
          right='<div class="model">'+(rows?'<div class="filter">'+rows+'</div>':'')+
            '<div class="drawing">'+graph(v)+'</div><label>'+label+' = <output>'+num(v)+'</output><input type="range" min="'+range[0]+'" max="'+range[1]+'" value="'+v+'" aria-label="'+label+'"></label></div>';
        }else right='<div class="model"><strong>'+safe(m[3])+'</strong><p>'+(id==='warm'?'7 > 6　 и　 3 < 5':'(4; 9) → 9 + 2 ≠ 4')+'</p></div>';
      }else{
        left='<div><p>'+q.question+'</p>'+program(q)+'</div>';
        right='<div><p>'+(q.matches?'Можно отметить пары для подсчёта.':id===12?'Запиши в тетради первые числа по возрастанию. Здесь все пары зависят от A.':'Можно отметить пары, для которых ответ зависит от A.')+'</p><div class="sixpairs">'+
          q.pairs.map(([s,t],j)=>'<button type="button" data-pair="'+j+'" aria-pressed="'+st.marks.includes(j)+'" '+(st.ok?'disabled':'')+'><span>'+(j+1)+'</span>('+num(s)+'; '+num(t)+')</button>').join('')+'</div>'+
          (q.reason?'<p>Во всех запусках A одинаково.</p>':'')+'</div>';
      }
      area.innerHTML='<form>'+heading+'<div class="sixcols">'+left+right+'</div>'+
        (m?'<p>'+m[5]+'</p>':'')+'<label>Ответ <input name="answer" inputmode="numeric" autocomplete="off" '+(st.ok?'readonly':'')+'></label> <span role="status"></span>'+
        (q?.extra?'<details><summary>Доп</summary>'+safe(q.extra[0])+'<details><summary>Сверить</summary>'+q.extra[1]+'</details></details>':'')+
        '<footer>'+prev+(st.ok?forward:button(next,'Пропустить')+'<button class="primary">Проверить</button>')+'</footer></form>';
      const form=area.querySelector('form'),input=form.elements.answer,status=form.querySelector('[role=status]');
      input.value=st.value;
      const explanation={warm:'7 > 6 верно, а 5 < 5 ложно. Вся связка И ложна.',3:'14 = 4 · 3 + 2. Остаток равен 2.',9:'9 = 4 · 2 + 1. Второе сравнение верно.',0:'|1 − 6| = 5. При строгом сравнении 5 не подходит.',11:'При A = 5 исключаем 5. При A = 8 теряем 8. Значит, 5 ≤ A < 8.',13:'5 ≤ A < 8. Наибольшее целое – 7.',15:'1 ≤ A < 6. Подходят 1, 2, 3, 4 и 5.'};
      status.textContent=st.ok?'Верно. '+(explanation[id]||q?.reason||(q?.matches?'Подходят пары № '+q.matches.flatMap((b,j)=>b?[j+1]:[]).join(', ')+'.':'')):'';
      status.classList.toggle('correct',!!st.ok);
      const slider=form.querySelector('[type=range]');
      if(slider)slider.oninput=()=>{
        st.slider=Number(slider.value);
        form.querySelector('output').textContent=num(st.slider);
        form.querySelector('.drawing').innerHTML=graph(st.slider);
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
        const errors=st.marks.length?matches.flatMap((b,j)=>b!==st.marks.includes(j)?[j+1]:[]):[];
        st.tries++;
        st.ok=!errors.length&&Number(val)===expected;
        save();
        if(!m)hub?.record('six','block2:'+id,val,st.ok);
        if(st.ok){render();area.querySelector('.primary').focus({preventScroll:true});return;}
        const hints={1:'Сначала найди 3 · t. При расстоянии ровно 6 условие ложно.',4:'Остаток меньше 4. При s < 4 он равен s.',12:'Нужен максимум. Проверь, останутся ли два числа строго справа от границы.',14:'Выпиши t при s ≤ 5. Посчитай все целые границы, включая наименьшую.',20:'Для И проверь оба сравнения в каждой паре.',21:'Сначала исключи пары с t ≥ 5. На самой границе s > A ложно.',22:'Оставь пары с s ≤ 6. Прибавь 2 к каждому t и проверь границы для трёх НЕТ.'};
        status.textContent=errors.length?'Проверь выбор пар № '+errors.join(', ')+'. '+(q.matches?'Учитывай, какой вывод требуется.':'Оставь только зависящие от A пары.'):
          m?m[7]:hints[id]||q.hint;
        input.select();
      };
      save();
    }
    function go(k){
      id=k;menu.close();render();root.scrollIntoView({block:'start'});
      area.querySelector('h2').focus({preventScroll:true});
    }
    root.onclick=e=>{
      const c=e.target.closest('[data-cmd]')?.dataset.cmd;
      if(c==='open')menu.showModal();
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
    const pages=one, key='six:blocks:v1:'+block;
    const storage=hub?.active?hub.storage:sessionStorage;
    let data={i:0,answers:{}};
    try { data=JSON.parse(storage.getItem(key)) || data; } catch {}
    if(start!==undefined) data.i=start;
    function save(){
      try {storage.setItem(key,JSON.stringify(data));} catch {}
    }
    function go(i){
      data.i=i;
      menu.close();
      render();
      root.scrollIntoView({block:'start'});
      area.querySelector('h2').focus({preventScroll:true});
    }
    const taskIds=pages.flatMap((q,i)=>q.question?[i]:[]);
    function render(){
      const i=data.i,q=pages[i],n=pages.length;
      const done=taskIds.filter(j=>data.answers[j]?.ok);
      const pending=taskIds.filter(j=>!data.answers[j]?.ok);
      const state=data.answers[i]??={marks:[],value:'',tries:0};
      const final=i>=n-3;
      root.querySelector('progress').value=(i+1)/(n+1);
      root.querySelector('small').textContent=(i+1)+' / '+(n+1);
      menu.querySelector('nav').innerHTML=pages.map((p,j)=>button(j,(data.answers[j]?.ok?'✓ ':'')+(j+1)+'　'+p.title,j===i?'current':'')).join('')+
        button(n,'Итоги')+`<a href="#${base+(block?'':'-math')}">${titles[1-block]}</a><a href="${bank}">Банк № 6</a><a href="${back}">К урокам темы</a>`;
      const prev=i?button('back','← Назад'):`<a href="${back}">← К теме</a>`;
      const next=button('next',i===n-1?'Итоги →':'Далее →','primary');
      if(!q){
        const mistakes=done.filter(j=>data.answers[j].tries>1);
        area.innerHTML=`<h2 tabindex="-1">Решено ${done.length} из ${taskIds.length}</h2>
          <p>С первой попытки – ${done.length-mistakes.length}. Самостоятельно – ${done.filter(j=>j>=n-3).length} из 3.</p>
          ${pending.length?'<p>Осталось решить</p>'+pending.map(j=>button(j,pages[j].title)).join(' '):''}
          ${mistakes.length?'<p>Повтори приёмы</p>'+mistakes.map(j=>button(j,pages[j].title)).join(' '):''}
          <footer>${prev}<a class="primary" href="${block?bank:'#'+base+'-math'}">${block?'Банк № 6':titles[1]} →</a></footer>`;
      } else if(q.rule){
        area.innerHTML=`<h2 tabindex="-1">${q.title}</h2><div class="sixcols"><div><p>${q.rule}</p><aside>${q.conclusion}</aside></div>
          <pre>${q.steps.map((line,j)=>j===q.steps.length-1?'<b>'+safe(line)+'</b>':safe(line)).join('\n')}</pre></div><footer>${prev}${next}</footer>`;
      } else {
        const reason=q.reason||'Подходят пары '+(q.matches.flatMap((v,j)=>v?[j+1]:[]).join(', ')||'– ни одной')+'.';
        area.innerHTML=`<form><h2 tabindex="-1">${q.question}</h2><div class="sixcols"><div>${program(q)}
          ${q.reason?'<p>A одинаково для всех запусков.</p>':''}</div>
          <div><div class="sixpairs" aria-label="Пары чисел">${q.pairs.map(([s,t],j)=>
            `<button type="button" data-pair="${j}" aria-pressed="${state.marks.includes(j)}" aria-label="Пара ${j+1} (${s}, ${t})"><span>${j+1}</span>(${s}; ${t})</button>`).join('')}</div>
          <label>Ответ <input name="answer" autocomplete="off" inputmode="numeric" value="${safe(state.value)}" ${state.ok?'readonly':''}></label>
          <div role="status">${state.ok?'<b>Верно.</b> '+safe(reason):state.error||''}</div>
          ${q.extra?`<aside><strong>Доп</strong> ${safe(q.extra[0])}${state.ok?'<br>Ответ – '+q.extra[1]:''}</aside>`:''}</div></div>
          <footer>${prev}${state.ok?next:button('next','Пропустить')+'<button class="primary">Проверить</button>'}</footer></form>`;
        const form=area.querySelector('form'),input=form.elements.answer;
        input.oninput=()=>{
          state.value=input.value;
          state.error='';
          area.querySelector('[role=status]').textContent='';
          save();
        };
        form.onsubmit=e=>{
          e.preventDefault();
          if(state.ok) return go(i+1);
          const val=state.value.trim().replace('−','-');
          if(!/^-?\d+$/.test(val)){
            area.querySelector('[role=status]').textContent='Введи целое число.';
            return input.focus();
          }
          state.tries++;
          state.ok=Number(val)===q.answer;
          state.error=state.ok?'':'Пока неверно. '+(final?'Проверь решение.':q.hint);
          save();
          hub?.record('six','block'+(block+1)+':'+i,val,state.ok);
          render();
          area.querySelector(state.ok?'.primary':'input').focus({preventScroll:true});
        };
      }
      save();
    }
    root.onclick=e=>{
      const el=e.target.closest('button');
      if(!el)return;
      if(el.hasAttribute('data-pair')){
        const j=Number(el.dataset.pair),marks=data.answers[data.i].marks;
        if(marks.includes(j)) marks.splice(marks.indexOf(j),1);
        else marks.push(j);
        el.setAttribute('aria-pressed',marks.includes(j));
        save();
        return;
      }
      const c=el.dataset.cmd;
      if(c==='open')menu.showModal();
      else if(c==='close')menu.close();
      else if(c)go(c==='next'?data.i+1:c==='back'?data.i-1:Number(c));
    };
    render();
  }
  function lesson(suffix,block,start){
    const title=titles[block],route=base+suffix;
    return {title,route,card:()=>start!==undefined?'':`<a class="sl-card o6-card" href="#${route}">${logo}<strong>ОГЭ № 6 / Блок ${block+1} – ${title}</strong>${icon('arrow')}</a>`,
      page:()=>`<div data-lesson class="sl sixlab"><h1>${title}</h1>
        <div class="sixbar">${button('open','Содержание')}<progress max="1" aria-label="Положение в блоке"></progress><small></small></div>
        <section></section><dialog aria-label="Содержание">${button('close','Закрыть')}<nav></nav></dialog></div>`,
      mount:main=>mount(main,block,start)};
  }
  return {lessons:[lesson('',0),lesson('-math',1),lesson('-logic',0,4),lesson('-parameter',1,11),lesson('-final',1,two.length-3)]};
})();

