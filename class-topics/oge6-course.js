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
  function mount(main,block,start) {
    const root=main.querySelector('.sixlab'), area=root.querySelector('section');
    const menu=root.querySelector('dialog'), hub=window.sborkaStudy;
    const pages=block?two:one, key='six:blocks:v1:'+block;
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
