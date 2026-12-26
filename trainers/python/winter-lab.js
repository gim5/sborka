import {styles, icon, tones, kinds, deskView, bindEditor} from '../recursion-lab.js';
import {cards as practiceCards, reserve} from './winter.js';
import {execute} from './runner.js';

const key = 'sborka.python.senior.winter11.v1';
const intro = {id:'intro', title:'31 декабря. Ночная смена'};
const cards = [intro, ...practiceCards];
const steps = [...cards, ...reserve];
const hero = new URL('./winter-art/post-office.webp', import.meta.url);
const stations = new URL('./winter-art/stations.webp', import.meta.url);
const stages = [
  ['Рейсы саней',['flightsDemo','sleigh','launch']],
  ['Закупка подарков',['shopDemo','compare','budget']],
  ['Сортировка писем',['codesDemo','copies','dispatch']],
  ['Журнал отправлений',['totals','addCity','journal','city']]
];
const station = c => {
  const index = stages.findIndex(([,ids])=>ids.includes(c.id));
  const title = ['dispatch','launch'].includes(c.id)?'Последний рейс':index>=0?stages[index][0]:c.id==='lights'?'Гирлянда':'Подарки';
  return {index:index>=0?index:c.id==='wish'?1:0,title};
};
const kind = c => c===intro ? 0 : c.scheme ? (['flightsDemo','codesDemo','totals'].includes(c.id) ? 0 : 1)
  : ['dispatch','launch'].includes(c.id) ? 3 : 2;
const old = ['flightsDemo','sleigh','shopDemo','compare','budget','codesDemo','copies','journal','city','dispatch','launch'];
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const scheme = c => '<pre class="scheme">'+esc(c.scheme.join('\n'))+'</pre>';
const skin = styles.replaceAll('#rec16','#mailLab') + `
#mailLab .bar {padding:8px;background:linear-gradient(90deg,#122a37 29%,#122a3700 42%,#122a3700 58%,#122a37 71%),url("${new URL('./village.svg',import.meta.url)}") center bottom / auto 100% no-repeat,#122a37;border-radius:12px}
#mailLab .bar a svg{width:42px;height:42px}
#mailLab .bar button{background:#0b1c2ee6;border-radius:10px}
#mailLab .bar b{text-shadow:0 1px 5px #000;color:#ffe7bd}
#mailLab .scheme{padding:14px;background:#19343e;color:#a6f2dc;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:12px;font:1em/1.6 monospace}
#mailLab .rail button.solved:before{background:#79edbe;box-shadow:0 0 8px #61e6bb77}
#mailLab .rail button[aria-current]:before{outline:2px solid #ffdc93;outline-offset:2px}
#mailLab .desk .stdin{position:static;color:#fff;background:#101b23;width:100%;height:auto;padding:5px 16px;resize:vertical;grid-area:auto;caret-color:white;-webkit-text-fill-color:currentColor}
#mailLab .stdinLabel{font-size:14px;color:#b9c9d6;padding:6px 16px;border-top:1px solid #36434a}
#mailLab .pair .format{font-size:.87em;color:#c3d2db}
#mailLab .pair .format b{color:#ffd69d}
#mailLab .desk .editor :is(.nums,.paint,textarea){height:clamp(10em,28vh,19em)}
#mailLab .desk{align-self:start}
#mailLab .bar button,#mailLab .tools button{flex-shrink:0}
#mailLab .bar{flex-wrap:nowrap}
#mailLab dialog pre{white-space:pre-wrap;overflow-wrap:anywhere}
#mailLab .error{color:#ffac98}
#mailLab .ok{color:#83e5bd}
@media(max-width:800px){#mailLab .bar b{font-size:16px;line-height:1.15}#mailLab .bar{background:linear-gradient(90deg,#122a37aa,transparent),url("${new URL('./village.svg',import.meta.url)}") center bottom/cover}#mailLab .tools{font-size:13px}}
/* The same winter scene remains behind the lesson in both fullscreen implementations. */
body.recOpen:has(#mailLab){background:#10232d}
#mailLab.rLab,#mailLab.rLab.wide,#mailLab.rLab:fullscreen{
  color:#fff2df;background-color:#10232d;
  background-image:linear-gradient(100deg,#101f2a 3%,#112631f5 30%,#10232dba 67%,#10232d74),url("${hero}");
  background-position:center,right center;background-size:cover;background-repeat:no-repeat;
  border-radius:18px;padding:12px clamp(14px,2.4vw,36px) 2px;min-height:calc(100vh - 106px);
}
#mailLab.rLab.wide,#mailLab.rLab:fullscreen{
  border-radius:0;min-height:100%;overflow:auto;padding:12px 4vw 2px;
}
#mailLab::backdrop{background:#10232d}
#mailLab.rLab .bar{background:#122b37e8;border:1px solid #e6c39b33;border-radius:14px}
#mailLab.rLab .bar b{color:#ffe0a6}
#mailLab.rLab .rail{position:relative;gap:3px;margin:6px 0 0;background:linear-gradient(#c9a57755,#c9a57755) center 45% / 100% 1px no-repeat}
#mailLab.rLab .rail button{position:relative;min-height:34px;padding:8px 0}
#mailLab.rLab .rail button:before{width:9px;height:13px;margin:auto;border-radius:5px 5px 7px 7px;opacity:.72;background:var(--tone);box-shadow:0 0 8px var(--tone)}
#mailLab.rLab .rail button.solved:before{background:#8ff0b2;opacity:1;box-shadow:0 0 10px #8ff0b2}
#mailLab.rLab .rail button[aria-current]:before{opacity:1;outline:1px solid #fff3cc;outline-offset:3px;box-shadow:0 0 14px var(--tone)}
#mailLab.rLab article{padding-top:16px}
#mailLab.rLab .desk{border-color:#9bb6af36;background:#121a20}
#mailLab.rLab .primary{background:#ffbc83;color:#332318;border-radius:10px}
#mailLab .stagecap{display:flex;align-items:center;gap:12px;margin-bottom:8px}
#mailLab .stagecap small{color:#ffe2b4;font-weight:600;display:block}
#mailLab .stagecap .station-art,#mailLab .mission .station-art{
  flex:0 0 auto;width:72px;height:80px;border-radius:12px;
  background-image:url("${stations}");background-size:400% 100%;
  background-position:var(--station) center;background-repeat:no-repeat;
  border:1px solid #e6c39b44;
}
#mailLab .stagecap .station-art{width:68px;height:76px}
#mailLab .stagecap span small:last-child{font-size:13px;color:#b8d5d4}
#mailLab .intro{display:grid;grid-template-columns: minmax(0,1fr) minmax(0,1fr);gap:clamp(16px,3vw,48px);align-items:center}
#mailLab .intro h1{color:#ffe2b4;font-size:clamp(31px,3.2vw,44px);max-width:12em}
#mailLab .intro p{max-width:44ch;margin:8px 0;color:#f5e9d8;font-size:clamp(17px,1.35vw,20px);line-height:1.45}
#mailLab .intro img{width:100%;height:auto;display:block;aspect-ratio:3/2;object-fit:cover;border:1px solid #f1c99b66;border-radius:18px;box-shadow:0 14px 40px #0005}
#mailLab .mission{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:14px 0 8px}
#mailLab .mission li{display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;font-size:13px;line-height:1.25;color:#ffe4bd}
#mailLab .mission .station-art{width:100%;max-width:64px;height:auto;aspect-ratio:3/4}
#mailLab .intro .mission-end{font-weight:600;color:#ffddaa}
@media(max-width:800px){
 #mailLab.rLab,#mailLab.rLab:fullscreen,#mailLab.rLab.wide{padding:10px 12px 2px;background-position:center,65% bottom}
 #mailLab .intro{grid-template-columns:1fr;gap:13px}
 #mailLab .intro img{max-height:300px;object-position:center}
 #mailLab .intro h1{margin-bottom:10px}
 #mailLab .mission{margin:12px 0}
 #mailLab .stagecap .station-art{width:52px;height:60px}
 #mailLab .stagecap{gap:9px;margin-bottom:4px}
 #mailLab .rail{gap:1px}
 #mailLab.rLab .rail button{min-width:0}
 #mailLab.rLab .rail button:before{width:6px;height:10px}
}

`;
export function mount(root,logo) {
  const storage = window.sborkaStudy?.storage ?? localStorage;
  let data={}, stop, current;
  try {data=JSON.parse(storage.getItem(key)) || {};} catch {}
  const previous = data.winterOrder ? old : [...old.slice(0,9),'launch','dispatch'];
  const save=()=>{try{storage.setItem(key,JSON.stringify(data));}catch{if(get('output'))get('output').textContent='Не удалось сохранить работу.'}};
  const get=s=>root.querySelector(s);
  const done=c=>c.cases && data[c.id]?.done;
  root.classList.add('rLab');
  document.body.classList.add('recOpen');
  function wide(on){
    root.classList.toggle('wide',on);
    document.body.classList.toggle('recWide',on);
  }
  const art = index=>`<span class="station-art" style="--station:${index*100/3}%" aria-hidden="true"></span>`;
  const introduction = `<div class="intro"><div>
    <small>Письма, подарки и Python</small>
    <h1>${intro.title}</h1>
    <p>До полуночи остались считаные часы. Письма и подарки ещё на почте. Ты – программист ночной смены.</p>
    <p>Помоги почте выполнить четыре задачи:</p>
    <ul class="mission">${stages.map(([title],index)=>`<li>${art(index)}${title}</li>`).join('')}</ul>
    <p class="mission-end">В финале – программа последнего рейса.</p>
    </div><img src="${hero}" alt="Заснеженная новогодняя почта, сани с подарками, красный почтовый ящик и тёплый свет в окнах" width="1360" height="907"></div>`;
  function draw(c){
    stop?.();
    current=c;
    const set=reserve.includes(c)?reserve:cards;
    const i=set.indexOf(c), d=data[c.id]??={};
    const sample=c.code||'';
    const input=c.cases?.[0][0]||c.input||'';
    data.mailStep=c.id;
    if(set===cards)data.mailMain=c.id;
    const menu=list=>list.map(x=>`<button data-id="${x.id}" style="--tone:${tones[kind(x)]}" ${x===c?'aria-current="step"':''}><span class="index">${done(x)?'✓':list.indexOf(x)+1}</span>${x.title}</button>`).join('');
    root.style.setProperty('--tone',tones[kind(c)]);
    const stage = station(c);
    root.innerHTML=`<style>${skin}</style>
      <div class="bar"><a href="#/class/11/lessons/python" aria-label="К урокам">${logo}</a><b>Новогодняя почта на Python</b>
      <button id="contents" aria-label="Содержание урока">${icon('M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1')}<span>Содержание</span></button>
      <button id="expand" aria-label="Полноэкранный режим">${icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}</button></div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание урока</b><button id="close" aria-label="Закрыть">✕</button></div>
      ${menu(cards)}<h3>Доп</h3>${menu(reserve)}
      <details><summary>Конспект</summary>${cards.filter(x=>x.scheme).map(x=>'<h3>'+x.title+'</h3>'+scheme(x)+'<pre>'+esc(x.code)+'</pre>').join('')}</details>
      <button id="reset">Сбросить прогресс урока</button></dialog>
      <div class="rail" role="navigation" aria-label="Этапы урока">${set.map((x,j)=>`<button title="${j+1}. ${x.title}" aria-label="${j+1}. ${x.title}" data-id="${x.id}" class="${done(x)?'solved':''}" style="--tone:${tones[kind(x)]}" ${x===c?'aria-current="step"':''}></button>`).join('')}</div>
      <article>${c===intro?introduction:`<div class="pair"><div><div class="stagecap">${art(stage.index)}<span><small>${stage.title}</small><small>${set===reserve?'Доп':kinds[kind(c)]}</small></span></div><h1>${c.title}</h1>
      ${c.scheme?scheme(c):''}${c.text.split('\n').map(x=>'<p>'+esc(x).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>')+'</p>').join('')}
      ${c.cases?`<p class="format"><b>Ввод</b> ${c.format}</p><p class="format"><b>Вывод</b> ${c.result}</p>`:''}</div>
      ${deskView()}</div>`}</article>
      <div class="foot">${i?'<button id="back">← Назад</button>':''}<button class="primary"></button></div>`;
    const dialog=get('dialog'),primary=get('.primary');
    lessonUI.steps(root.querySelector('.rail'));
    get('#contents').onclick=()=>{dialog.showModal();get('dialog [aria-current]').scrollIntoView({block:'center'})};
    get('#close').onclick=()=>dialog.close();
    root.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>draw(steps.find(x=>x.id===b.dataset.id)));
    get('#reset').onclick=()=>{
      if(confirm('Удалить код, ввод и прогресс Новогодней почты вместе с разделом «Доп»? История в кабинете сохранится.')){
        data={};draw(cards[0]);
      }
    };
    get('#expand').onclick=()=>{
      if(document.fullscreenElement)return document.exitFullscreen();
      if(root.classList.contains('wide'))return wide(false);
      if(!document.fullscreenEnabled)return wide(true);
      root.requestFullscreen().catch(()=>{if(root.isConnected)wide(true)});
    };
    if(c===intro){
      primary.textContent='Начать смену →';
      primary.onclick=()=>draw(cards[1]);
      save();root.scrollTop=0;window.scrollTo(0,0);
      return;
    }
    const area=get('.editor textarea'),out=get('output'),run=get('#run');
    area.value=d.code??sample;
    const paint=bindEditor(root,area,get('.paint'),get('.nums'),{mail:true});
    const message=(v,cls='')=>{out.textContent=v;out.className=cls};
    const cancel=()=>{stop?.();stop=null;primary.disabled=run.disabled=false};
    function refresh(){
      primary.textContent=c.cases&&!done(c)?'Проверить':i===set.length-1?'Итоги':'Далее →';
      get('.rail [aria-current]').classList.toggle('solved',!!done(c));
      get('dialog [aria-current] .index').textContent=done(c)?'✓':i+1;
    }
    let stdin;
    if(input){
      get('.terminal').insertAdjacentHTML('beforebegin','<label class="stdinLabel" for="mailInput">Ввод</label><textarea id="mailInput" class="stdin" spellcheck="false"></textarea>');
      stdin=get('.stdin');
      stdin.value=d.input??input;
      stdin.rows=Math.min(5,stdin.value.split('\n').length);
      stdin.oninput=()=>{cancel();d.input=stdin.value;message('');save()};
    }
    area.oninput=()=>{cancel();d.code=area.value;delete d.done;paint();refresh();message('');save()};
    area.onkeydown=e=>{
      if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run.click();return}
      if(e.key==='Enter'||e.key==='Tab'&&!e.shiftKey){
        e.preventDefault();
        const line=area.value.slice(0,area.selectionStart).split('\n').pop();
        area.setRangeText(e.key==='Tab'?'    ':'\n'+line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':''),area.selectionStart,area.selectionEnd,'end');
        area.oninput();
      }
    };
    function test(check){
      const code=area.value;
      if(!code.trim())return message('Напиши программу и выведи результат через print().','error');
      if(code.includes('...'))return message('Замени многоточие выражением.','error');
      run.disabled=primary.disabled=true;
      message('Загрузка Python…');
      const inputs=check?c.cases.map(x=>x[0]):[stdin?.value||''];
      stop=execute(code,inputs.map(x=>x?x+'\n':''),r=>{
        if(r.loading||r.running)return;
        cancel();
        if(r.error)return message(r.error,'error');
        const j=r.results.findIndex((v,n)=>v.kind||check&&v.output.trim()!==c.cases[n][1]);
        if(check)window.sborkaStudy?.record('python','winter11:'+c.id,code,j<0);
        const err=r.results[j];
        if(err?.kind){
          const hint={SyntaxError:'Проверь скобки и двоеточия.',IndentationError:'Проверь отступы внутри блока.',ValueError:'Проверь формат входных данных.',NameError:'Проверь имена переменных.',EOFError:'Закончились входные данные.',TypeError:'Проверь типы значений.'};
          return message('Строка '+err.line+'. '+(hint[err.kind]||err.detail),'error');
        }
        if(!check)return message(r.results[0].output||'Нет вывода.');
        if(j>=0)return message('Ошибка на тесте '+(j+1)+'. '+(kind(c)===3?'Проверь результат и формат вывода.':c.cases[j][2]||'Сверь вывод с условием.'),'error');
        d.done=true;d.code=code;save();refresh();message('Верно! Все тесты пройдены.','ok');
      });
    }
    run.onclick=()=>test(false);
    primary.onclick=()=>{
      if(c.cases&&!done(c))return test(true);
      if(set[i+1])return draw(set[i+1]);
      cancel();
      const jobs=set.filter(x=>x.cases),left=jobs.filter(x=>!done(x));
      get('article').innerHTML=`<small>Итоги</small><h1>${left.length?'Остались задания':set===cards?'Почта отправлена. С Новым годом!':'Дополнительные задания решены'}</h1>Решено ${jobs.length-left.length} из ${jobs.length}`;
      primary.textContent=left.length?'К пропущенному заданию':set===cards?'Доп →':'К уроку';
      primary.onclick=()=>draw(left[0]||(set===cards?reserve[0]:cards.find(x=>x.id===data.mailMain)||cards[0]));
      get('#back').onclick=()=>draw(c);
    };
    if(i)get('#back').onclick=()=>draw(set[i-1]);
    get('#restore').onclick=()=>{
      if((area.value!==sample||stdin&&stdin.value!==input)&&confirm('Вернуть исходный код и ввод этого шага?')){
        delete data[c.id];draw(c);
      }
    };
    paint();refresh();save();
    message(done(c)?'Все тесты пройдены.':c.cases?'Пример вывода для исходного ввода\n'+c.cases[0][1]:'Запусти пример.');
    root.scrollTop=0;window.scrollTo(0,0);
  }
  function keys(e){
    if(get('dialog').open||e.target.closest('textarea,input')||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape')wide(false);
    const set=cards.includes(current)?cards:reserve;
    if(e.key==='ArrowLeft')get('#back')?.click();
    if(e.key==='ArrowRight'&&set[set.indexOf(current)+1])draw(set[set.indexOf(current)+1]);
  }
  draw(steps.find(c=>c.id===(data.mailStep||previous[data.last]))||cards[0]);
  document.addEventListener('keydown',keys);
  return ()=>{stop?.();wide(false);document.body.classList.remove('recOpen');document.removeEventListener('keydown',keys)};
}
