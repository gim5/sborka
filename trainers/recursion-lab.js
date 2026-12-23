import {execute} from './python/runner.js';

const steps = [
  ['Где остановиться?', 'Функция вызывает саму себя. Чтобы вызовы закончились, задаём базовый случай — значение, которое уже известно. Для n = 1 сразу возвращаем 1.', '1','n · F(n − 1)', '    if n == 1:\n        return 1\n    return n * f(n - 1)', 5],
  ['Задай базовый случай', 'Замени многоточие в первой команде return. Для остальных значений аргумента код уже написан.', '3','n · F(n − 1)', '    if n == 1:\n        return ...\n    return n * f(n - 1)', 4, [3,6,18,72,360]],
  ['Как записать вызов?', 'Вместо F(n − 1) пишем f(n - 1). Каждый вызов уменьшает аргумент на единицу. Когда он достигнет единицы, функция вернёт 2. Затем к результату каждого вызова прибавится 3.', '2','F(n − 1) + 3','    if n == 1:\n        return 2\n    return f(n - 1) + 3',4],
  ['Допиши рекурсивный шаг','Замени многоточие выражением из второй строки формулы. Используй вызов f с меньшим аргументом.', '2','F(n − 1) + n','    if n == 1:\n        return 2\n    return ...',5,[2,4,7,11,16,22]],
  ['Как перевести формулу целиком?', 'В Python знак умножения записываем как *, а возведение в степень — как **. Сначала запиши известное значение, затем перенеси вторую строку формулы в return.', '1','2 · F(n − 1) + n²','    if n == 1:\n        return 1\n    return 2 * f(n - 1) + n ** 2',4],
  ['Собери функцию','Напиши обе ветви функции по формуле. Сохрани отступы внутри def и if.', '2','3 · F(n − 1) + n²','    ',5,[2,10,39,133,424,1308]],
  ['Реши самостоятельно','Найди F(13). Напиши функцию f(n) с нуля. Тренажёр сам вызовет её и выведет результат. Запиши в тетрадь функцию и полученное число.', '1','2 · F(n − 1) + n²',null,13,[1,6,21,58,141,318,685,1434,2949,5998,12117,24378,48925]]
];
const styles = `
body.recOpen>header{display:none}
body.recOpen #main{padding-block:0}
#rec16.rLab{max-width:1160px;margin:auto;padding:0 2%;font-size:clamp(17px,1.45vw,22px);line-height:1.55}
#rec16.rLab:fullscreen{max-width:none;padding:0 5vw}
.rLab .bar,.rLab .foot,.rLab .tools{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.rLab .bar{padding:12px 0;border-bottom:1px solid #41454b;font-size:16px}
.rLab .bar a,.rLab .foot a{color:inherit;text-decoration:none}
#rec16.rLab button,.rLab select{background:transparent;color:#d4d8df;font:inherit;padding:8px 12px;border:0;cursor:pointer;min-height:44px}
#rec16.rLab button:hover,.rLab select:hover{background:#30343b}
#rec16.rLab select{flex:none;margin-left:auto;max-width:52%;border-radius:8px}
.rLab option{background:#23262b}
.rLab .track{height:3px;background:#353940}
.rLab .track div{height:100%;background:#ffb46f}
#rec16.rLab article{border:0;background:none;box-shadow:none;padding:clamp(24px,6vh,76px) 0 24px}
.rLab small{color:#ffbd83;font-weight:600;letter-spacing:.04em}
#rec16.rLab h1{font-size:clamp(28px,3vw,46px);margin:8px 0 18px;line-height:1.13;letter-spacing:-.03em}
.rLab .pair{display:grid;grid-template-columns:42fr 58fr;gap:4%;align-items:start}
.rLab .pair>*{min-width:0}
.rLab .formula{font:1.25em/1.8 Georgia,serif;margin:20px 0}
.rLab .baseCase{color:#83dec6}
.rLab .callCase{color:#b6baff}
.rLab .desk{border-radius:16px;background:#121417;overflow:hidden}
.rLab .tools{padding:8px 16px;font-size:16px;color:#c6cbd3}
.rLab .tools button,.rLab .foot .primary{margin-left:auto}
#rec16.rLab .primary{background:#ffb46f;color:#281b10;font-weight:700;padding:12px 24px}
.rLab .editor{display:grid;grid-template-columns:2.6em 1fr;position:relative;overflow:hidden}
#rec16.rLab :is(.nums,.paint,textarea){font:clamp(15px,1.42vw,22px)/1.65 Consolas,monospace;white-space:pre;margin:0;padding:0;border:none;background:none;tab-size:4;letter-spacing:normal}
.rLab .nums{text-align:center;color:#878e9b;overflow:hidden}
#rec16.rLab textarea,.rLab .paint{grid-area:1/2;width:100%;min-width:0;height:12em;resize:none;overflow:auto}
.rLab .paint{pointer-events:none;overflow:hidden}
.rLab textarea{color:transparent;caret-color:white;position:relative;outline-offset:-2px}
.rLab textarea::selection{background:#6481aa66;color:inherit}
.rLab output{display:block;border-top:1px solid #33383e;padding:16px 20px;font-size:.92em;white-space:pre-wrap}
.rLab .foot{margin:0 0 24px}
.rLab .ok{color:#83dec6}
.rLab .error{color:#ffb6a4}
.rLab details{font-size:.9em;margin:12px 0}
.rLab summary{cursor:pointer;color:#c5cbd6}
@media(max-width:800px){
.rLab .pair{display:block}
.rLab .bar{gap:4px;font-size:14px}
#rec16.rLab select{flex:none;order:3;max-width:100%;width:100%}
.rLab .bar button{margin-left:auto}
.rLab .formula{font-size:1.1em;margin:12px 0}
#rec16.rLab article{border:0;background:none;box-shadow:none;padding:18px 0}
.rLab .foot{gap:4px}
#rec16.rLab .primary{padding:10px 14px}
}
`;

export function start(root, archive) {
  const key='sborka.recursion.lab.v1';
  const storage=window.sborkaStudy?.storage ?? localStorage;
  let state={i:0,code:{},done:{}}, stop;
  try {state=JSON.parse(storage.getItem(key)) || state;} catch {}
  const save=()=>{try{storage.setItem(key,JSON.stringify(state));}catch{}};
  const get=s=>root.querySelector(s);
  root.classList.add('rLab');document.body.classList.add('recOpen');
  function draw(i) {
    stop?.();
    state.i=i;
    save();
    const [title,text,base,rule,body,n,answers]=steps[i];
    const sample=body===null?'':'def f(n):\n'+body;
    const passed=()=>state.done[i]===state.code[i] && state.done[i]!=null;
    root.innerHTML=`<style>${styles}</style>
      <div class="bar"><a href="#/train">← Тренажёры</a><b>ЕГЭ № 16</b>
      <select aria-label="Содержание занятия">${steps.map(([name],j)=>`<option value="${j}" ${j===i?'selected':''}>${state.done[j]!=null?'✓ ':''}${j+1}. ${name}</option>`).join('')}<option value="archive">Другие уроки и задания</option></select>
      ${document.fullscreenEnabled?'<button id="expand" aria-label="Полноэкранный режим" title="На весь экран">⛶</button>':''}</div>
      <div class="track"><div style="width:${100*(i+1)/steps.length}%"></div></div>
      <article><div class="pair"><div><small>Рекурсия / ${answers?'Практика':'Разбор'}</small><h1>${title}</h1>
      <div class="formula"><div class="baseCase">F(1) = ${base}</div><div class="callCase">F(n) = ${rule}, n &gt; 1</div></div>
      <p>${text}</p>
      ${answers?'<details><summary>Вспомнить правило</summary>'+steps[i===6?4:i-1][1]+'</details>':''}</div>
      <div class="desk"><div class="tools">Python <button id="run">▷ Запустить f(${n})</button></div>
      <div class="editor"><div class="nums" aria-hidden="true"></div><div class="paint" aria-hidden="true"></div><textarea aria-label="Код Python" spellcheck="false" wrap="off" autocapitalize="off" autocomplete="off"></textarea></div>
      <output aria-live="polite"></output></div></div></article>
      <div class="foot">${i?'<button id="back">← Назад</button>':''}<button class="primary"></button></div>`;
    const area=get('textarea'), paint=get('.paint'), nums=get('.nums'), out=get('output'), primary=get('.primary');
    area.value=state.code[i]??sample;
    const sync=()=>{paint.scrollTop=nums.scrollTop=area.scrollTop;paint.scrollLeft=area.scrollLeft;};
    function highlight(){
      const lines=area.value.split('\n');
      nums.textContent=lines.map((_,k)=>k+1).join('\n');
      paint.replaceChildren();
      lines.forEach((line,k)=>{
        const span=document.createElement('span');
        span.className=/^\s*if\b/.test(line)||/^\s*return\b/.test(line)&&!line.includes('f(')?'baseCase':line.includes('return')?'callCase':'';
        span.textContent=line+'\n';
        paint.append(span);
      });
      sync();
    }
    function refresh(){
      primary.textContent=answers&&!passed()?'Проверить':i===steps.length-1?'Итоги':'Далее →';
      get('select').options[i].textContent=(passed()?'✓ ':'')+(i+1)+'. '+title;
    }
    function message(text,cls=''){out.className=cls;out.textContent=text;}
    function cancel(){stop?.();stop=null;primary.disabled=get('#run').disabled=false;}
    area.oninput=()=>{
      cancel();state.code[i]=area.value;delete state.done[i];save();highlight();refresh();
      message('Вызов для запуска: print(f('+n+'))');
    };
    area.onscroll=sync;
    area.onkeydown=e=>{
      if(e.key==='Enter'||e.key==='Tab'&&!e.shiftKey){
        e.preventDefault();
        const line=area.value.slice(0,area.selectionStart).split('\n').pop();
        area.setRangeText(e.key==='Tab'?'    ':'\n'+line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':''),area.selectionStart,area.selectionEnd,'end');
        area.oninput();
      }
    };
    function run(check){
      if(!area.value.trim())return message('Напиши функцию def f(n): и её тело.','error');
      if(area.value.includes('...'))return message('Замени многоточие своим выражением.','error');
      primary.disabled=get('#run').disabled=true;
      message('Подготовка Python…');
      const cases=check?answers.map((_,j)=>j+1):[n];
      stop=execute(area.value+'\n\nprint(f(int(input())))',cases.map(String),data=>{
        if(data.loading||data.running)return message(data.running?'Выполнение…':'Загрузка Python: '+data.loading);
        cancel();
        if(data.error)return message(data.error,'error');
        for(const [j,r] of data.results.entries()){
          const prefix='f('+cases[j]+')';
          if(r.kind){
            const hint={SyntaxError:'Проверь двоеточия, скобки и знак ==.',IndentationError:'Проверь отступы после def и if.',RecursionError:'Вызовы не заканчиваются. Проверь базовый случай и изменение аргумента.',NameError:'Проверь имена функции f и переменной n.',TypeError:'Проверь аргументы и команды return.'};
            return message((r.line<=area.value.split('\n').length?'Строка '+r.line+'. ':'')+(hint[r.kind]||r.kind+': '+r.detail),'error');
          }
          const value=r.output.trim();
          if(!check)return message(prefix+' → '+value.slice(0,500));
          if(value!==String(answers[j]))return message(prefix+' → '+value.slice(0,60)+'. '+(value.includes('\n')?'Убери лишний print. Тренажёр сам выводит результат.':value==='None'?'Добавь return в эту ветвь.':j?'Проверь выражение и аргумент вызова.':'Проверь значение базового случая.'),'error');
        }
        state.done[i]=state.code[i]=area.value;save();refresh();
        message('Все тесты пройдены. F('+n+') = '+answers[n-1]+'.','ok');
      });
    }
    primary.onclick=()=>{
      if(answers&&!passed())return run(true);
      if(i<steps.length-1)return draw(i+1);
      const missing=steps.findIndex((s,j)=>s[6]&&state.done[j]==null);
      if(missing>=0){draw(missing);return;}
      get('article').innerHTML='<small>Рекурсия</small><h1>Все четыре задачи решены</h1><p>Ты записал базовый случай, использовал рекурсивный вызов и вычислил F(13) = 48 925.</p>';
      primary.textContent='Банк задач →';
      primary.onclick=()=>{location.hash='/ege/16';};
      get('#back').onclick=()=>draw(i);
    };
    get('#run').onclick=()=>run(false);
    if(i)get('#back').onclick=()=>draw(i-1);
    get('select').onchange=e=>{e.stopPropagation();if(e.target.value==='archive')archive();else draw(+e.target.value);};
    if(get('#expand'))get('#expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();
    highlight();refresh();
    message(passed()?'Все тесты пройдены. F('+n+') = '+answers[n-1]+'.':'Вызов для запуска: print(f('+n+'))',passed()?'ok':'');
    root.scrollTop=0;window.scrollTo(0,0);
  }
  function keys(e){
    if(e.target.closest('textarea,select,input,button')||e.altKey||e.ctrlKey)return;
    if(e.key==='ArrowLeft')get('#back')?.click();
    if(e.key==='ArrowRight'&&state.i<steps.length-1)draw(state.i+1);
  }
  draw(state.i);
  document.addEventListener('keydown',keys);
  return ()=>{stop?.();root.classList.remove('rLab');document.body.classList.remove('recOpen');document.removeEventListener('keydown',keys);};
}
