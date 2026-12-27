const countPathsLesson = (() => {
  const title='Подсчёт количества путей в графе';
  const route='/class/9/lessons/count-paths', back='#/class/9/lessons/modeling';
  const card=()=>`<a class="sl-card" href="#${route}"><img class="sl-logo" alt="" src="class-art/count-paths.webp"><strong>${title}</strong>${icon('arrow')}</a>`;
  const kinds=['Теория','Разбор примера','Практика','Самостоятельная работа'];
  // Каждая пара цифр задаёт дугу. Индексы расположены в порядке вычислений.
  const small='01 02 12 13 23';
  const base='01 02 12 13 23 24 34 35 45';
  const fork='01 02 13 23 24 34 35 45';
  const upper='01 02 12 13 14 24 35 45';
  const lower='01 02 12 13 23 24 35 45';
  const steps=[
    ['start',0,'Сколько дорог ведёт к финишу?','Из А в Г можно идти через Б, через В или через обе вершины. Получается три пути. Выбери маршрут под рисунком и проследи за стрелками.','Два пути считаются разными, если отличаются последовательности их вершин. В этом уроке рассматриваем ориентированные графы без циклов.',small],
    ['seed',0,'Почему в начале стоит единица?','Мы уже в А. Чтобы оказаться здесь в начале пути, ничего делать не нужно. Этот единственный способ и отмечаем числом 1. В Б ведёт только одна стрелка из А, поэтому у Б тоже 1.','Рядом с вершиной записывают количество путей из начала в эту вершину. В начальной вершине ставят 1.',small],
    ['add',1,'Смотрим на последние стрелки','В город В можно прийти прямо из А или через Б. Это разные пути, ведь последний переход у них разный. В Г можно прийти из Б или из В. Разбери обе суммы на схеме.','Чтобы найти количество путей в вершину, складывают числа у всех вершин, из которых в неё ведёт стрелка.',small],
    ['first',2,'Один вход в Г','Впиши число путей из А в Г. Обрати внимание на направление стрелки между Б и В.',null,'01 02 12 23'],
    ['order',1,'В каком порядке считать?','Начни с А. Выбирай вершину только тогда, когда готовы все числа у входящих стрелок. Пройди расчёт до Е с помощью кнопки под схемой.','Если в вершину ведёт несколько стрелок, каждое слагаемое учитывают один раз. В недостижимой вершине ставят 0.',base],
    ['finish',2,'Продолжи расчёт','Числа у А, Б и В уже известны. Заполни оставшиеся поля по порядку. При вводе подсвечиваются входящие стрелки.',null,fork],
    ['whole',2,'Заполни весь граф','Вычисли число путей из А в каждую вершину. Запиши в тетради сумму для Е.',null,upper],
    ['error',2,'Исправь расчёт','Ученик пропустил одну стрелку при подсчёте путей в Г. Исправь число у Г и пересчитай все зависящие от него значения.',null,base],
    ['ban',1,'Через Б проезжать нельзя','Исключим Б и все связанные с ней дороги. Из А теперь можно попасть только в В. Проследи, как изменились числа у остальных вершин.','Если через вершину проходить нельзя, ставят у неё 0 и продолжают подсчёт по обычному правилу.',base],
    ['without',2,'В объезд пункта В','Найди число путей из А в Е, не проходящих через В. Заполни все поля, включая поле у В.',null,fork],
    ['via',1,'Обязательная остановка в В','До В есть два пути. От В до Е есть три продолжения. К каждому началу подходит любое продолжение. Переключай участки и проверь оба числа.','Количество путей через обязательную вершину равно произведению количества путей до неё и количества путей от неё до финиша.',base],
    ['product',2,'Через пункт Г','Найди число путей из А в Е через Г. Сначала посчитай два участка отдельно, затем запиши общий результат.',null,fork],
    ['both',2,'Два условия одновременно','Найди число путей из А в Е через В, минуя Г. В тетради исключи Г, а затем выполни подсчёт для каждого участка.',null,base],
    ['solo-a',3,'Задача 1. Все маршруты','На схеме показаны односторонние дороги между городами. Сколько существует различных путей из А в Е?',null,lower],
    ['solo-b',3,'Задача 2. Закрытый пункт','Сколько существует различных путей из А в Е, не проходящих через пункт Д? Двигаться можно только по стрелкам.',null,'01 02 12 13 23 34 35 45'],
    ['solo-c',3,'Задача 3. Остановка в пути','Сколько существует различных путей из А в Е, проходящих через пункт Б? Двигаться можно только по стрелкам.',null,'01 02 12 13 24 34 35 45']
  ];
  const tasks=steps.filter(s=>s[1]>=2);
  const names='АБВГДЕ';
  const pairs=s=>s.split(' ').map(x=>[+x[0],+x[1]]);
  function counts(edges,start=0,skip=-1){
    const values=Array(Math.max(...edges.flat())+1).fill(0);
    values[start]=1;
    for(let i=start+1;i<values.length;i++){
      if(i===skip)continue;
      for(const [a,b] of edges)if(b===i)values[i]+=values[a];
    }
    return values;
  }
  function diagram(edges,highlight=[],skip=-1){
    const xy=edges.some(e=>e[1]===5)?[[29,112],[135,38],[135,186],[289,38],[289,186],[395,112]]:[[29,112],[212,38],[212,186],[395,112]];
    const description=edges.map(([a,b])=>names[a]+' → '+names[b]).join(', ');
    return `<svg class="pc-map" role="img" aria-label="${description}" viewBox="0 0 424 224">
      ${edges.map(([a,b])=>{
        const [x,y]=xy[a],[u,v]=xy[b],len=Math.hypot(u-x,v-y)-27;
        const color=[a,b].includes(skip)?'#626977':highlight.includes(''+a+b)?'#92ecd1':'#c5b2ff';
        return `<g transform="translate(${x} ${y}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})"><path d="M26 0 H${len-12}" stroke="${color}" stroke-width="${highlight.includes(''+a+b)?5:3}"/><path d="M${len} 0 l-16 -8 v16Z" fill="${color}"/></g>`;
      }).join('')}
      ${xy.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="24" fill="#243342" stroke="${skip===i?'#ffbaa0':'#93caff'}" stroke-width="2"/><text y="8" text-anchor="middle" fill="white" font-size="24" font-weight="bold">${names[i]}</text>${skip===i?'<path d="M-19 19L19 -19" stroke="#ffbaa0" stroke-width="4"/>':''}</g>`).join('')}</svg>`;
  }
  const input=(key,label)=>`<input class="ui-field" name="${key}" aria-label="${label}" autocomplete="off" inputmode="numeric" maxlength="4">`;
  function homework(){
    return '<p>Перерисуй схему в тетрадь. Для каждого задания запиши вычисления и ответ.</p>'+diagram(pairs('01 02 12 13 23 24 34 45'))+'<ol><li>Сколько путей ведёт из А в Е?</li><li>Сколько из них не проходят через Б?</li><li>Сколько проходят через Г?</li></ol>';
  }

  const btn=(action,text,attr='')=>`<button type="button" class="ui-button secondary" data-act="${action}" ${attr}>${text}</button>`;
  function page(){
    return `<div class="gl pc grade-9" data-lesson><h1><a class="ui-button secondary icon-only graph-exit" href="${back}" title="К урокам темы" aria-label="Выйти из урока к урокам темы"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg></a>${title}</h1>
      <div class="glrow"><div id="gstage"></div>${btn('menu','Содержание')}</div>
      <nav aria-label="Этапы урока"></nav>
      <form class="ui-card" novalidate><div id="gbody"></div><p role="status"></p>
        <div class="glrow">${btn('prev','← Назад')}<button class="ui-button" id="gnext">Далее →</button></div>
      </form><dialog aria-label="Содержание урока" class="ui-card"></dialog></div>`;
  }
  function mount(main){
    const root=main.querySelector('.gl'), $=s=>root.querySelector(s);
    const dialog=$('dialog'), hub=window.sborkaStudy;
    const slot='draft:count-paths-v1';
    let data={},store;
    try{
      store=hub?.active?hub.storage:sessionStorage;
      data=JSON.parse(store.getItem(slot)||'{}')||{};
    }catch{}
    let pos=data.current==='results'?steps.length:Math.max(0,steps.findIndex(s=>s[0]===data.current));
    let id,type,d,edges,selected=0,expected;
    function save(){
      data.current=id;
      try{store.setItem(slot,JSON.stringify(data))}catch{}
    }
    const status=key=>data[key]?.done?'Пройдено':data[key]?'Начато':'Не начато';
    const completed=()=>tasks.filter(([k])=>data[k]?.done).length;
    function header(){
      $('#gstage').innerHTML=pos===steps.length?'Итоги':`<b class="gk${type}">${kinds[type]}</b> ${pos+1} из ${steps.length}`;
      $('nav').innerHTML=steps.map(([k,kind,t],i)=>`<button type="button" data-act="go" data-i="${i}" aria-label="${i+1}. ${kinds[kind]}. ${t}. ${status(k)}" title="${i+1}. ${kinds[kind]}. ${t}. ${status(k)}" class="gk${kind} ${data[k]?.done?'passed':data[k]?'started':''}" ${i===pos?'aria-current="step"':''}></button>`).join('');
      lessonUI.steps($('nav'));
      $('#gnext').textContent=pos===steps.length?'К урокам темы':type>=2&&!d.done?'Проверить':pos===steps.length-1?'Итоги':'Далее →';
      $('[data-act=prev]').disabled=!pos;
    }
    function feedback(msg='',error=false){
      $('[role=status]').textContent=msg;
      $('[role=status]').className=error?'ui-error':'';
    }
    const noteTitle=()=>'В тетрадь';
    function menu(view='menu'){
      const list=steps.map(([key,k,t],i)=>btn('go',`<span>${i+1}. ${t}<small class="gk${k}">${kinds[k]}</small></span><small>${key===id?'Сейчас / ':''}${status(key)}</small>`,`data-i="${i}" ${key===id?'aria-current="step"':''}`)).join('');
      dialog.innerHTML=`<div class="glrow"><strong>${view==='menu'?'Содержание урока':view==='notes'?'Конспект':'Задания в тетради'}</strong>${view==='menu'?'':btn('menu','Содержание')}${btn('close','Закрыть')}</div>`+
        (view==='menu'?list+btn('go','Итоги',`data-i="${steps.length}"`)+btn('notes','Весь конспект для тетради')+btn('home','Домашнее задание')+`<a href="${back}">К урокам темы</a>`:
        view==='home'?homework():steps.filter(s=>s[4]).map(s=>`<h3>${s[2]}</h3><p>${s[4]}</p>`).join(''));
      if(view==='menu')return lessonUI.contents(dialog);
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;
      dialog.querySelector('button').focus();
    }
    function solution(){
      const skip=id==='without'?2:id==='ban'?1:id==='both'?3:id==='solo-b'?4:-1;
      const v=counts(edges,0,skip), via={product:3,both:2,'solo-c':1}[id];
      const tail=via?counts(edges,via,skip).at(-1):1;
      return {skip,v,tail,total:via?v[via]*tail:v.at(-1)};
    }
    function work(){
      const {v,skip,tail,total}=solution();
      let highlight=[],bottom='',left='',values=[],fields=[];
      const choice=(i,label)=>btn('pick',label,`data-i="${i}" aria-pressed="${selected===i}"`);
      const incoming=i=>edges.filter(e=>e[1]===i).map(e=>e.join(''));
      const formula=i=>names[i]+' = '+edges.filter(e=>e[1]===i).map(([a])=>v[a]).join(' + ')+' = '+v[i];
      const answer=(key,label,value)=>{
        expected[key]=value;
        return `<label>${label} ${input(key,label)}</label>`;
      };
      expected={};
      switch(id){
        case 'start': {
          const options=['013','023','0123'];
          highlight=edges.filter(e=>options[selected].includes(e.join(''))).map(e=>e.join(''));
          bottom=options.map((s,i)=>choice(i,[...s].map(j=>names[j]).join(' → '))).join('');
          break;
        }
        case 'seed':values=v.slice(0,2);highlight=['01'];break;
        case 'add':
          values=v.slice(0,3+selected);highlight=incoming(selected+2);
          bottom=choice(0,'Вершина В')+choice(1,'Вершина Г')+'<strong>'+formula(2+selected)+'</strong>';break;
        case 'order':{
          const i=selected+1;
          values=v.slice(0,i+1);highlight=incoming(i);
          bottom='<strong>'+formula(i)+'</strong>'+btn('advance',i<5?'Следующая вершина':'С начала');break;
        }
        case 'first':case 'finish':case 'whole':case 'error':case 'without':
          values=v;
          fields=v.map((_,i)=>i).slice(['first','finish','error'].includes(id)?3:1);
          highlight=incoming(fields[0]);break;
        case 'ban':values=v;highlight=['02','23','24','34','35','45'];bottom='<strong>Е = 1 + 2 = 3</strong>';break;
        case 'via':
          values=selected?counts(edges,2):v.slice(0,3);
          highlight=selected?['23','24','34','35','45']:['01','02','12'];
          bottom=choice(0,'Из А в В')+choice(1,'Из В в Е')+'<strong>2 · 3 = 6 путей</strong>';break;
        case 'product':bottom=answer('before','Из А в Г',v[3])+answer('after','Из Г в Е',tail)+answer('answer','Всего через Г',total);break;
        default:bottom=answer('answer','Количество путей',total);
      }
      const cells=values.map((value,i)=>{
        if(fields.includes(i))return answer('n'+i,names[i],value);
        return `<span>${names[i]}<b>${value}</b></span>`;
      }).join('');
      return [left,diagram(edges,highlight,id==='ban'?skip:-1)+(cells?'<div class="pc-values">'+cells+'</div>':'')+bottom];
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
        d=data[id]??={answers:id==='error'?{n3:'2',n4:'4',n5:'6'}:{}};
        edges=pairs(step[5]);
        const [left,right]=work();
        const note=step[4]?`<aside><b>${noteTitle(id)}</b><br>${step[4]}</aside>`:'';
        root.dataset.step=id;
        $('#gbody').innerHTML=`<div><h2 tabindex="-1">${step[2]}</h2><p>${step[3]}</p>${left?"":note}${left}</div><div class="gwork">${right}${left?note:""}</div>`;
        root.querySelectorAll('input').forEach(el=>el.value=d.answers[el.name]||'');
      }
      feedback(step&&d.done&&type>=2?'Верно!':'');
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
      pos=i;selected=0;
      render(true);
    }
    function edit(){
      if(d.done){d.done=false;header()}
      feedback();
      root.querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'));
      save();
    }
    root.onfocusin=e=>{
      if(!/^n[1-5]$/.test(e.target.name||''))return;
      const i=Number(e.target.name[1]);
      $('.pc-map').outerHTML=diagram(edges,edges.filter(pair=>pair[1]===i).map(pair=>pair.join('')));
    };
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
      if(a==='pick')selected=i;
      if(a==='advance')selected=(selected+1)%5;
      render();
      root.querySelectorAll('[data-act="'+a+'"]')[i||0]?.focus({preventScroll:true});
    };
    $('form').onsubmit=e=>{
      e.preventDefault();
      if(!steps[pos]){location.hash=back;return}
      if(type<2||d.done){d.done=true;save();return go(pos+1)}
      for(const [key,value] of Object.entries(expected)){
        const field=$('[name="'+key+'"]');
        const numeric=/^\d+$/.test(field.value);
        if(numeric&&Number(field.value)===value)continue;
        field.setAttribute('aria-invalid','true');
        field.focus();
        const hint=type===3?'Ответ пока неверный. Попробуй ещё раз.':
          id==='without'&&key==='n2'?'Через В проходить нельзя.':
          key.startsWith('n')?'Проверь входящие стрелки у вершины '+names[key[1]]+'.':
          id==='product'&&key!=='answer'?'Проверь число путей на выделенном участке.':'Проверь оба участка пути и условия задачи.';
        feedback(numeric?hint:'Введи целое неотрицательное число.',true);
        if(numeric)hub?.record('quiz',route+':'+id,JSON.stringify(d.answers),false);
        return;
      }
      hub?.record('quiz',route+':'+id,JSON.stringify(d.answers),true);
      d.done=true;render();$('#gnext').focus();
    };
    render();
  }
  return {title,route,card,page,mount};
})();
