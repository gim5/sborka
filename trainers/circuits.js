const circuitLab = (() => {
  const ops = {
    'И': ['∧', (a,b)=>a&b, 'Оба входа равны 1'],
    'ИЛИ': ['∨', (a,b)=>a|b, 'Хотя бы один вход равен 1'],
    'НЕ': ['¬', a=>1-a, 'Меняет 0 на 1 и 1 на 0'],
    'XOR': ['⊕', (a,b)=>a^b, 'Входы различаются']
  };
  const tasks = [
    ['Мастерская','',null],
    ['Два ключа','Лампа горит, только когда оба ключа включены.', (a,b)=>a&b],
    ['Два звонка','Сигнал есть, если нажата хотя бы одна кнопка.',(a,b)=>a|b],
    ['Блокировка','A включает свет. Если B включён, свет всегда выключен.',(a,b)=>a&(1-b)],
    ['Один из двух','Включён ровно один ключ. Соберите схему без XOR.',(a,b)=>a^b],
    ['Сигнализация','C включает охрану. При включённой охране срабатывает любой из датчиков A и B.',(a,b,c)=>c&(a|b)]
  ];
  const letters='ABCD';
  const blank=()=>({bits:[1,0,0,0],count:2,gates:[],lamp:null,done:false});
  const gate=(type,slot,inputs=Array(type==='НЕ'?1:2).fill(null))=>({type,slot,inputs});
  const initial=i=>{
    const s=blank();
    if(i===0){s.gates=[gate('НЕ',2,['B']),gate('И',1,['A',0])];s.lamp=1;}
    if(i===5)s.count=3;
    return s;
  };
  function evaluate(s,bits){
    const memo=new Map();
    function value(id){
      if(id===null)return null;
      if(typeof id==='string')return bits[letters.indexOf(id)];
      if(!memo.has(id)){
        const g=s.gates[id],args=g.inputs.map(value);
        memo.set(id,args.includes(null)?null:ops[g.type][1](...args));
      }
      return memo.get(id);
    }
    return {out:value(s.lamp),value};
  }
  function depends(s,id,target,seen=new Set()){
    if(id===target)return true;
    if(typeof id!=='number'||seen.has(id))return false;
    seen.add(id);
    return s.gates[id].inputs.some(x=>depends(s,x,target,seen));
  }
  function valid(s,i){
    if(!Array.isArray(s?.gates)||s.gates.length>16||!Number.isInteger(s.count)||s.count<2||s.count>4||
      (i&&s.count!==initial(i).count)||!Array.isArray(s.bits)||s.bits.length!==4||!s.bits.every(b=>b===0||b===1))return false;
    const source=x=>x===null||(Number.isInteger(x)&&x>=0&&x<s.gates.length)||[...letters.slice(0,s.count)].includes(x);
    return source(s.lamp)&&s.gates.every(g=>g&&Object.hasOwn(ops,g.type)&&!(i===4&&g.type==='XOR')&&
      Number.isInteger(g.slot)&&g.slot>=0&&g.slot<16&&Array.isArray(g.inputs)&&g.inputs.length===(g.type==='НЕ'?1:2)&&g.inputs.every(source))&&
      new Set(s.gates.map(g=>g.slot)).size===s.gates.length&&s.gates.every((g,k)=>!g.inputs.some(x=>depends(s,x,k)));
  }
  function mount(root,lesson=null){
    // A lesson owns one independent board and its navigation.
    const pitch=lesson?86:144,pad=lesson?6:24;
    const symbols={'И':'&amp;','ИЛИ':'1','НЕ':'1','XOR':'=1'};
    const label=t=>lesson&&t==='XOR'?'Искл. ИЛИ':t;
    const key='sborka.circuits.v1',states=tasks.map((_,i)=>initial(i));
    let level=0,source=null,selected=null,undo=[],feedback='';
    if(lesson){
      level=lesson.level;
      if(valid(lesson.board,level))states[level]=lesson.board;
    }else try{
      const data=JSON.parse(localStorage.getItem(key));
      states.forEach((s,i)=>{if(valid(data?.states?.[i],i))states[i]=data.states[i];});
      if(Number.isInteger(data?.level)&&tasks[data.level])level=data.level;
    }catch{}
    const current=()=>states[level];
    const record=()=>{
      undo.push(JSON.stringify(current()));
      if(undo.length>60)undo.shift();
      current().done=false;
    };
    function rows(){
      const s=current(),target=lesson?.target||tasks[level][2];
      return Array.from({length:2**s.count},(_,i)=>{
        const bits=[...i.toString(2).padStart(s.count,'0')].map(Number);
        return {bits,out:evaluate(s,bits).out,goal:target?.(...bits)};
      });
    }
    const show=x=>x===null?'–':x;
    const pin=(id,value,y=0)=>`<button class="cl-out cl-v${value} ${source===id?'cl-pick':''}" data-source="${id}" style="top:calc(50% + ${y}px)" aria-label="Выход ${typeof id==='string'?id:'элемента '+(id+1)}">${show(value)}</button>`;
    const socket=(id,k,value,y)=>`<button data-in="${id}:${k}" class="cl-in cl-v${value}" style="top:calc(50% + ${y}px)" aria-label="Вход ${k+1} ${id==='F'?'лампы':'элемента '+(id+1)}">${value===null?'+':value}</button>`;
    function board(){
      const s=current(),live=evaluate(s,s.bits),inputs=[...letters.slice(0,s.count)];
      const total=Math.max(s.count,2,...s.gates.map(g=>1+Math.floor(g.slot/2)));
      const height=total*pitch+2*pad,first=pad+pitch/2;
      const slotPos=n=>[n%2?63:37,first+pitch*Math.floor(n/2)];
      const pos=id=>typeof id==='number'?slotPos(s.gates[id].slot):[11,first+pitch*letters.indexOf(id)];
      const at=([x,y])=>`left:${x}%;top:${y}px`;
      const lamp=[89,Math.min(height/2,240)],lines=[];
      const offset=(g,k)=>g.inputs.length===1?0:(k?1:-1)*(lesson?17:23);
      const nets=new Map();
      // В режиме урока один источник образует общую шину с точками ветвления.
      function lessonWires(){
        const used=[];
        function channel(start,lo,hi){
          const xs=[4,5.4,6.8,8.2,3,9].map(n=>start+n);
          const x=xs.find(x=>!used.some(t=>Math.abs(t.x-x)<1 && t.lo<=hi+4 && t.hi>=lo-4))??xs[0];
          used.push({x,lo,hi});
          return x;
        }
        for(const [src,targets] of nets){
          const [u,v]=pos(src),a=u+7;
          // У трёх столбцов свои дорожки в зазорах между рядами.
          const lane=v+(u===11?-43:u===37?-35:35);
          const ends=targets.map(([b,y])=>b===a+12?y:lane);
          const lo=Math.min(v,...ends),hi=Math.max(v,...ends),x=channel(a,lo,hi);
          const paths=[`M${a} ${v}H${x}M${x} ${lo}V${hi}`],points=[];
          for(const y of new Set([v,...ends]))if(y>lo&&y<hi)points.push([x,y]);
          const joins=[];
          targets.forEach(([b,y],i)=>{
            if(ends[i]===y)paths.push(`M${x} ${y}H${b}`);
            else{
              const z=channel(b-12,Math.min(lane,y),Math.max(lane,y));
              joins.push(z);
              paths.push(`M${x} ${lane}H${z}V${y}H${b}`);
            }
          });
          if(joins.length){
            const l=Math.min(x,...joins),r=Math.max(x,...joins);
            for(const z of joins)if(z>l&&z<r)points.push([z,lane]);
          }
          const path=paths.join(''),val=live.value(src);
          lines.push(`<g class="cl-v${val}" opacity="${source===null||source===src?1:0.2}">
            <path d="${path}" vector-effect="non-scaling-stroke" style="stroke:#162e36;stroke-width:7"/>
            <path d="${path}" vector-effect="non-scaling-stroke" style="stroke-width:3.5"/>
            ${points.map(([x,y])=>`<path d="M${x} ${y}h0.01" vector-effect="non-scaling-stroke" style="stroke-linecap:round;stroke-width:10"/>`).join('')}</g>`);
        }
      }
      function wire(src,[x,y],dy=0){
        if(src===null)return;
        const [u,v]=pos(src),a=u+7,b=x-7,end=y+dy;
        if(lesson){
          if(!nets.has(src))nets.set(src,[]);
          nets.get(src).push([b,end]);
          return;
        }
        // Соседние разъёмы соединяем напрямую. Длинные провода идут между рядами.
        const blocked=s.gates.some((g,i)=>{
          const [cx,cy]=pos(i);
          return cx>a&&cx<b&&cy>=Math.min(v,end)-56&&cy<=Math.max(v,end)+56;
        });
        let d;
        if(a<b&&!blocked){
          d=`M${a} ${v} C${(a+b)/2} ${v} ${(a+b)/2} ${end} ${b} ${end}`;
        }else{
          const lane=v+(v>end+40?-1:v<end-40?1:dy<=0?-1:1)*(a<b?62:68);
          const start=a+(a<b?4:8),finish=b-(a<b?4:8);
          d=`M${a} ${v} H${start} V${lane} H${finish} V${end} H${b}`;
        }
        const active=source===null||source===src;
        lines.push(`<g opacity="${active?1:0.22}"><path d="${d}" vector-effect="non-scaling-stroke" style="stroke:#162e36;stroke-width:9"/><path d="${d}" class="cl-v${live.value(src)}" vector-effect="non-scaling-stroke"/></g>`);
      }
      s.gates.forEach((g,i)=>g.inputs.forEach((src,k)=>wire(src,pos(i),offset(g,k))));
      wire(s.lamp,lamp);
      if(lesson)lessonWires();
      return `<div class="cl-board" style="height:${height}px">
        <svg viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>
        ${inputs.map((id,i)=>`<div class="cl-unit cl-switch" style="${at(pos(id))}"><button data-bit="${i}" aria-pressed="${!!s.bits[i]}">${id}<i></i></button>${pin(id,s.bits[i])}</div>`).join('')}
        ${s.gates.map((g,i)=>`<div class="cl-unit cl-chip ${selected===i?'cl-selected':''}" style="${at(pos(i))}">
          <button data-gate="${i}" aria-pressed="${selected===i}" aria-label="${label(g.type)} – элемент ${i+1}" data-kind="${g.type}">${lesson?'<b>'+symbols[g.type]+'</b>':'<b>'+g.type+'</b><small>'+ops[g.type][0]+'</small>'}</button>
          ${g.inputs.map((src,k)=>socket(i,k,live.value(src),offset(g,k))).join('')}${pin(i,live.value(i))}</div>`).join('')}
        <div class="cl-unit cl-bulb cl-v${live.out}" style="${at(lamp)}">${socket('F',0,live.out,0)}
          <svg viewBox="0 0 80 96" aria-hidden="true"><path d="M27 67C27 56 10 54 10 32a30 30 0 0160 0C70 54 53 56 53 67Z" fill="currentColor"/><path d="M35 67L27 34l13 9 13-9-8 33M19 30q2-12 14-17" fill="none" stroke="#fff9ce"/><path fill="#aac0bb" d="M27 67H53V84L45 92H35L27 84Z"/><path d="M26 74H54M26 81H54"/></svg>
          <b>F = ${show(live.out)}</b></div></div>`;
    }
    function draw(){
      const s=current(),view=root.querySelector('.cl-viewport');
      const scroll=view?.scrollTop||0,left=view?.scrollLeft||0;
      if(lesson)lesson.save(s);
      else try{localStorage.setItem(key,JSON.stringify({states,level}));}catch{}
      const hint=source!==null?'Теперь нажмите вход слева у элемента или лампы.':selected!==null?
        ops[s.gates[selected].type][2]+'. Выберите место на плате для переноса.':'Нажмите выход справа, затем вход слева. Чтобы снять провод, нажмите занятый вход.';
      const table=rows();
      root.innerHTML=(lesson?'':`<div class="cl-head"><img src="trainers/circuits.webp" alt=""><h1>Конструктор логических схем</h1>
        <button data-act="full" title="На весь экран" aria-label="Полноэкранный режим">⛶</button></div>
        <div class="cl-tabs">${tasks.map(([name],i)=>`<button data-level="${i}" aria-pressed="${i===level}">${states[i].done?'✓ ':''}${name}</button>`).join('')}</div>
        ${level?`<p class="cl-task">${tasks[level][1]}</p>`:''}`)+`
        <div class="cl-layout"><div class="cl-work">
        <div class="cl-tools">${Object.keys(ops).filter(t=>level!==4||t!=='XOR').map(t=>`<button data-add="${t}" title="${ops[t][2]}">+ ${label(t)}</button>`).join('')}
        ${!level?`<select aria-label="Количество входов">${[2,3,4].map(n=>`<option value="${n}" ${n===s.count?'selected':''}>${n} входа</option>`).join('')}</select>`:''}
        <button data-act="undo" aria-label="Отменить действие" title="Отменить" ${undo.length?'':'disabled'}>↶</button>
        <button data-act="remove" ${selected===null?'disabled':''}>Удалить</button>
        <button data-act="clear">Очистить</button></div>
        <div class="cl-viewport">${board()}</div><div class="cl-tip" role="status">${feedback||hint}</div></div>
        <aside><h2>Таблица истинности</h2>
        <table><thead><tr>${[...letters.slice(0,s.count),'F',...(level?['Цель']:[])].map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${table.map(({bits,out,goal},i)=>`<tr data-row="${i}" ${lesson?'tabindex="0"':''} class="${bits.every((b,k)=>s.bits[k]===b)?'cl-current':''}">
        ${bits.map(b=>`<td>${b}</td>`).join('')}<td class="cl-v${out}"><b>${show(out)}</b></td>${level?`<td>${goal}</td>`:''}</tr>`).join('')}</tbody></table>
        ${lesson?'':level?`<button data-act="check" class="cl-check">${s.done?'✓ Решено':'Проверить схему'}</button>`:'<p>Нажмите строку, чтобы выставить значения на входах.</p><button data-act="example">Вернуть пример</button>'}
        </aside></div>`;
      root.querySelector('.cl-viewport').scrollTop=scroll;
      root.querySelector('.cl-viewport').scrollLeft=left;
    }
    function remap(fn){
      const s=current();
      s.lamp=fn(s.lamp);
      s.gates.forEach(g=>g.inputs=g.inputs.map(fn));
    }
    function resetPick(){selected=null;source=null;}
    root.onchange=e=>{
      if(!e.target.matches('select'))return;
      record();resetPick();feedback='';
      current().count=Number(e.target.value);
      remap(x=>typeof x==='string'&&letters.indexOf(x)>=current().count?null:x);
      draw();
    };
    function check(){
      const s=current();
      resetPick();
      const fail=rows().find(r=>r.out!==r.goal);
      s.done=!fail;
      if(!fail)feedback='Верно! Схема работает на всех наборах входных данных.';
      else if(fail.out===null)feedback='Подключите лампу и все входы элементов, от которых она зависит.';
      else{
        fail.bits.forEach((b,i)=>s.bits[i]=b);
        feedback='На выделенной строке F = '+fail.out+', а нужно '+fail.goal+'.';
      }
    }
    if(lesson)root.onkeydown=e=>{
      if(e.target.matches('[data-row]')&&['Enter',' '].includes(e.key)){
        e.preventDefault();e.target.click();
      }
    };
    root.onclick=e=>{
      const s=current(),el=e.target.closest('button,[data-row]');
      feedback='';
      if(!el){
        const field=e.target.closest('.cl-board');
        if(field&&selected!==null){
          const box=field.getBoundingClientRect();
          const slot=2*Math.min(7,Math.max(0,Math.floor((e.clientY-box.top-pad)/pitch)))+Number(e.clientX>box.left+box.width/2);
          const other=s.gates.find(g=>g.slot===slot);
          record();
          if(other)other.slot=s.gates[selected].slot;
          s.gates[selected].slot=slot;
        }
        if(field){resetPick();draw();}
        return;
      }
      const d=el.dataset;
      if(d.act==='full'){
        if(document.fullscreenElement)document.exitFullscreen();
        else root.requestFullscreen?.().catch(()=>{feedback='Полноэкранный режим недоступен.';draw();});
        return;
      }
      if('level' in d){
        if(level!==+d.level)undo=[];
        level=+d.level;resetPick();
      }else if('source' in d){
        const id=letters.includes(d.source)?d.source:+d.source;
        source=source===id?null:id;selected=null;
      }else if('gate' in d){
        selected=selected===+d.gate?null:+d.gate;source=null;
      }else if('in' in d){
        const [id,k]=d.in.split(':');
        if(id!=='F'&&depends(s,source,+id))feedback='Получится замкнутая цепь. Выберите другой выход.';
        else if(source===null&&(id==='F'?s.lamp:s.gates[id].inputs[k])===null)feedback='Сначала выберите выход справа.';
        else{
          record();
          if(id==='F')s.lamp=source;else s.gates[id].inputs[k]=source;
        }
        resetPick();
      }else if('bit' in d){
        s.bits[d.bit]^=1;resetPick();
      }else if('row' in d){
        rows()[+d.row].bits.forEach((v,i)=>s.bits[i]=v);resetPick();
      }else if('add' in d){
        resetPick();
        if(s.gates.length===16)feedback='На плате помещается 16 элементов. Удалите лишний.';
        else{
          record();
          let slot=0;
          while(s.gates.some(g=>g.slot===slot))slot++;
          s.gates.push(gate(d.add,slot));
          feedback=label(d.add)+' – '+ops[d.add][2].toLowerCase()+'. Подключите входы слева.';
        }
      }else if(d.act==='remove'&&selected!==null){
        record();s.gates.splice(selected,1);
        remap(x=>typeof x!=='number'?x:x===selected?null:x>selected?x-1:x);
        resetPick();
      }else if(d.act==='undo'&&undo.length){
        states[level]=JSON.parse(undo.pop());resetPick();
      }else if(d.act==='clear'||d.act==='example'){
        record();states[level]=d.act==='example'?initial(0):{...blank(),count:s.count};resetPick();
      }else if(d.act==='check'){
        check();
      }
      draw();
      if(d.add&&s.gates.length){
        const view=root.querySelector('.cl-viewport');
        view.scrollTop=Math.max(0,pitch*Math.floor(s.gates.at(-1).slot/2)-(lesson?pad:90));
      }
      const attr=Object.keys(d)[0];
      root.querySelector(`[data-${attr}="${d[attr]}"]`)?.focus({preventScroll:true});
    };
    draw();
    if(lesson)return ()=>{
      check();draw();root.querySelector('.cl-tip').scrollIntoView({block:'nearest'});return current().done;
    };
  }
  return {mount};
})();
