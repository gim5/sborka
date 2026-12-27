const equationsLesson=(()=>{
  const title='Логические уравнения', route='/class/10/lessons/logic-equations';
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span><svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M40 23V37H15V54M40 37H65V54"/><circle cx="40" cy="15" r="8"/><circle cx="15" cy="62" r="8"/><circle cx="65" cy="62" r="8" fill="currentColor"/></svg></span><strong>${title}</strong>${icon('arrow')}</a>`;
  const math=logicLesson.notation;
  const pick=(name,f,vars,test,why,one=false)=>({name,f,vars,test,why,one});
  const count=(name,f,n,hint,why)=>({name,f,n,hint,why});
  const cards=[
    {name:'Что считать решением',f:'A · ~B · ~C = 1',note:'Решение логического уравнения – набор значений переменных, при котором равенство верно.',
      text:'При синтезе мы строили формулу по строкам. Теперь ищем строки по формуле. Чтобы произведение равнялось 1, каждый множитель должен равняться 1.',
      rows:['A = 1','~B = 1 ⇒ B = 0','~C = 1 ⇒ C = 0'],end:'В порядке ABC получаем единственное решение 100.'},
    pick('Один пример','A + ~B + C = 1','ABC',(a,b,c)=>a||!b||c,'Достаточно одной единицы среди слагаемых.',true),
    pick('Все решения','A + ~B + C = 0','ABC',(a,b,c)=>!(a||!b||c),'Сумма равна 0, только если все слагаемые равны 0.'),
    {name:'Ложная импликация',f:'(~(B + C) · A) → (~(A + C) + D) = 0',
      note:'P → Q ложно только при P = 1 и Q = 0.',
      text:'Вместо перебора 16 строк разберём последнюю операцию. Слева нужна единица, справа – ноль.',
      rows:['~(B + C) · A = 1 ⇒ B = C = 0, A = 1','~(A + C) + D = 0 ⇒ A + C = 1, D = 0'],
      end:'Условие A + C = 1 уже выполнено. В порядке ABCD получаем 1000.'},
    pick('Два ограничения','(A → C) + B · A + ~D = 0','ABCD',(a,b,c,d)=>a&&!c&&!b&&d,'A → C даёт A = 1, C = 0. Теперь B · A = 0 требует B = 0, а ~D = 0 требует D = 1.'),
    {name:'Свободная переменная',f:'A · B + A · ~B = 1',note:'Сначала зафиксируйте все переменные. Если после упрощения переменная исчезла, учитываем оба её значения. Для k свободных битов есть 2ᵏ вариантов.',
      text:'Вынесем A за скобки. Получим A · (B + ~B) = 1, то есть A = 1. В исходном уравнении две переменные.',
      rows:['A = 1, B = 0 ⇒ 10','A = 1, B = 1 ⇒ 11'],end:'Два решения. При двух переменных перебор тоже короткий.'},
    pick('Тождество','(A + ~A) · (B + ~B) = 1','AB',()=>true,'Обе скобки всегда равны 1.'),
    pick('Несовместимые условия','A · B = 1,   A + B = 0','AB',()=>false,'Первое равенство требует 11, второе – 00. Общих наборов нет.'),
    {name:'Независимый выбор',f:'(A + B) · (C + D) = 1',note:'Если каждый вариант первой группы сочетается с каждым вариантом второй, количества перемножают.',
      text:'Для каждой пары исключаем только 00. Выберите строку AB и столбец CD.',matrix:'product'},
    count('Подсчёт через дополнение','(A + B) · (C + D) = 0',7,'Из 16 наборов исключите те, где обе скобки равны 1.','Для противоположного результата есть 3 × 3 = 9 наборов. Остаётся 16 − 9 = 7.'),
    {name:'Пересечение случаев',f:'A · B + C · D = 1',note:'Числа решений складывают для непересекающихся случаев. Если два случая пересекаются, вычитают число общих наборов один раз.',
      text:'Строки – AB, столбцы – CD. Включите оба условия. Цифра в клетке показывает, сколько раз учтён набор.',matrix:'union'},
    count('Пять исходных переменных','A · ~B · C · ~D · (E + ~E) = 0',30,'Сколько значений E возможно, когда произведение равно 1?','Из 32 наборов исключаем 10100 и 10101.'),
    {name:'Система с общей буквой',f:'A → B = 1,   B → C = 1',note:'Решение системы удовлетворяет всем уравнениям одновременно. Удобно разделить случаи по общей переменной.',
      text:'Две пары связаны через B. Выбирать их независимо нельзя.',
      rows:['B = 0 ⇒ A = 0, C свободна ⇒ 000, 001','B = 1 ⇒ C = 1, A свободна ⇒ 011, 111'],end:'Случаи не пересекаются. Всего 2 + 2 = 4 решения.'},
    pick('Разбиение по B','A → B = 1,   B ↔ C = 1','ABC',(a,b,c)=>(!a||b)&&b===c,'При B = 0 возможен только 000. При B = 1 подходят 011 и 111.'),
    {name:'Цепочки условий',f:'(A → B) · (B → C) · (C → D) = 1',text:'После первой единицы ноль запрещён. Передвигайте границу между нулями и единицами.',chain:true,
      note:'Для n битов без перехода 1 → 0 есть n + 1 положений границы, включая два крайних.'},
    count('Нарушение цепочки','(A → B) · (B → C) · (C → D) = 0',11,'Сначала посчитайте строки без перехода 1 → 0.','Из 16 строк исключаем 5 неубывающих. Остаётся 11.'),
    {name:'Равенство и различие',f:'A ↔ B = 1,   B ↔ C = 1',text:'Эквивалентность требует совпадения битов. Если заменить оба результата на 0, биты должны чередоваться.',
      rows:['Равные соседи ⇒ 000 или 111','Разные соседи ⇒ 010 или 101'],end:'Первый бит выбираем свободно. Каждый следующий определён однозначно.'},
    pick('Смешанная цепочка','A ↔ B = 0,   B ↔ C = 1,   C ↔ D = 0','ABCD',(a,b,c,d)=>a!==b&&b===c&&c!==d,'Скопируйте B в C. По краям должны стоять противоположные им биты.'),
    {name:'Связь двух цепочек',f:'A → B = 1,   C → D = 1',text:'Каждая пара допускает 00, 01, 11. Без связи получаем 3 × 3 = 9 решений. Добавим B → C = 1.',
      rows:['B = 0 ⇒ AB = 00 ⇒ 1 × 3 = 3','B = 1 ⇒ AB ∈ {01, 11}, CD = 11 ⇒ 2 × 1 = 2'],end:'Всего 5 решений. Проверка другим способом – это одна цепочка ABCD.'},
    count('Обратная связь в цепочке','(A → B) · (B → C) · (C → D) · (D → E) · (D → B) = 1',4,'Сравните B и D. Цепочка запрещает убывание, а D → B запрещает рост от B к D.','B = C = D. При 000 свободна E, при 111 свободна A. Всего 2 + 2 = 4.'),
    {name:'Скобки в импликации',f:'(A → B) → C   и   A → (B → C)',text:'Импликация не обладает сочетательностью. Подставим 000.',
      rows:['(0 → 0) → 0 = 1 → 0 = 0','0 → (0 → 0) = 0 → 1 = 1'],end:'В цепочке без скобок сначала уточните порядок действий.'},
    {name:'Домашняя работа',text:'В тетради укажите порядок букв и обоснуйте подсчёт.',
      rows:['1) Найдите все решения A + ~B + (B → (C + D)) = 0.','2) Сколько решений имеет (A + B + C) · ~B · ~C · D = 1?','3) Сколько решений системы A → B = 1, B → C = 1, C → D = 1 удовлетворяют ещё и D → A = 1?'],
      end:'Рассмотрите решения первых двух условий задачи 3 как два множества наборов ABCD. Где окажутся их общие решения?'}
  ];
  const css=`
  #logic10 .eq{max-width:980px;margin:auto;font-size:clamp(17px,2vw,25px);line-height:1.4}
  #logic10 .eq h1{font-size:1.25em;margin:0 0 .45em}
  #logic10 .eq p{margin:.5em 0}
  #logic10 .eq .formula{font-size:1.22em;font-weight:650;color:#ffca9e;line-height:1.65}
  #logic10 .eq .record{border-left:4px solid #78dfbb;background:#78dfbb10;padding:.45em .7em}
  #logic10 .eq .branch{border-left:3px solid #93caff;padding:.32em .7em;background:#93caff10;margin:.35em 0}
  #logic10 .eq .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:680px;margin:12px auto}
  #logic10 .eq button,#logic10 .eq input{min-height:44px;font:inherit;border:1px solid #666d7c;background:#242832;color:white;border-radius:10px;padding:4px;min-width:0}
  #logic10 .eq button[aria-pressed=true],#logic10 .eq .hit{background:#ffbf8f;color:#191c23;border-color:transparent}
  #logic10 .eq button:focus-visible,#logic10 .eq input:focus-visible{outline:3px solid #93caff;outline-offset:2px}
  #logic10 .eq .line{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center}
  #logic10 .eq .line button{padding-inline:14px}
  #logic10 .eq input{width:6em;text-align:center}
  #logic10 .eq table{margin:8px auto;width:min(100%,560px);text-align:center;table-layout:fixed;border-spacing:4px;border-collapse:separate}
  #logic10 .eq :is(th,td){padding:2px;text-align:center;border:none;border-radius:7px;font:inherit}
  #logic10 .eq td{background:#ffffff0b}
  #logic10 .eq th button{width:100%}
  #logic10 .eq .twice{background:#c5b2ff;color:#151821}
  #logic10 .eq [role=status]{color:#ffcbab;margin-top:8px}
  #logic10 .eq .good{color:#8be8c7}
  @media(min-width:960px) and (max-height:850px){
    #logic10.deck article:has(.eq){padding:6px 0}
    #logic10 .eq{font-size:20px;line-height:1.3;max-width:1120px}
    #logic10 .eq p{margin:.28em 0}
    #logic10 .eq .branch{padding:.23em .65em}
    #logic10 .eq:has(table){display:grid;grid-template-columns:1fr 1.15fr;column-gap:24px;align-content:center}
    #logic10 .eq:has(table)>*{grid-column:1}
    #logic10 .eq:has(table)>table{grid-column:2;grid-row:1 / span 6;align-self:center;font-size:1em}
    #logic10 .eq:has(table) .line{justify-content:flex-start;margin-top:8px}
  }
  @media(max-width:500px){#logic10 .eq .grid{gap:4px}#logic10 .eq .grid button{font-size:15px;padding:1px;gap:0}#logic10 .eq .formula{font-size:1.06em}}
  `;
  const page=()=>logicLesson.shell(title,cards.map(c=>c.name),i=>i<5?0:i<12?2:i<18?3:4,'<style>'+css+'</style><section class="eq"></section>');
  const bits=n=>Array.from({length:2**n},(_,i)=>i.toString(2).padStart(n,'0'));
  function mount(main){
    const root=main.querySelector('#logic10'),get=s=>root.querySelector(s);
    const area=get('.eq'),menu=get('dialog'),next=get('.primary'),back=get('#back');
    const key='sborka.logic.equations.v1';
    let state={i:0,drafts:{}},c,d;
    try{state=JSON.parse(logicLesson.drafts.getItem(key))||state;}catch{}
    function save(){try{logicLesson.drafts.setItem(key,JSON.stringify(state));}catch{}}
    const button=(id,label,on)=>`<button data-eq="${id}" aria-pressed="${on}">${label}</button>`;
    function matrix(){
      const union=c.matrix==='union',pairs=bits(2).slice(union?0:1);
      const head=(axis,x)=>union?x:button(axis+x,x,d[axis]===x);
      let total=0;
      const rows=pairs.map(a=>'<tr><th scope="row">'+head('a',a)+'</th>'+pairs.map(b=>{
        const n=union?Number(d.left&&a==='11')+Number(d.right&&b==='11'):Number(d.a===a&&d.b===b);
        if(n)total++;
        return '<td class="'+(n===2?'twice':n?'hit':'')+'">'+(union?n||'–':a+b)+'</td>';
      }).join('')+'</tr>').join('');
      return (union?'<div class="line">'+button('left','A · B = 1',d.left)+button('right','C · D = 1',d.right)+'</div>':'')+
        '<table aria-label="Строки AB, столбцы CD"><thead><tr><th>AB↓</th>'+pairs.map(x=>'<th scope="col">'+head('b',x)+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>'+
        '<div class="line" aria-live="polite">'+(union?'Различных наборов – '+total+(total===7?' (4 + 4 − 1). Набор 1111 учтён дважды.':''):'AB = '+d.a+', CD = '+d.b+' ⇒ '+d.a+d.b+'. Всего 3 × 3 = 9.')+'</div>';
    }
    function work(){
      if(c.matrix)return matrix();
      if(c.chain)return '<div class="line">'+bits(3).slice(0,5).map((_,i)=>button('z'+i,'0'.repeat(i)+'1'.repeat(4-i),d.z===i)).join('')+'</div><p aria-live="polite">Нулей – '+d.z+', единиц – '+(4-d.z)+'. Первый бит 1 '+(d.z===4?'отсутствует.':'стоит на позиции '+(d.z+1)+'.')+'</p>';
      if(c.test)return '<p>'+(c.one?'Выберите один подходящий набор':'Отметьте все подходящие наборы')+' в порядке '+c.vars+'.</p><div class="grid">'+bits(c.vars.length).map(x=>button(x,(d.list.includes(x)?'✓':'')+x,d.list.includes(x))).join('')+'</div>'+(c.one?'':'<div class="line">'+button('none','Решений нет',d.none)+'</div>');
      if(c.n!=null)return '<label class="line">Сколько решений?<input inputmode="numeric" maxlength="5" autocomplete="off"></label>';
      return c.rows.map(x=>'<div class="branch">'+math(x)+'</div>').join('')+'<p>'+math(c.end)+'</p>';
    }
    function check(){
      if(c.test){
        const valid=x=>c.test(...[...x].map(Number));
        if(!d.list.length&&!d.none)return 'Отметьте набор'+(c.one?'.':'ы или укажите, что решений нет.');
        const extra=d.list.find(x=>!valid(x));
        if(extra)return 'Набор '+extra+' лишний. '+(['Проверьте значение каждого слагаемого.','Проверьте, все ли слагаемые равны нулю.'][state.i-1]|| (state.i===4?'Каждое слагаемое должно быть нулём.':'Проверьте условия по отдельности.'));
        if(!c.one){
          const missing=bits(c.vars.length).find(x=>valid(x)&&!d.list.includes(x));
          if(missing){
            d.misses=(d.misses||0)+1;
            if(d.misses===1)return state.i===13?'Есть ещё решения. Проверьте случай B = '+missing[1]+'.':'Есть ещё решения. Сравните наборы с разными значениями '+c.vars[0]+'.';
            return 'Проверьте подстановкой набор '+missing+'.';
          }
        }
      }else{
        if(!/^\d+$/.test(d.value.trim()))return 'Введите целое неотрицательное число.';
        if(Number(d.value)!==c.n)return (Number(d.value)>c.n?'Получилось слишком много. ':'Получилось слишком мало. ')+c.hint;
      }
      return '';
    }
    function feedback(){
      get('[role=status]').innerHTML=d.done&&c.why?'<span class="good">✓ Верно. '+math(c.why)+'</span>':math(d.error||'');
      next.textContent=(c.test||c.n!=null)&&!d.done?'Проверить':state.i===cards.length-1?'К занятиям →':'Далее →';
      save();
    }
    function draw(){
      area.innerHTML='<h1>'+c.name+'</h1>'+(c.f?'<div class="formula">'+math(c.f)+'</div>':'')+
        (c.note?'<p class="record">'+math(c.note)+'</p>':'')+(c.text?'<p>'+math(c.text)+'</p>':'')+work()+'<div role="status"></div>';
      const input=area.querySelector('input');
      if(input){
        input.value=d.value;
        input.oninput=()=>{d.value=input.value;d.done=false;d.error='';feedback();};
        input.onkeydown=e=>{if(e.key==='Enter')next.click();};
      }
      back.disabled=!state.i;
      root.querySelectorAll('[data-jump]').forEach(b=>{
        const i=+b.dataset.jump;
        b.classList.toggle('visited',i in state.drafts);
        b.classList.toggle('solved',!!state.drafts[i]?.done);
        if(i===state.i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      });
      logicLesson.position(get('.rail'));feedback();
    }
    area.onclick=e=>{
      const id=e.target.closest('[data-eq]')?.dataset.eq;
      if(!id)return;
      if(id==='none'){d.none=!d.none;d.list=[];}
      else if(c.test){
        d.none=false;
        d.list=d.list.includes(id)?d.list.filter(x=>x!==id):c.one?[id]:[...d.list,id];
      }else if(c.chain)d.z=+id[1];
      else if(id==='left'||id==='right')d[id]=!d[id];
      else d[id[0]]=id.slice(1);
      d.error='';d.done=false;draw();get('[data-eq="'+id+'"]').focus({preventScroll:true});
    };
    function open(i){
      if(!cards[i])return;
      menu.close();state.i=i;c=cards[i];
      d=state.drafts[i]??={list:[],none:false,value:'',a:'01',b:'01',left:false,right:false,z:2};
      draw();root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    back.onclick=()=>open(state.i-1);
    next.onclick=()=>{
      if((c.test||c.n!=null)&&!d.done){
        d.error=check();d.done=!d.error;
        const response=c.test?(d.none?'Нет решений':d.list.join(', ')):d.value;
        if(response!=null&&String(response).trim())window.sborkaStudy?.record('quiz',title+' – '+c.name,String(response),d.done);
        draw();get('[role=status]').scrollIntoView({block:'nearest'});return;
      }
      d.done=true;save();
      if(state.i===cards.length-1)location.hash='/class/10/lessons/logic';
      else open(state.i+1);
    };
    get('[data-options]').innerHTML='<button data-reset>Начать заново</button>';
    get('[data-reset]').onclick=()=>{state={i:0,drafts:{}};open(0);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>state.i,delta=>delta<0?back.click():next.click());
    open(state.i);
  }
  return {title,route,card,page,mount};
})();
