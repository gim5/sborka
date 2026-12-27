import {execute} from './python/runner.js';
import {styles, icon, tones, kinds, deskView, bindEditor, menuItem, markStep} from './recursion-lab.js?v=52';
import {cards} from './product-data.js';

const css=styles.replaceAll('#rec16','#product8')+`
#product8.rLab:fullscreen,#product8.rLab:fullscreen::backdrop{background:var(--bg)}
#product8 article{overflow-wrap:anywhere}
#product8 .bar{gap:8px}
#product8 .bar b{flex:1}
#product8 .bar a{color:#ffd2a5}
#product8 small,#product8 article b{color:var(--tone)}
#product8.rLab button:not(.rail button),#product8 .bar a{border-radius:14px}
#product8 .note{border:1px solid #845c49;background:linear-gradient(115deg,#382b27,#292423);padding:14px 18px;margin:18px 0 0;border-radius:16px;color:#fff4ea}
#product8 .note b{display:flex;align-items:center;gap:9px;color:#ffc49e;margin-bottom:6px}
#product8 details summary{color:#ffbf98;cursor:pointer;padding:10px 0}
#product8 .reels{display:flex;justify-content:center;gap:14px}
#product8 .reels span{display:grid;gap:6px;font-size:.86em}
#product8 .reels strong{border-radius:14px;font:700 2.4em/1.6 monospace;color:#1b222d;background:linear-gradient(#ba846f,#ffd1ad 42%,#ffd1ad 58%,#ba846f)}
#product8 .reels span+span strong{background:linear-gradient(#71908f,#c2eee1 42%,#c2eee1 58%,#71908f)}
#product8 .spin{animation:roll-product .23s ease-out}
@keyframes roll-product{from{transform:translateY(-6px);opacity:.5}}
@media(prefers-reduced-motion:reduce){#product8 .spin{animation:none}}
#product8 .demo label.ask{display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:left;margin-top:12px}
#product8 .ask input{flex-shrink:0}
#product8 .demo .position{background:#48342d;color:#ffccaa;font-weight:bold}
#product8 .demo .orders :is(td,th){padding:3px}
#product8 .demo .orders{margin:12px 0}
#product8 .demo button:disabled{opacity:.55}
#product8 code,#product8 pre{color:#abefd6;font: .94em/1.6 monospace;white-space:pre-wrap}
#product8 .demo{align-self:center;text-align:center;padding:clamp(10px,2vw,24px);background:#191d25;border:1px solid #414754;border-radius:20px}
#product8 .row{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap}
#product8 .demo button{justify-content:center;flex-direction:column;border:1px solid #596272;border-radius:14px;min-width:44px;background:#232933}
#product8 .demo button[aria-pressed=true],#product8 .active{border-color:#ffbf87;background:#49342a;color:#ffcf9f}
#product8 .pies{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#product8 .pies button{padding:5px;font-size:clamp(13px,1.3vw,17px)}
#product8 .pies img{width:100%;max-width:112px}
#product8 .meal{display:inline-flex;align-items:center;justify-content:center;width:49%;padding:5px;border-radius:12px}
#product8 .meal img{width:40%;max-width:68px}
#product8 .letters button{font:600 1.5em monospace;width:24%;min-height:74px;color:#ffce97}
#product8 .demo h2{font-size:1.13em;margin:8px 0 16px}
#product8 .demo table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
#product8 .demo :is(td,th){padding:8px 2px;border-bottom:1px solid #414754}
#product8 .demo input{width:clamp(44px,6vw,78px);height:44px;border:1px solid #8692a3;background:#111720;color:white;text-align:center;font:inherit;border-radius:9px}
#product8 input[aria-invalid=true]{border:2px solid #ff9a94}
#product8 .demo output{display:block;margin-top:8px;padding:8px}
#product8 .demo output:empty{display:none}
#product8 #all{margin:8px auto 0}
#product8 .demo pre b{font-size:1.28em}
#product8 .note{overflow-wrap:normal}
@media(min-width:721px) and (max-height:800px){
 #product8.rLab article{padding:10px 0}
 #product8 .demo{padding:12px}
 #product8 .demo pre{margin:4px 0}
 #product8 .demo :is(td,th){padding:5px 2px}
 #product8 .demo .pies img{max-width:84px}
 #product8 .demo .meal img{max-width:50px}
}
#product8 .demo .big{font-size:1.35em;color:#a6f1d2;white-space:pre-wrap}
#product8 .demo pre{text-align:left}
#product8 .error{color:#ffb1ab}
#product8 .ok{color:#9feccc}
#product8 .demo .square{color:#92cbff}
#product8 .demo .round{color:#ffbe83}
#product8 .rail button{min-width:0}
#product8 .demo select{border:1px solid #718095;border-radius:8px;background:#232933}
#product8 .demo .row label{font-size:.92em}

@media(min-width:721px){
 #product8.rLab .editor{grid-template-rows:1fr;min-height:17em}
 #product8.rLab .editor :is(.nums,.paint,textarea){height:100%;position:absolute;inset:0}
 #product8.rLab .editor .nums{grid-area:1/1/2/2;width:100%;box-sizing:border-box;text-align:right;padding-right:10px}
}
#product8 dialog h3{margin:14px 0 4px;color:#ffce9c;font-size:17px}
#product8 .foot{justify-content:space-between}
#product8 .foot .primary{margin-left:auto}


@media(min-width:900px) and (max-height:850px){
 #product8.rLab article.projector-fit{padding:4px 0 6px;line-height:1.32}
 #product8.rLab .projector-fit h1{margin:4px 0 9px}
 #product8 .projector-fit .pair:has(.orders){grid-template-columns:52fr 48fr;gap:3%}
 #product8 .projector-fit p{margin:7px 0}
 #product8 .projector-fit p:empty{display:none}
 #product8 .projector-fit .note{padding:9px 13px;margin-top:8px}
 #product8 .projector-fit pre{margin:6px 0;line-height:1.33}
 #product8 .projector-fit summary{padding:8px 0}
 #product8 .projector-fit .orders{margin:6px 0}
 #product8 .projector-fit .demo h2{margin:4px 0 8px}
 #product8 .projector-fit .demo output{padding:6px 0}
 #product8 .projector-fit .demo{padding:10px}
 #product8 .projector-fit + .foot{margin-top:0;padding:6px 0}
}
@media(max-width:720px){
 #product8 .bar b{font-size:15px;line-height:1.2}
 #product8 .bar .tag{display:none}
 #product8 .demo{margin-top:16px;font-size:16px}
 #product8 .bar{gap:4px}
 #product8 .demo .big{font-size:1.14em}
 #product8 .pair{display:block}
 #product8 .foot{gap:4px}
 #product8 .foot button{font-size:15px}
}
`;

const image=(name,alt='')=>`<img src="class-art/product-${name}.webp" alt="${alt}">`;
const table=rows=>'<table>'+rows.map((row,i)=>{
  const tag=i?'td':'th';
  return '<tr>'+row.map(v=>`<${tag}>${v}</${tag}>`).join('')+'</tr>';
}).join('')+'</table>';
const words=(abc,n)=>Array.from({length:n}).reduce(list=>list.flatMap(w=>[...abc].map(c=>w+c)),['']);
const field=label=>`<input aria-label="${label}" autocomplete="off" maxlength="6">`;
const pies=['cabbage','cherry','apple'];
const names=['Капуста','Вишня','Яблоко'];
function demo(id){
  switch(id){
    case 'breakfast':return '<h2>Выбери пирожок</h2><div class="pies">'+pies.map((p,j)=>`<button>${image(p)}${names[j]}</button>`).join('')+'</div><p>Сок или чай?</p><div id="combos" aria-live="polite"></div><button id="all">Все варианты</button>';
    case 'codes':return `<div class="reels" aria-live="polite">
      <span>Буква<strong>А</strong></span><span>Цифра<strong>1</strong></span></div>
      <p id="motion" aria-live="polite"></p>
      <div class="row"><button id="prev">Назад</button><button id="next">Следующий код</button></div>
      <label class="ask">Какой код идёт после А3?${field('После А3')}</label>
      <label class="ask">Сколько цифр перебираем для каждой буквы?${field('Число цифр')}</label>`;
    case 'powers':return table([['Алфавит','Длина','Слов'],...['АБ','АБВ','КОТ','0–9'].map((s,j)=>[s,[3,4,5,4][j],field('Слов из '+s)])]);
    case 'words':return '<h2>Три позиции</h2><div class="row letters"><button>А</button><button>Б</button><button>В</button></div><p>Нажми на букву, чтобы сменить её</p><div class="big">3 · 3 · 3 = 3³ = 27</div><p>Все слова с этой первой буквой</p><div id="group"></div>';
    case 'order':return `<h2>Где стоит слово АБ?</h2>
      <div class="orders"></div><div class="row"><button>АБ</button><button>ВА</button><button>ВВ</button></div>`;
    case 'tuple':return `<pre>a = <b class="square">[</b>'К', 'О', 'Т'<b class="square">]</b>  # список
p = <b class="round">(</b>'К', 'О', 'Т'<b class="round">)</b>  # кортеж
s = 'КОТ'            # строка</pre>`+table([['Список','Кортеж','Результат'],['a[0]','p[0]','К'],['a[-1]','p[-1]','Т'],['len(a)','len(p)',3],['a.count("К")','p.count("К")',1]])+'<p>Проверь индекс</p><div class="row">'+[0,1,2,-1].map(n=>'<button>p['+n+']</button>').join('')+'</div>';
    case 'join':return '<h2>Из кортежа в строку</h2><code>("К", "О", "Т")</code><p>"'+field('Разделитель')+'".join(p)</p><div class="row"><button>Без пробела</button><button>Пробел</button><button>Дефис</button></div>';
  }
}
function interactive(box,id){

  const one=s=>box.querySelector(s),out=one('output');
  const buttons=[...box.querySelectorAll('button')];
  if(id==='breakfast'){
    buttons.forEach((b,j)=>b.onclick=()=>{
      buttons.forEach(c=>c.setAttribute('aria-pressed',String(b===c)));
      one('#combos').innerHTML=pies.map((p,i)=>j===3||j===i?'<div>'+['juice','tea'].map((d,k)=>'<span class="meal">'+image(p,names[i])+' + '+image(d,k?'Чай':'Сок')+'</span>').join('')+'</div>':'').join('');
    });
    buttons[0].click();
  }
  if(id==='words'){
    const update=()=>one('#group').innerHTML=words('АБВ',2).map(s=>buttons[0].textContent+s).map(w=>w===buttons.map(b=>b.textContent).join('')?'<b>'+w+'</b>':w).join(' ');
    buttons.forEach((b,j)=>{
      b.title='Позиция '+(j+1);
      b.onclick=()=>{b.textContent='БВА'['АБВ'.indexOf(b.textContent)];update();};
    });
    update();
  }
  if(id==='join'){
    const sep=one('input');
    sep.oninput=()=>{out.className='big';out.textContent=['К','О','Т'].join(sep.value);};
    buttons.forEach((b,j)=>b.onclick=()=>{sep.value=['',' ','-'][j];sep.oninput();});
    sep.oninput();
  }
  if(id==='tuple'){
    buttons.forEach((b,j)=>b.onclick=()=>{out.textContent=b.textContent+' = '+ 'КОТТ'[j];});
    buttons[0].click();
  }
  if(id==='codes'){
    const reels=[...box.querySelectorAll('.reels strong')];
    const list=[...'АБ'].flatMap(a=>[...'123'].map(b=>a+b));
    let n=0;
    function show(){
      reels.forEach((el,j)=>{
        if(el.textContent===list[n][j])return;
        el.textContent=list[n][j];
        el.classList.remove('spin');
        void el.offsetWidth;
        el.classList.add('spin');
      });
      one('#motion').textContent=[
        'Начинаем с А и первой цифры.',
        'Буква А остаётся. Меняется только цифра.',
        'Для А перебрали все три цифры.',
        'А сменяется на Б. Цифры снова идут с 1.',
        'Буква Б остаётся. Меняется только цифра.',
        'Для Б тоже перебрали все три цифры.'
      ][n];
      one('#prev').disabled=n===0;
      one('#next').textContent=n===list.length-1?'Сначала':'Следующий код';
    }
    one('#prev').onclick=()=>{n--;show();};
    one('#next').onclick=()=>{n=(n+1)%list.length;show();};
    show();
  }
  if(id==='order'){
    const abc='ВАБ',raw=words(abc,2),sorted=words([...abc].sort().join(''),2);
    buttons.forEach(b=>b.onclick=()=>{
      const word=b.textContent;
      buttons.forEach(c=>c.setAttribute('aria-pressed',String(c===b)));
      one('h2').textContent='Где стоит слово '+word+'?';
      const cell=w=>word===w?'<mark class="position">'+w+'</mark>':w;
      one('.orders').innerHTML=table([['№','"ВАБ"','sorted("ВАБ")'],...raw.map((v,i)=>[i+1,cell(v),cell(sorted[i])])]);
      out.textContent=word+' без сортировки № '+(raw.indexOf(word)+1)+', по алфавиту № '+(sorted.indexOf(word)+1)+'.';
    });
    buttons[0].click();
  }
}

const headings={0:'1. От правила умножения к Python',6:'Модуль itertools и кортежи',12:'2. Отбор слов',18:'Нумерация',21:'Самостоятельная работа',24:'Домашнее задание',27:'Дополнительная практика'};
const panel=html=>'<div class="demo">'+html+'<output aria-live="polite"></output></div>';
const statusText=['Не начато','Начато','Выполнено'];
function migrateProduct(state){
  // Update only untouched starters from the previous edition.
  const previous={
    module:"from itertools import product\n\nfor p in product(\"АБ\", repeat=2):\n    print(p)",
    pairs:"from itertools import product\n\nk = 0\nfor p in product(\"СОН\", repeat=4):\n    s = \"\".join(p)\n",
    machine:"from itertools import product\n\nn = 0\nfor p in product(\"АИМНШ\", repeat=5):\n    n += 1\n    s = \"\".join(p)\n    if (s.count(\"А\") == 3 and\n        \"Ш\" not in s and \"ММ\" not in s):\n        print(n)\n        break",
    venus:"from itertools import product\n\nn = 0\nlast = 0\nfor p in product(\"АВЕНР\", repeat=5):\n    n += 1\n    s = \"\".join(p)\n"
  };
  if(!state.revised){
    if(state.codes?.fields?.length===7){
      state.codes.fields=state.codes.done?['Б1','3']:['',''];
    }
    for(const card of cards){
      const entry=state[card.id];
      if(card.id in previous && entry?.code===previous[card.id])entry.code=card.code;
    }
    state.revised=true;
  }
}

export function mount(root){
  return mountCounting(root,{
    cards,headings,demo,interactive,migrate:migrateProduct,
    name:'product',title:'Перебор с повторениями',ends:[23,26,27],
    transition:'К отбору слов →',fit:['module','order'],
    groups:[['Практика',0,21],['Самостоятельная работа',21,24],['Домашнее задание',24,27],['Дополнительно',27,28]]
  });
}

export function mountCounting(root,config){
  const {cards,headings,demo,interactive,migrate,name,title,ends,transition,fit,groups}=config;
  const sheet=css.replaceAll('#product8','#'+root.id)+(config.css||'');

  const storage=window.sborkaStudy?.storage??localStorage;
  const key=`sborka.${name}.v1`;
  let state={};
  try{state=JSON.parse(storage.getItem(key))||{};}catch{}
  migrate?.(state);
  const save=()=>{try{storage.setItem(key,JSON.stringify(state));}catch{}};
  const get=s=>root.querySelector(s);
  const all=s=>[...root.querySelectorAll(s)];
  root.classList.add('rLab');
  document.body.classList.add('recOpen');
  const mode=lessonUI.display(root);
  let stop;
  const status=t=>state[t.id]?.done?2:state[t.id]?1:0;
  function draw(pos){
    stop?.();stop=null;
    const t=cards[pos],id=t.id;
    const d=state[id]??={code:state[t.carry]?.code??t.code,part:0};
    state.current=id;
    save();
    const editor=t.code!=null;
    const graded=t.kind>=2 && !t.explore;
    const kind=t.label||kinds[t.kind];
    const part=t.series?.[d.part];
    const menu=cards.map((v,j)=>(headings[j]?'<h3>'+headings[j]+'</h3>':'')+menuItem('step',v.id,j+1,v.title,v.kind,pos===j,status(v)===2,!!status(v))).join('');
    root.style.setProperty('--tone',tones[t.kind]);
    root.innerHTML=`<style>${sheet}</style>
      <div class="bar"><a href="#/class/11/lessons/python" aria-label="К урокам Python" title="К урокам Python">${icon('M19 12H4m7-7-7 7 7 7')}<img width="42" height="42" src="class-art/python-${name}.webp" alt=""></a>
      <b>${title}</b><span class="tag">ЕГЭ № 8</span>
      <button id="contents" aria-label="Содержание" aria-haspopup="dialog">${icon('M3 6h18M3 12h18M3 18h18')}<span>Содержание</span></button>
      <button id="expand" aria-label="На весь экран" title="На весь экран">${icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}</button></div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание</b><button id="close" aria-label="Закрыть">${icon('M5 5l14 14M19 5L5 19')}</button></div>
      ${menu}<button id="totals">Итоги</button><button id="reset">Сбросить прогресс этого занятия</button></dialog>
      <div class="rail" role="navigation" aria-label="Карточки">${cards.map((v,j)=>`<button style="--tone:${tones[v.kind]}" title="${j+1}. ${v.title}" aria-label="${j+1}. ${v.title}, ${statusText[status(v)]}" data-step="${v.id}" class="${['','started','solved'][status(v)]}" ${pos===j?'aria-current="step"':''}></button>`).join('')}</div>
      <article class="${fit.includes(id)?'projector-fit':''}"><div class="pair"><div><small>${kind}</small><h1>${t.title}</h1>
      <p>${t.text}</p>
      ${t.note?'<div class="note"><b>'+icon('M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M11 8h6M11 12h6')+'В тетрадь</b>'+t.note+'</div>':''}
      ${part?'<p><b>Шаг '+(d.part+1)+' из '+t.series.length+'</b><br>'+part[0]+'</p>':''}
      ${t.kind===3||(editor && pos>=groups[2][1])?'<p>Напиши программу и выведи одно число. Проверяется ответ.</p>':''}
      </div>${editor?deskView():panel(demo(id,t))}</div></article>
      <div class="foot"><button id="back">← Назад</button><button class="primary"></button></div>`;
    mode.bind();
    lessonUI.steps(get('.rail'));
    const dialog=get('dialog'),primary=get('.primary'),area=get('textarea');
    get('#contents').onclick=()=>lessonUI.contents(dialog);
    get('#close').onclick=()=>dialog.close();
    get('#reset').onclick=()=>{
      dialog.close();
      confirmStudyChange('Удалить код, ответы и прогресс занятия «'+title+'»?','Сбросить',()=>{state={};draw(0);});
    };
    get('#totals').onclick=()=>{dialog.close();totals();};
    all('[data-step]').forEach(b=>b.onclick=()=>draw(cards.findIndex(v=>v.id===b.dataset.step)));
    get('#back').onclick=()=>pos?draw(pos-1):location.hash='/class/11/lessons/python';
    if(get('.demo'))interactive(get('.demo'),id,d,save);
    config.bindExample?.(root,t,d,save);
    const out=get(editor?'.desk output':'.demo output');
    const message=(s,cls='')=>{out.textContent=s;out.className=cls;if(cls)lessonUI.reveal(out);};
    function refresh(){
      primary.textContent=graded&&!d.done?'Проверить':ends.includes(pos)?'Итоги':pos===11?transition:'Далее →';
      markStep(root,pos+1,!!d.done,true);
      get('.rail [aria-current]').setAttribute('aria-label',(pos+1)+'. '+t.title+', '+statusText[status(t)]);
      save();
    }
    const record=ok=>window.sborkaStudy?.record(name,id,d.code??d.fields.join(' '),ok);
    function pass(){
      if(part && d.part<t.series.length-1){
        d.part++;draw(pos);get('.desk output').textContent='Верно! Теперь измени программу для следующего шага.';return;
      }
      d.done=true;refresh();message(t.success||'Верно! Ответ совпал.','ok');record(true);
    }
    const fields=all('.demo input,.demo select');
    let run;
    if(editor){
      area.value=d.code;
      const paint=bindEditor(root,area,get('.paint'),get('.nums'),{mail:true});
      const busy=lessonUI.execution(root,area,primary,()=>run(false),()=>{cancel();message('Выполнение остановлено.');});
      function cancel(){stop?.();stop=null;busy(false);}
      area.oninput=()=>{
        cancel();paint();d.code=area.value;d.done=false;refresh();message('');
      };
      get('#restore').onclick=()=>{
        if(area.value!==t.code)confirmStudyChange('Вернуть исходную программу на этой карточке?','Восстановить',()=>{
          area.value=t.code;d.part=0;area.oninput();draw(pos);get('textarea').focus();
        });
      };
      run=check=>{
        const code=area.value;
        if(!code.trim())return message('Напиши программу перед запуском.','error');
        busy(true);
        stop=execute(code,[''],result=>{
          if(result.loading||result.running)return message(result.running?'Выполнение…':'Загрузка Python…');
          cancel();
          if(result.error)return message(result.error,'error');
          const r=result.results[0];
          if(r.kind){
            const hint={TypeError:'Проверь типы данных и аргументы функции.',NameError:'Проверь импорт и имена переменных.',SyntaxError:'Проверь кавычки, скобки и двоеточия.',IndexError:'Проверь индекс элемента.',IndentationError:'Проверь отступы внутри цикла и условия.'};
            return message('Строка '+r.line+'. '+r.kind+'. '+(hint[r.kind]||r.detail),'error');
          }
          const value=r.output.trim();
          if(!check)return message(value||'Нет вывода. Добавь print.');
          const expected=part?(part.length===3?words(part[1],part[2]).join(' '):String(part[1])):t.answer;
          if(t.accept?t.accept(value):value.replace(/\s+/g,' ')===expected){
            if((id==='index'||id==='first'||id==='three')&&value.split(/\r?\n/).length!==expected.split(' ').length)
              return message('Выведи каждое значение с новой строки.','error');
            return pass();
          }
          record(false);
          message(value?'Ответ не совпал. Проверь условие и формат вывода.':'Нет вывода. Добавь print.','error');
        });
      };
      paint();
    }else if(graded){
      d.fields??=fields.map(()=>'');
      fields.forEach((f,j)=>{
        f.value=d.fields[j];
        f.oninput=()=>{d.fields[j]=f.value;d.done=false;f.removeAttribute('aria-invalid');message('');refresh();};
      });
      run=()=>{
        const wrong=fields.filter((f,j)=>{
          const invalid=f.value.trim().toUpperCase()!==t.answer[j];
          f.setAttribute('aria-invalid',String(invalid));return invalid;
        });
        if(!wrong.length)return pass();
        wrong[0].focus();
        if(t.feedback && wrong[0].value.trim())return message(t.feedback(fields.indexOf(wrong[0])),'error');
        message('Проверь поле «'+wrong[0].getAttribute('aria-label')+'».','error');
      };
    }
    if(d.done&&graded)message(t.success||'Ответ уже проверен.','ok');
    refresh();
    primary.onclick=()=>{
      if(graded&&!d.done)return run(true);
      d.done=true;refresh();
      if(ends.includes(pos))totals();else draw(pos+1);
    };
    function totals(){

      stop?.();stop=null;
      const group=(title,from,to)=>{
        const list=cards.slice(from,to).filter(v=>v.kind>=2 && !v.explore);
        return '<h2>'+title+'</h2><p>Решено '+list.filter(v=>status(v)===2).length+' из '+list.length+'</p>'+list.map(v=>'<button data-go="'+cards.indexOf(v)+'">'+(status(v)===2?'✓ ':'')+v.title+'</button>').join('');
      };
      get('article').innerHTML='<h1>Итоги</h1><div class="pair"><div>'+group(...groups[0])+'</div><div>'+groups.slice(1).map(g=>group(...g)).join('')+'</div></div>';
      all('[data-go]').forEach(b=>b.onclick=()=>draw(Number(b.dataset.go)));
      get('#back').onclick=()=>draw(pos);
      primary.disabled=false;primary.textContent='К заданиям ЕГЭ № 8';primary.onclick=()=>location.hash='/ege/8';
      root.scrollTop=0;window.scrollTo(0,0);
    }
    root.scrollTop=0;window.scrollTo(0,0);
  }
  function keys(e){
    if(document.querySelector('dialog[open]')||e.target.closest('textarea,input,button,a,select,summary')||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
    const i=cards.findIndex(v=>v.id===state.current);
    if(e.key==='ArrowLeft')get('#back').click();
    if(e.key==='ArrowRight'&&i<cards.length-1)draw(i+1);
  }
  document.addEventListener('keydown',keys);
  draw(Math.max(0,cards.findIndex(v=>v.id===state.current)));
  return ()=>{stop?.();mode.destroy();document.removeEventListener('keydown',keys);document.body.classList.remove('recOpen');};
}
