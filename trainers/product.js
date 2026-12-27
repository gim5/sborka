import {execute} from './python/runner.js';
import {styles, icon, tones, kinds, deskView, bindEditor, menuItem, markStep} from './recursion-lab.js?v=52';
import {cards} from './product-data.js';

const css=styles.replaceAll('#rec16','#product8')+`
#product8 article{overflow-wrap:anywhere}
#product8 .bar{gap:8px}
#product8 .bar b{flex:1}
#product8 .bar a{color:#ffd2a5}
#product8 small,#product8 article b{color:var(--tone)}
#product8 .note{border-left:3px solid #ffbd83;padding:0 0 0 16px;margin:20px 0}
#product8 .note b{display:block;color:#ffbd83}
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
#product8 .trace span{font-size:clamp(14px,1.4vw,20px)}
@media(min-width:721px){
 #product8.rLab .editor{grid-template-rows:1fr;min-height:17em}
 #product8.rLab .editor :is(.nums,.paint,textarea){height:100%;position:absolute;inset:0}
 #product8.rLab .editor .nums{grid-area:1/1/2/2;width:100%;box-sizing:border-box;text-align:right;padding-right:10px}
}
#product8 dialog h3{margin:14px 0 4px;color:#ffce9c;font-size:17px}
#product8 .foot{justify-content:space-between}
#product8 .foot .primary{margin-left:auto}
#product8 .demo .trace{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:12px 0}
#product8 .trace span{border-radius:8px;padding:4px 0}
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
const nav='<div class="row"><button id="prev">Назад</button><button id="next">Вперёд</button><button id="play">Авто</button></div>';
const pies=['cabbage','cherry','apple'];
const names=['Капуста','Вишня','Яблоко'];
function demo(id){
  switch(id){
    case 'breakfast':return '<h2>Выбери пирожок</h2><div class="pies">'+pies.map((p,j)=>`<button>${image(p)}${names[j]}</button>`).join('')+'</div><p>Сок или чай?</p><div id="combos" aria-live="polite"></div><button id="all">Все варианты</button>';
    case 'codes':return table([['','1','2','3'],...['А','Б'].map(c=>[c,...[1,2,3].map(n=>field(c+' и '+n))])])+'<p>Всего кодов '+field('Всего кодов')+'</p>';
    case 'powers':return table([['Алфавит','Длина','Слов'],...['АБ','АБВ','КОТ','0–9'].map((s,j)=>[s,[3,4,5,4][j],field('Слов из '+s)])]);
    case 'words':return '<h2>Три позиции</h2><div class="row letters"><button>А</button><button>Б</button><button>В</button></div><p>Нажми на букву, чтобы сменить её</p><div class="big">3 · 3 · 3 = 3³ = 27</div><p>Все слова с этой первой буквой</p><div id="group"></div>';
    case 'loops':case 'order':case 'count':return (id==='order'?'<div class="row"><label>Алфавит <select id="abc"><option>АБВ</option><option>ВБА</option><option>АБ</option><option>АБВГ</option></select></label><label>Длина <select id="length"><option>2</option><option>3</option><option>4</option></select></label></div>':'')+'<div class="trace"></div><div aria-live="polite" id="step"></div>'+nav;
    case 'tuple':return `<pre>a = <b class="square">[</b>'К', 'О', 'Т'<b class="square">]</b>  # список
p = <b class="round">(</b>'К', 'О', 'Т'<b class="round">)</b>  # кортеж
s = 'КОТ'            # строка</pre>`+table([['Список','Кортеж','Результат'],['a[0]','p[0]','К'],['a[-1]','p[-1]','Т'],['len(a)','len(p)',3],['a.count("К")','p.count("К")',1]])+'<p>Проверь индекс</p><div class="row">'+[0,1,2,-1].map(n=>'<button>p['+n+']</button>').join('')+'</div>';
    case 'join':return '<h2>Из кортежа в строку</h2><code>("К", "О", "Т")</code><p>"'+field('Разделитель')+'".join(p)</p><div class="row"><button>Без пробела</button><button>Пробел</button><button>Дефис</button></div>';
  }
}
function interactive(box,id){
  let timer;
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
  if(one('.trace')){
    let list=id==='loops'?['А1','А2','А3','Б1','Б2','Б3']:id==='order'?words('АБВ',2):words('КОД',4);
    const fits=w=>id==='order'?w[0]==='Б':w.split('О').length===2;
    let n=0;
    function show(){
      const w=list[n],start=Math.max(0,n-7);
      one('.trace').innerHTML=list.slice(start,start+12).map(v=>'<span class="'+(v===w?'active':'')+'">'+v+'</span>').join('');
      one('#step').innerHTML='<p>'+(id==='loops'?'a = '+w[0]+', b = '+w[1]+' → '+w:'Номер '+(n+1)+' / '+list.length+'<br>'+w+(fits(w)?' подходит':' не подходит')+'<br>Подошло слов: '+list.slice(0,n+1).filter(fits).length)+'</p>';
      one('#prev').disabled=!n;one('#next').disabled=n===list.length-1;
    }
    one('#prev').onclick=()=>{n--;show();};
    one('#next').onclick=()=>{n++;show();};
    for(const select of box.querySelectorAll('select'))select.onchange=()=>{
      if(timer)play.click();
      list=words(one('#abc').value,Number(one('#length').value));
      n=0;show();
    };
    const play=one('#play');
    play.onclick=()=>{
      if(timer){clearInterval(timer);timer=null;play.textContent='Авто';return;}
      if(n===list.length-1)n=0;
      show();play.textContent='Пауза';
      timer=setInterval(()=>{
        if(n<list.length-1){n++;show();}
        if(n===list.length-1)play.click();
      },900);
    };
    show();
  }
  return ()=>clearInterval(timer);
}

const headings={0:'1. От правила умножения к Python',6:'Модуль itertools и кортежи',12:'2. Отбор слов',18:'Нумерация',21:'Самостоятельная работа',24:'Домашнее задание',27:'Дополнительная практика'};
const panel=html=>'<div class="demo">'+html+'<output aria-live="polite"></output></div>';
const statusText=['Не начато','Начато','Выполнено'];
export function mount(root){
  const storage=window.sborkaStudy?.storage??localStorage;
  const key='sborka.product.v1';
  let state={};
  try{state=JSON.parse(storage.getItem(key))||{};}catch{}
  const save=()=>{try{storage.setItem(key,JSON.stringify(state));}catch{}};
  const get=s=>root.querySelector(s);
  const all=s=>[...root.querySelectorAll(s)];
  root.classList.add('rLab');
  document.body.classList.add('recOpen');
  const mode=lessonUI.display(root);
  let stop,stopDemo;
  const status=t=>state[t.id]?.done?2:state[t.id]?1:0;
  function draw(pos){
    stopDemo?.();stop?.();stop=null;
    const t=cards[pos],id=t.id;
    const d=state[id]??={code:state[t.carry]?.code??t.code,part:0};
    state.current=id;
    save();
    const editor=t.code!=null;
    const graded=t.kind>=2;
    const part=t.series?.[d.part];
    const menu=cards.map((v,j)=>(headings[j]?'<h3>'+headings[j]+'</h3>':'')+menuItem('step',v.id,j+1,v.title,v.kind,pos===j,status(v)===2,!!status(v))).join('');
    const group=pos<12?'Урок 1':pos<24?'Урок 2':pos<27?'Домашнее задание':'Дополнительно';
    root.style.setProperty('--tone',tones[t.kind]);
    root.innerHTML=`<style>${css}</style>
      <div class="bar"><a href="#/class/11/lessons/python" aria-label="К урокам Python" title="К урокам Python">${icon('M19 12H4m7-7-7 7 7 7')}<img width="42" height="42" src="class-art/python-product.webp" alt=""></a>
      <b>Перебор с повторениями</b><span class="tag">ЕГЭ № 8</span>
      <button id="contents" aria-label="Содержание" aria-haspopup="dialog">${icon('M3 6h18M3 12h18M3 18h18')}<span>Содержание</span></button>
      <button id="expand" aria-label="На весь экран" title="На весь экран">${icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}</button></div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание</b><button id="close" aria-label="Закрыть">${icon('M5 5l14 14M19 5L5 19')}</button></div>
      ${menu}<button id="totals">Итоги</button><button id="reset">Сбросить прогресс этого занятия</button></dialog>
      <div class="rail" role="navigation" aria-label="Карточки">${cards.map((v,j)=>`<button style="--tone:${tones[v.kind]}" title="${j+1}. ${v.title}" aria-label="${j+1}. ${v.title}, ${statusText[status(v)]}" data-step="${v.id}" class="${['','started','solved'][status(v)]}" ${pos===j?'aria-current="step"':''}></button>`).join('')}</div>
      <article><div class="pair"><div><small>${group} / ${kinds[t.kind]}</small><h1>${t.title}</h1>
      <p>${t.text}</p>
      ${t.note?'<div class="note"><b>В тетрадь</b>'+t.note+'</div>':''}
      ${part?'<p><b>Шаг '+(d.part+1)+' из '+t.series.length+'</b><br>'+part[0]+'</p>':''}
      ${['loops','count'].includes(id)?panel(demo(id)):''}
      ${t.kind===3||pos>=24?'<p>Напиши программу и выведи одно число. Проверяется ответ.</p>':''}
      </div>${editor?deskView():panel(demo(id))}</div></article>
      <div class="foot"><button id="back">← Назад</button><button class="primary"></button></div>`;
    mode.bind();
    lessonUI.steps(get('.rail'));
    const dialog=get('dialog'),primary=get('.primary'),area=get('textarea');
    get('#contents').onclick=()=>lessonUI.contents(dialog);
    get('#close').onclick=()=>dialog.close();
    get('#reset').onclick=()=>{
      dialog.close();
      confirmStudyChange('Удалить код, ответы и прогресс занятия «Перебор с повторениями»?','Сбросить',()=>{state={};draw(0);});
    };
    get('#totals').onclick=()=>{dialog.close();totals();};
    all('[data-step]').forEach(b=>b.onclick=()=>draw(cards.findIndex(v=>v.id===b.dataset.step)));
    get('#back').onclick=()=>pos?draw(pos-1):location.hash='/class/11/lessons/python';
    if(get('.demo'))stopDemo=interactive(get('.demo'),id);
    const out=get(editor?'.desk output':'.demo output');
    const message=(s,cls='')=>{out.textContent=s;out.className=cls;if(cls)lessonUI.reveal(out);};
    function refresh(){
      primary.textContent=graded&&!d.done?'Проверить':pos===23||pos===26||pos===27?'Итоги':pos===11?'К уроку 2 →':'Далее →';
      markStep(root,pos+1,!!d.done,true);
      get('.rail [aria-current]').setAttribute('aria-label',(pos+1)+'. '+t.title+', '+statusText[status(t)]);
      save();
    }
    const record=ok=>window.sborkaStudy?.record('product',id,d.code??d.fields.join(' '),ok);
    function pass(){
      if(part && d.part<t.series.length-1){
        d.part++;draw(pos);get('.desk output').textContent='Верно! Теперь измени программу для следующего шага.';return;
      }
      d.done=true;refresh();message('Верно! Ответ совпал.','ok');record(true);
    }
    const fields=all('.demo input');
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
          if(value.replace(/\s+/g,' ')===expected){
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
        wrong[0].focus();message('Проверь поле «'+wrong[0].getAttribute('aria-label')+'».','error');
      };
    }
    if(d.done&&graded)message('Ответ уже проверен.','ok');
    refresh();
    primary.onclick=()=>{
      if(graded&&!d.done)return run(true);
      d.done=true;refresh();
      if([23,26,27].includes(pos))totals();else draw(pos+1);
    };
    function totals(){
      stopDemo?.();
      stop?.();stop=null;
      const group=(title,from,to)=>{
        const list=cards.slice(from,to).filter(v=>v.kind>=2);
        return '<h2>'+title+'</h2><p>Решено '+list.filter(v=>status(v)===2).length+' из '+list.length+'</p>'+list.map(v=>'<button data-go="'+cards.indexOf(v)+'">'+(status(v)===2?'✓ ':'')+v.title+'</button>').join('');
      };
      get('article').innerHTML='<h1>Итоги</h1><div class="pair"><div>'+group('Практика',0,21)+'</div><div>'+group('Самостоятельная работа',21,24)+group('Домашнее задание',24,27)+group('Дополнительно',27,28)+'</div></div>';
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
  return ()=>{stopDemo?.();stop?.();mode.destroy();document.removeEventListener('keydown',keys);document.body.classList.remove('recOpen');};
}
