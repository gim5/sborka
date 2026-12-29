// Общая оболочка урока программирования. Перенесена из product.js без изменения эталона.
import {execute} from './python/runner.js';
import {judge} from './python/judge.js';
import {styles, icon, tones, kinds, deskView, bindEditor, menuItem, markStep} from './recursion-lab.js?v=52';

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

const words=(abc,n)=>Array.from({length:n}).reduce(list=>list.flatMap(w=>[...abc].map(c=>w+c)),['']);
const panel=html=>'<div class="demo">'+(html??'')+'<output aria-live="polite"></output></div>';
const statusText=['Не начато','Начато','Выполнено'];

// Для новых уроков используйте этот вход, а не совместимый mountCounting.
// Контент — доверенная разметка из файлов урока; введённые учеником данные выводятся только как текст.
export function mountProgrammingLesson(root,config){
  const {name,title,cards,backHref,finishHref,iconSrc}=config;
  if(!root?.id || !/^[a-z][a-z0-9-]*$/.test(root.id) ||
     !/^[a-z][a-z0-9-]*$/.test(name) || !title || !cards?.length ||
     !backHref?.startsWith('#/') || !finishHref?.startsWith('#/') || !iconSrc)
    throw Error('Укажите root.id, name, title, cards, iconSrc и маршруты урока.');
  const ids=new Set();
  for(const card of cards){
    if(!/^[a-z][a-z0-9-]*$/.test(card.id)||['current','revised','constructor','prototype'].includes(card.id)||
       ids.has(card.id)|| !Number.isInteger(card.kind)||card.kind<0||card.kind>3||!card.title||!card.text)
      throw Error('Некорректная или повторная карточка: '+card.id);
    if(card.carry&&!ids.has(card.carry))throw Error('carry должен указывать на предыдущую карточку: '+card.id);
    ids.add(card.id);
    if(card.kind>=2&&!card.explore){
      if(card.code!=null){
        const validTests=Array.isArray(card.tests)&&card.tests.length>0&&card.tests.every(t=>
          Array.isArray(t)&&t.length===2&&t.every(v=>typeof v==='string'));
        if(!validTests&&!(card.answerOnly===true&&typeof card.answer==='string'))
          throw Error('Для проверки программы нужны tests [ввод, вывод] или явный answerOnly: '+card.id);
        if(validTests&&card.tests.some(t=>t[0]!=='')&&card.tests.length<2)
          throw Error('Для программы с вводом требуется не менее двух тестов: '+card.id);
      }else if(!Array.isArray(card.fields)||!card.fields.length||!Array.isArray(card.answer)||
        card.fields.length!==card.answer.length||card.answer.some(v=>typeof v!=='string')){
        throw Error('Для проверяемых полей нужны fields и строковые answer: '+card.id);
      }
    }
  }
  const escaped=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const defaultPanel=(_id,t)=> (t.visual||'')+(t.fields||[]).map(label=>
    '<label class="ask">'+escaped(label)+' <input autocomplete="off" aria-label="'+escaped(label)+'"></label>').join('');
  return mountCounting(root,{
    ...config,standard:true,backLabel:config.backLabel||'К урокам',
    finishLabel:config.finishLabel||'К урокам',headings:config.headings||{},
    fit:config.fit||cards.map(t=>t.id),ends:[cards.length-1],
    groups:config.groups||[['Задания',0,cards.length]],
    demo:config.demo||defaultPanel,interactive:config.interactive||(()=>{})
  });
}

// Совместимый вход для уже опубликованных product и permutations.
export function mountCounting(root,config){
  const {cards,headings,demo,interactive,migrate,name,title,ends,transition,fit,groups}=config;
  const sharedStyle=config.standard?`
  #product8 .pair {grid-template-columns:minmax(0,45fr) minmax(0,55fr)}
  #product8 .desk .stdin{display:grid;gap:6px;padding:8px 16px;font-size:15px;color:var(--muted)}
  #product8.rLab .desk .stdin textarea{color:var(--text);background:var(--inset);position:static;inset:auto;height:3.3em;width:100%;min-height:44px;resize:vertical;border:1px solid var(--control-line);border-radius:8px;padding:6px 10px;box-sizing:border-box;font:16px/1.35 Consolas,monospace}
  #product8 .desk .stdin textarea:focus-visible{outline:2px solid var(--focus)}
  #product8 .demo .ask{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  #product8 .demo .ask input{max-width:100%;width:100px}
  #product8 .pair.single{display:block}
  #product8 .foot button:focus-visible,#product8 .bar button:focus-visible,#product8 .rail button:focus-visible{outline:2px solid var(--focus)}
  @media(max-width:720px){#product8 .bar button span{display:none}#product8 .desk{margin-top:16px}}
  `:'';
  const sheet=(css+sharedStyle).replaceAll('#product8','#'+root.id)+(config.css||'');
  const backHref=config.backHref||'#/class/11/lessons/python',backLabel=config.backLabel||'К урокам Python';
  const finishHref=config.finishHref||'#/ege/8',finishLabel=config.finishLabel||'К заданиям ЕГЭ № 8';

  const storage=config.preview?localStorage:(window.sborkaStudy?.storage??localStorage);
  const key=`sborka.${name}.v1`;
  let state={};
  try{state=JSON.parse(storage.getItem(key))||{};}catch{}
  migrate?.(state);
  const save=()=>{try{storage.setItem(key,JSON.stringify(state));}catch{}};
  const get=s=>root.querySelector(s);
  const all=s=>[...root.querySelectorAll(s)];
  root.classList.add('rLab');
  if(config.standard)root.classList.add('programming-standard');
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
      <div class="bar"><a href="${backHref}" aria-label="${backLabel}" title="${backLabel}">${icon('M19 12H4m7-7-7 7 7 7')}<img width="42" height="42" src="${config.iconSrc||'class-art/python-'+name+'.webp'}" alt=""></a>
      <b>${title}</b>${(config.standard?config.tag:(config.tag||'ЕГЭ № 8'))?'<span class="tag">'+(config.tag||'ЕГЭ № 8')+'</span>':''}
      <button id="contents" aria-label="Содержание" aria-haspopup="dialog">${icon('M3 6h18M3 12h18M3 18h18')}<span>Содержание</span></button>
      <button id="expand" aria-label="На весь экран" title="На весь экран">${icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')}</button></div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание</b><button id="close" aria-label="Закрыть">${icon('M5 5l14 14M19 5L5 19')}</button></div>
      ${menu}<button id="totals">Итоги</button><button id="reset">Сбросить прогресс этого занятия</button></dialog>
      <div class="rail" role="navigation" aria-label="Карточки">${cards.map((v,j)=>`<button style="--tone:${tones[v.kind]}" title="${j+1}. ${v.title}" aria-label="${j+1}. ${v.title}, ${statusText[status(v)]}" data-step="${v.id}" class="${['','started','solved'][status(v)]}" ${pos===j?'aria-current="step"':''}></button>`).join('')}</div>
      <article class="${fit.includes(id)?'projector-fit':''}"><div class="pair"><div><small>${kind}</small><h1>${t.title}</h1>
      <p>${t.text}</p>
      ${t.note?'<div class="note"><b>'+icon('M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M11 8h6M11 12h6')+'В тетрадь</b>'+t.note+'</div>':''}
      ${part?'<p><b>Шаг '+(d.part+1)+' из '+t.series.length+'</b><br>'+part[0]+'</p>':''}
      ${config.standard?(t.answerOnly&&editor?'<p>Проверяется конечный ответ, а не способ решения.</p>':''):
        (t.kind===3||(editor && pos>=groups[2][1])?'<p>Напиши программу и выведи одно число. Проверяется ответ.</p>':'')}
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
    get('#back').onclick=()=>pos?draw(pos-1):location.assign(backHref);
    if(get('.demo'))interactive(get('.demo'),id,d,save);
    config.bindExample?.(root,t,d,save);
    const out=get(editor?'.desk output':'.demo output');
    const message=(s,cls='')=>{out.textContent=s;out.className=cls;if(cls)lessonUI.reveal(out);};
    function refresh(){
      primary.textContent=graded&&!d.done?'Проверить':ends.includes(pos)?'Итоги':config.standard?'Далее →':pos===11?transition:'Далее →';
      markStep(root,pos+1,!!d.done,true);
      get('.rail [aria-current]').setAttribute('aria-label',(pos+1)+'. '+t.title+', '+statusText[status(t)]);
      save();
    }
    const record=ok=>{if(!config.preview)window.sborkaStudy?.record(name,id,d.code??d.fields?.join(' ')??'',ok);};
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
      const tests=config.standard?t.tests:null;
      const needsInput=config.standard&&(t.stdin!==undefined||tests?.some(test=>test[0]!==''));
      let stdin;
      if(needsInput){
        const label=document.createElement('label');
        label.className='stdin';label.textContent='Входные данные для запуска';
        stdin=document.createElement('textarea');stdin.setAttribute('aria-label','Входные данные');
        stdin.value=d.stdin??t.stdin??tests?.[0]?.[0]??'';
        label.append(stdin);get('.terminal').before(label);
      }
      const paint=bindEditor(root,area,get('.paint'),get('.nums'),{mail:true});
      const busy=lessonUI.execution(root,area,primary,()=>run(false),()=>{cancel();message('Выполнение остановлено.');});
      function cancel(){stop?.();stop=null;busy(false);}
      if(stdin)stdin.oninput=()=>{cancel();d.stdin=stdin.value;save();message('');};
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
        stop=execute(code,check&&tests?tests.map(test=>test[0]):[stdin?.value??''],result=>{
          if(result.loading||result.running)return message(result.running?'Выполнение…':'Загрузка Python…');
          cancel();
          if(result.error)return message(result.error,'error');
          if(check&&tests){
            if(result.results?.length!==tests.length)return message('Проверка не завершена. Повтори запуск.','error');
            const verdict=judge(result.results,tests,code);
            if(verdict.passed)return pass();
            record(false);
            return message(t.kind===3?'Не все проверки пройдены. Проверь условие и формат вывода.':verdict.message,'error');
          }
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
          const invalid=config.standard?(!f.value.trim()||f.value.trim().toUpperCase()!==String(t.answer[j]).trim().toUpperCase()):f.value.trim().toUpperCase()!==t.answer[j];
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
      get('article').innerHTML='<h1>Итоги</h1><div class="pair'+(groups.length===1?' single':'')+'"><div>'+group(...groups[0])+'</div><div>'+groups.slice(1).map(g=>group(...g)).join('')+'</div></div>';
      all('[data-go]').forEach(b=>b.onclick=()=>draw(Number(b.dataset.go)));
      get('#back').onclick=()=>draw(pos);
      primary.disabled=false;primary.textContent=finishLabel;primary.onclick=()=>location.assign(finishHref);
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
  if(config.standard)document.dispatchEvent(new Event('programming-lesson-modechange'));
  return ()=>{
    stop?.();mode.destroy();document.removeEventListener('keydown',keys);
    document.body.classList.remove('recOpen');
    if(config.standard){
      root.classList.remove('programming-standard');
      document.dispatchEvent(new Event('programming-lesson-modechange'));
    }
  };
}
