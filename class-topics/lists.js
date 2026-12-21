const listLesson = (() => {
  const title = 'Генераторы списков';
  const route = '/class/11/lessons/list-comprehensions';
  const back = '#/class/11/lessons/python';
  const tabs = ['Знакомство','Схема','Условие','Практика','Самопроверка'];
  const labels = ['Что записать?', 'Переменная цикла', 'Откуда взять?', 'Какие отобрать?'];
  const plain = ['a','i ** 2','i','range(1, 6)'];
  const filtered = ['a','i ** 2','i','range(1, 11)','i % 2 == 0'];
  const tasks = [
    ['a','i','i','range(10)'],
    ['a','2 ** i','i','range(1, 11)'],
    ['b','x * 3','x','a'],
    ['a','i','i','range(100, 1000)','i % 7 == 0'],
    ['b','abs(x)','x','a','x < 0'],
    ['a','i','i','range(1, n + 1)','n % i == 0']
  ];
  const errors = [
    ['for i in range(10) i ** 2','Перенесите i ** 2 в начало скобок.', ['a','i ** 2','i','range(10)']],
    ['i for i in range(10): if i > 5','Удалите двоеточие.', ['a','i','i','range(10)','i > 5']],
    ['a.append(i) for i in range(10)','Оставьте только аргумент i.', tasks[0]]
  ];
  const mark = (i,s,cls='') => `<mark data-part="${i}" class="${cls}">${s}</mark>`;
  function parts([,expr,x,seq,test]) {
    const p = [expr,'for '+x,'in '+seq];
    if(test) p.push('if '+test);
    return p;
  }
  function source(job, color=true, focus=-1) {
    const p = parts(job).map((s,i)=>color?mark(i,s,i===focus?'lc-focus':''):s);
    return `<pre>${job[0]} = []
${p[1]} ${p[2]}:
    ${p[3]?p[3]+':\n        ':''}${job[0]}.append(${p[0]})</pre>`;
  }
  function result(job, visible=[0,1,2,3]) {
    return `<pre class="lc-answer">${job[0]} = [${parts(job).map((s,i)=>(i===3?'<span class="lc-break"></span>':'')+mark(i,s,visible.includes(i)?'':'lc-hole')).join(' ')}]</pre>`;
  }
  function note(test) {
    const names = ['выражение','for элемент','in последовательность','if условие'].slice(0,test?4:3);
    return `<aside><strong>В тетрадь</strong><pre>[${names.map((s,i)=>mark(i,s)).join(' ')}]</pre>
      ${test?'Поставьте условие после последовательности. Удалите двоеточие после условия.':'Сначала запишите аргумент append(). Затем запишите заголовок цикла без двоеточия.'}
      ${result(test?filtered:plain)}</aside>`;
  }
  function card() {
    return `<a class="sl-card" href="#${route}"><svg class="sl-logo" viewBox="0 0 80 80" fill="none" stroke="#ffc080" stroke-width="5" aria-hidden="true">
      <path d="M22 14H11v52h11m36-52h11v52H58"/><path stroke="#d3bfff" d="M21 40h10"/><path stroke="#9acaff" d="M35 40h10"/><path stroke="#97e3ce" d="M49 40h10"/></svg><strong>${title}</strong>${icon('arrow')}</a>`;
  }
  function page() {
    return crumb([['11 класс','#/class/11'],['Python',back],['Урок']])+`
    <div class="sl lc" data-lesson><h1>${title}</h1>
    <div class="sl-tabs">${tabs.map((t,i)=>`<button data-lctab="${i}">${t}</button>`).join('')}</div>
    <section></section><div class="sl-row"><span data-prev></span><button class="lc-next"></button>
    <button data-reset aria-label="Начать заново" title="Начать заново">↻</button></div></div>`;
  }
  function mount(main) {
    const root = main.querySelector('.lc');
    const panel = root.querySelector('section');
    const next = root.querySelector('.lc-next');
    let tab=0, step=[0,0,0,0,0];
    const open = new Set();
    const placed = {1:[], 2:[]};
    let selected=null, drag=null;
    function select(i) {
      selected=i;
      panel.querySelectorAll('[data-piece]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.piece===i));
      panel.querySelector('[role=status]').textContent=i===null?'Выберите фрагмент.':'Укажите место в скобках.';
    }
    function place(i) {
      const status=panel.querySelector('[role=status]');
      if(selected===null) {status.textContent='Сначала выберите фрагмент кода.';return;}
      if(selected!==i) {
        status.textContent=['В начале запишите аргумент append().','Здесь нужен for с именем переменной.','Здесь укажите источник значений.','В конце запишите условие с if.'][i];
        panel.querySelector('[data-slot="'+i+'"]').classList.add('lc-miss');
        return;
      }
      placed[tab].push(i);
      step[tab]++;
      selected=null;
      render();
    }
    function stopDrag() {
      if(!drag) return;
      drag.ghost?.remove();
      drag.over?.classList.remove('lc-over');
      drag=null;
    }
    panel.addEventListener('pointerdown',e=>{
      const piece=e.target.closest('[data-piece]');
      if(!piece||!e.isPrimary||e.button!==0||drag) return;
      piece.setPointerCapture(e.pointerId);
      drag={piece,id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    function slotAt(e) {
      return document.elementFromPoint(e.clientX,e.clientY)?.closest('.lc [data-slot]');
    }
    panel.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId) return;
      if(!drag.ghost) {
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return;
        select(+drag.piece.dataset.piece);
        const ghost=document.createElement('mark');
        ghost.dataset.part=selected;
        ghost.textContent=drag.piece.textContent;
        ghost.className='lc-ghost';
        root.append(ghost);
        drag.ghost=ghost;
      }
      drag.ghost.style.left=e.clientX+'px';
      drag.ghost.style.top=e.clientY+'px';
      drag.over?.classList.remove('lc-over');
      drag.over=slotAt(e);
      drag.over?.classList.add('lc-over');
    });
    panel.addEventListener('pointerup',e=>{
      if(!drag||drag.id!==e.pointerId) return;
      const piece=drag.piece, moved=!!drag.ghost, target=slotAt(e);
      stopDrag();
      if(!moved) {
        const i=+piece.dataset.piece;
        select(selected===i?null:i);
        return;
      }
      if(target) place(+target.dataset.slot);
    });
    panel.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId) stopDrag();});
    function board(job,order) {
      const done=order.length===parts(job).length;
      const top=source(job,true,order.at(-1)).replace(/<mark data-part="(\d)" class="">(.*?)<\/mark>/g,
        (html,i,s)=>order.includes(+i)?html:`<button data-piece="${i}" data-part="${i}" aria-pressed="false">${s}</button>`);
      const slots=parts(job).map((s,i)=>order.includes(i)?mark(i,s):
        `<button data-slot="${i}" aria-label="Место ${i+1}">${i+1}</button>`);
      const bottom=done?result(job):`<pre class="lc-target">a = [${slots.join(' ')}]</pre>`;
      return `<h2>${done?'Генератор собран':'Соберите генератор списка'}</h2>
        ${done?'Запишите схему в тетрадь.':'Перетащите фрагменты в скобки. Или нажмите на фрагмент, затем на номер места.'}
        <div class="lc-map">${top}${bottom}<svg aria-hidden="true"></svg></div>
        <div role="status">${order.length?['Аргумент append() стоит первым.','После выражения стоит for с именем переменной.','После in указан диапазон.','Условие стоит в конце.'][order.at(-1)]:''}</div>`;
    }
    function draw() {
      const map=panel.querySelector('.lc-map');
      if(!map) return;
      const svg=map.querySelector('svg');
      const from=map.querySelector('.lc-focus');
      if(!from) return;
      const to=map.querySelector('pre+pre [data-part="'+from.dataset.part+'"]');
      if(!to) return;
      const box=map.getBoundingClientRect();
      const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
      const x=a.left+a.width/2-box.left, y=a.bottom-box.top+3;
      const u=b.left+b.width/2-box.left, v=b.top-box.top-5;
      const c=getComputedStyle(from).color;
      const gap=map.querySelector('pre').offsetHeight+14;
      const path=from.dataset.part==='0'
        ? `M${x} ${y} C${x} ${gap},${u} ${gap},${u} ${v}`
        : `M${x} ${y} V${y+2} H6 V${gap} H${u} V${v}`;
      const wrapped = b.top > map.querySelector("pre+pre").getBoundingClientRect().top + parseFloat(getComputedStyle(to.parentElement).lineHeight)*1.25;
      const line = wrapped ? `M${x} ${y} v2 H6 V${gap} H11 V${v+5+b.height/2} H${b.left-box.left-4}` : path;
      const tip = wrapped ? `M${b.left-box.left-10} ${v+b.height/2}l8 5 -8 5` : `M${u-6} ${v-9}l6 10 6-10`;
      svg.innerHTML=`<path d="${line}" stroke="${c}" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="${tip}" fill="${c}"/>`;
    }
    new ResizeObserver(draw).observe(panel);
    function render() {
      stopDrag(); selected=null;
      root.append(next.parentElement);
      root.querySelectorAll('[data-lctab]').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
      const n=step[tab], test=tab===2;
      let end=0;
      if(!tab) {
        panel.innerHTML=`<h2>Сравните два способа</h2>Генератор списка создаёт список за одно выражение. Найдите одинаковые фрагменты.
          ${source(plain)}${result(plain)}<b>Результат в обоих случаях</b><pre>[1, 4, 9, 16, 25]</pre>`;
      } else if(tab<3) {
        const job=test?filtered:plain;
        const order=placed[tab];
        end=parts(job).length;
        panel.innerHTML=`${board(job,order)}
          <div class="lc-key">${order.slice(0,n).sort().map(i=>mark(i,labels[i])).join('')}</div>
          ${n===end?note(test):''}
          ${test&&n===end?'<h3>Порядок выполнения</h3>Для каждого числа от 1 до 10 проверьте условие. Если число чётное, запишите его квадрат.<pre>[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n→ [2, 4, 6, 8, 10]\n→ [4, 16, 36, 64, 100]</pre>':''}`;
        draw();
      } else {
        const practice=tab===3, jobs=practice?tasks:errors;
        end=jobs.length-1;
        const key=tab+'-'+n, shown=open.has(key), job=jobs[n];
        const wrong=practice?'':job[0];
        const bad=['i ** 2',':','a.append(i)'][n];
        if(!panel.querySelector('[data-work]')) panel.innerHTML=(practice?
          `<details class="lesson-notes"><summary>Весь конспект для тетради</summary>${note(false)}${note(true)}</details>`:'')+'<div data-work></div>';
        panel.querySelector('[data-work]').innerHTML=`<h2>${practice?'Замените цикл генератором списка.':'Найдите и исправьте ошибку.'}</h2>
          Запишите ответ в тетрадь.
          <div class="sl-row">${jobs.map((_,i)=>`<button data-num="${i}" aria-pressed="${n===i}">${i+1}</button>`).join('')}</div>
          ${practice?source(job,n<2):'<pre>a = ['+(shown?wrong.replace(bad,mark(4,bad)):wrong)+']</pre>'}
          <button data-show aria-expanded="${shown}">${shown?'Скрыть ответ':practice?'Показать ответ':'Проверить'}</button>
          ${shown?(practice?'':'<p>'+job[1]+'</p>')+result(practice?job:job[2]):''}`;
      }
      root.querySelector('[data-prev]').innerHTML=tab>0&&tab<3&&n?'<button data-undo>Шаг назад</button>':'';
      next.textContent=n<end?(tab<3?'Показать шаг':'Следующее задание'):tabs[tab+1]||'К урокам темы';
      const controls=next.parentElement;
      const notes=panel.querySelector('.lc-map ~ aside');
      if(notes) notes.before(controls);
      else root.append(controls);
      next.onclick=()=>{if(n<end) {
        if(placed[tab]) placed[tab].push([1,2,3,0].find(i=>i<end&&!placed[tab].includes(i)));
        step[tab]++;
      } else if(tab<4) go(tab+1); else location.hash=back; render();};
    }
    function go(i){root.append(next.parentElement);tab=i;panel.innerHTML='';}
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b) return;
      const d=b.dataset;
      if('piece' in d) {
        if(!e.detail) select(selected===+d.piece?null:+d.piece);
        return;
      }
      if('slot' in d) return place(+d.slot);
      if('lctab' in d) go(+d.lctab);
      else if('undo' in d) {placed[tab].pop();step[tab]--;}
      else if('num' in d) step[tab]=+d.num;
      else if('show' in d) {
        const key=tab+'-'+step[tab];
        if(open.has(key)) open.delete(key); else open.add(key);
      } else if('reset' in d) {placed[1]=[];placed[2]=[];open.clear();step.fill(0);go(0);}
      else return;
      render();
    });
    render();
  }
  return {title,route,card,page,mount};
})();
