export function mount(host) {
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<link rel="stylesheet" href="${new URL('./lab.css?v=8',import.meta.url)}">
<header><a href="#/class/10" aria-label="Вернуться в 10 класс">← 10 класс</a>
<h1><span>Лабораторная работа&nbsp;№&nbsp;1</span> Поисковые запросы<small id="lab-count" style="display:block;font-size:0.85rem;text-transform:none;letter-spacing:normal;margin-top:5px"></small></h1>
<button id="clear" title="Начать заново" aria-label="Начать заново">↻</button></header>
<nav aria-label="Этапы работы"></nav>
<p id="storage" role="status"></p>
<article></article><footer></footer>`;
const key='sborka.search8.v3', $=s=>root.querySelector(s);
let s={};
const storage=window.sborkaStudy?.active?window.sborkaStudy.storage:sessionStorage;
const slot='draft:'+key;
try{s=JSON.parse(storage.getItem(slot))||{}}catch{}
function save(){
  try{storage.setItem(slot,JSON.stringify(s))}
  catch{$('#storage').textContent='Автосохранение недоступно. Не закрывай вкладку.'}
}
const names=['Подготовка','Обычный поиск','Поиск в кавычках','Один домен','Выводы','Самостоятельная работа','Самопроверка','Отчёт'];
const engines=['Яндекс','Google'], rows=['A','B','A ∧ B','A ∨ B','Расчёт T','Отклонение Δ','Относительное отклонение δ'];
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const fmt=n=>n==null?'нет данных':n.toLocaleString('ru-RU',{useGrouping:true});
const num=k=>typeof s[k]==='string' && /^-?\d{1,15}$/.test(s[k])?Number(s[k]):null;
const field=(k,label,n=false)=>`<input autocomplete="off" aria-label="${label}" data-k="${k}" placeholder="${label}" ${n?'data-num maxlength="21"':'maxlength="180"'} value="${esc(n&&num(k)!=null?fmt(num(k)):s[k])}">`;
const select=(k,label,options)=>`<label>${label}<select data-k="${k}"><option value="">Выбери ответ</option>${options.map(v=>`<option ${s[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`;
const note=(k,label)=>`<label>${label}<textarea maxlength="1800" data-k="${k}">${esc(s[k])}</textarea></label>`;
const msg=(ok,t)=>`<p role="status" class="${ok?'ok':'bad'}">${t}</p>`;
const union='<strong>T = N(A) + N(B) − N(A ∧ B)</strong>';
const formula=`<div class="math"><strong>T = N(A) + N(B) − N(A ∧ B)</strong>
<strong>Δ = N(A ∨ B) − T</strong>
<span>δ = <span class="frac"><span>|Δ|</span><span>T</span></span> · 100 % при T &gt; 0</span></div>`;
const domain='food.ru';
function query(p,e,i){
  const [a,b]=p===1?['яблоки','груши']:['"яблоки"','"груши"'];
  const both=e?a+' '+b:'+'+a+' +'+b;
  const either=a+(e?' OR ':' | ')+b;
  const term=[a,b,both,p===3?'('+either+')':either][i];
  return p===3?term+' site:'+domain:term;
}
// Keep earlier observations separate from measurements with new search terms.
if(s.queryVersion!==3){
  const changed=[];
  for(let p=1;p<=3;p++)for(let e=0;e<2;e++){
    const k='e'+p+e;
    let stale=false;
    for(let i=0;i<4;i++){
      const id=k+i;
      const previous=s['q'+id]?.trim();
      const different=previous?previous!==query(p,e,i):
        p===3||(!e&&i===2&&(p===2||s.queryVersion!==2));
      if(!different)continue;
      if(s[id])stale=true;
      delete s[id];
    }
    if(stale||p===3){
      if(stale)changed.push(p);
      delete s[k+4];delete s[k+5];delete s[k+'Check'];
    }
  }
  if(changed.length){
    s.recheck=[...new Set(changed)];
    delete s.h3;
  }
  s.queryVersion=3;
  save();
}
function warnings(k){
  const [a,b,and,or]=calc(k).v;
  const issues=[];
  const valid=n=>n!=null&&n>=0;
  if(valid(and)&&[a,b].some(n=>valid(n)&&and>n))issues.push('Для И найдено больше страниц, чем для одного из слов.');
  if(valid(or)&&[a,b].some(n=>valid(n)&&or<n))issues.push('Для ИЛИ найдено меньше страниц, чем для одного из слов.');
  if(valid(and)&&valid(or)&&and>or)issues.push('Пересечение больше объединения.');
  if([a,b,or].every(valid)&&or>a+b)issues.push('Объединение больше суммы двух множеств.');
  if(k[1]==='3'){
    const prev=calc('e2'+k[2]).v;
    const larger=[a,b,and,or].flatMap((n,i)=>valid(n)&&valid(prev[i])&&n>prev[i]?[rows[i]]:[]);
    if(larger.length)issues.push('После ограничения домена счётчик вырос для '+larger.join(', ')+'.');
  }
  return issues;
}
function notice(k){
  const issues=warnings(k);
  return issues.length?`<p class="notice"><b>Проверь выдачу.</b> ${issues.join(' ')} Сверь числа и единицы. Если всё записано верно, оставь результаты и объясни расхождение в выводах.</p>`:'';
}
function venn(op=0){
  const parts=['A','B','A ∧ B','A ∨ B','A ∧ ¬B'];
  const fills=['#b8d2a6','#8ac6de','#e5c27e','#91d6bb','#f0a181'];
  return `<svg viewBox="0 0 320 180" role="img" aria-label="${parts[op]}">
  <defs><clipPath id="right"><circle cx="205" cy="90" r="78"/></clipPath></defs>
  <circle cx="115" cy="90" r="78" fill="${op===1?'none':op===2?'none':fills[op]}"/>
  <circle cx="205" cy="90" r="78" fill="${op===4?'#23272c':op===1||op===3?fills[op]:'none'}"/>
  ${op===2?'<circle cx="115" cy="90" r="78" fill="#e5c27e" clip-path="url(#right)"/>':''}
  <g fill="none" stroke="#fff"><circle cx="115" cy="90" r="78"/><circle cx="205" cy="90" r="78"/></g>
  <g text-anchor="middle" fill="white" stroke="#23272c" stroke-width="4" paint-order="stroke" font-size="20"><text x="84" y="96">A</text><text x="236" y="96">B</text></g></svg>
  <div class="row operations">${parts.map((p,i)=>`<button data-op="${i}" aria-pressed="${i===op}" class="${i===op?'current':''}">${p}</button>`).join('')}</div>
  <p>${['Все страницы со словом A','Все страницы со словом B','На странице есть оба слова','Есть хотя бы одно слово, возможно оба','Есть A, но нет B'][op]}</p>`;
}
function intro(){
  return `<div class="grid intro">
  <section><h2>Сколько страниц найдётся?</h2>
  <ul><li>Слово «яблоки» (A) есть на 120 страницах.</li><li>Слово «груши» (B) есть на 80 страницах.</li><li>Оба слова встречаются на 30 страницах.</li></ul>
  <b>На скольких страницах есть хотя бы одно из этих слов?</b>
  <div class="row answer">${field('warm','Число страниц',true)}<button data-check="warm">Проверить</button></div>
  ${s.warmCheck?msg(num('warm')===170,num('warm')==null?'Введи количество страниц.':num('warm')===170?'Верно! 120 + 80 − 30 = 170.':'При сложении общая область учтена дважды. Вычти её один раз.'):''}
  <p>${union}</p>Запиши формулу в тетрадь. Объясни, почему нужно вычесть пересечение.</section>
  <section><h2>Какие страницы подходят?</h2><div id="venn">${venn()}</div></section></div>`;
}
const comparisons=()=>['Какой поисковик нашёл больше страниц по слову «яблоки»?','Как изменилось число страниц в Яндексе, если взять слово «яблоки» в кавычки?','Как изменилось число страниц в Яндексе для «яблоки», если ограничить поиск доменом '+domain+'?'];
function calc(k){
  const v=rows.slice(0,6).map((_,i)=>num(k+i));
  const missing=v.slice(0,4).some((n,i)=>n==null&&!s[k+i]);
  const ready=v.slice(0,4).some(n=>n!=null)&&v.slice(0,4).every((n,i)=>!s[k+i]||n!=null&&n>=0);
  const t=ready&&!missing?v[0]+v[1]-v[2]:null;
  const d=t==null?null:v[3]-t;
  return {v,ready,missing,t,d,ok:ready&&(missing||v[4]===t&&v[5]===d),delta:t>0?fmt(Math.abs(d)/t*100)+' %':'нет данных'};
}
function cell(p,e,i){
  const k='e'+p+e,id=k+i;

  const q=i<4?query(p,e,i):'';
  const search=q?`<button data-search="${id}" data-engine="${e}" title="${esc(q)}" aria-label="${engines[e]}: ${esc(q)}">Искать ↗</button>`:'';
  const input=field(id,engines[e]+' '+rows[i],true).replace(/placeholder="[^"]*"/,'placeholder="Число"');
  return `<td><div class="entry">${search}${input}</div></td>`;
}
function feedback(k){
  if(!s[k+'Check'])return '';
  const {ok,ready,missing,v,t,delta}=calc(k);
  return msg(ok&&!missing,!ready?'Введи хотя бы одно число страниц. Используй целые неотрицательные числа.':missing?'Есть пропуски. Для расчёта нужны все четыре числа.':!ok?v[4]!==t?'Проверь T. Вычти пересечение из суммы.':'Проверь Δ. Из результата ИЛИ вычти T.':t>0?'Верно. δ ≈ '+delta:'Верно. При T ≤ 0 значение δ не определено.')+notice(k);
}
function chart(p){
  const a=calc('e'+p+0),b=calc('e'+p+1);
  const max=Math.max(1,...[a,b].flatMap(o=>o.v.slice(0,4)));
  const x=a.v[0],y=p===1?b.v[0]:calc('e'+(p-1)+0).v[0];
  const result=x==null||y==null?'Недостаточно данных':x===y?'Одинаково':p===1?(x>y?'Яндекс':'Google'):(x>y?'Увеличилось':'Уменьшилось');
  return `<section><h2>${names[p]}</h2>${rows.slice(0,4).map((r,i)=>`<b>${r}</b><div class="grid">${[a,b].map(({v},e)=>`<div>${engines[e]} ${fmt(v[i])}<div class="bar ${e?'alt':''}" style="width:${100*Math.max(0,v[i])/max}%"></div></div>`).join('')}</div>`).join('')}
  <p>${comparisons()[p-1]}<br>Результат: ${result}.</p>
  ${[a,b].map((o,e)=>`<div>${engines[e]} δ ${o.ok&&o.t>0?'≈ '+o.delta:'не вычислено'}</div>`).join('')}</section>`;
}
function experiment(p){
  const instructions=[
    'Выполни четыре запроса без кавычек в обоих поисковиках.',
    'Повтори поиск в кавычках. Сравни формы слов в результатах с первым опытом.',
    'Проверь, что найденные страницы относятся к домену '+domain+'.'
  ];
  const labels=['A','B','A ∧ B','A ∨ B','T','Δ'];
  const captions=['Яблоки','Груши','Оба слова','Хотя бы одно слово','Расчёт по формуле','Отклонение'];
  const reminder=s.recheck?.includes(p)?'<p class="notice">Запросы изменились. Заполни пустые поля заново и проверь расчёты.</p>':'';
  return `${reminder}<p>${instructions[p-1]} Запиши число страниц целиком. Если счётчика нет, оставь поле пустым.</p>
  <section class="sheet"><table><thead><tr><th>Запрос</th><th>Яндекс</th><th>Google</th></tr></thead>
  <tbody>${labels.slice(0,4).map((r,i)=>`<tr><th scope="row"><strong>${r}</strong> ${captions[i]}</th>${cell(p,0,i)}${cell(p,1,i)}</tr>`).join('')}</tbody>
  <tbody><tr><td colspan="3"><b>Вычисли T и Δ для каждого поисковика.</b> Сохрани знак Δ. Программа вычислит δ.${formula}</td></tr>
  ${[4,5].map(i=>`<tr><th scope="row"><strong>${labels[i]}</strong> ${captions[i]}</th>${cell(p,0,i)}${cell(p,1,i)}</tr>`).join('')}
  <tr><td></td>${engines.map((name,e)=>`<td><button data-check="e${p}${e}" aria-label="Проверить расчёт: ${name}">Проверить</button><div id="result${e}">${feedback('e'+p+e)}</div></td>`).join('')}</tr></tbody></table></section>
  <details><summary>Как записаны запросы и где найти число страниц</summary>
  ${engines.map((name,e)=>`<p><b>${name}</b><br>${[0,1,2,3].map(i=>esc(query(p,e,i))).join('<br>')}</p>`).join('')}
  <p>В Яндексе посмотри заголовок вкладки, в Google открой «Инструменты». Введи 0 только при пустой выдаче. Например, 1,2 млн запиши как 1 200 000, а 15 тыс. как 15 000.</p>
</details>`;
}
const tasks=[
  ['Слово Python встречается на 750 страницах, а слово Java встречается на 600. На 250 страницах есть оба слова. На скольких страницах есть хотя бы одно из них?',1100,'Сложи размеры множеств и вычти пересечение.'],
  ['По слову «музыка» нашли 820 страниц, по слову «кино» нашли 640. Хотя бы одно слово есть на 1100 страницах. На скольких страницах есть оба слова?',360,'Вырази пересечение через объединение.'],
  ['На 540 страницах упоминается Москва. На 120 из них упоминается и Санкт-Петербург. Всего о Москве или Санкт-Петербурге написано на 900 страницах. На скольких страницах упоминается Санкт-Петербург?',480,'Из объединения вычти страницы только с Москвой.'],
  ['На 35 страницах есть только слово A, а на 20 есть только слово B. Ещё на 15 страницах есть оба слова. Найди N(A ∧ B), N(A ∨ B), N(A ∧ ¬B) и N(¬A ∧ B).',[15,70,35,20],'Объединение включает три непересекающиеся области.'],
  ['По слову «кошки» нашли 350 страниц, по слову «собаки» нашли 480. Оба слова встретились на 400 страницах. По запросу ИЛИ нашлось 430 страниц. Какие ошибки видны в этих данных, если подсчёт точный?','Оба нарушения','Сравни пересечение с меньшим множеством, а объединение с большим.',['Только слишком большое пересечение','Только слишком маленькое объединение','Оба нарушения','Ошибок нет']],
  ['Сколько страниц входит в пересечение по сравнению с меньшим множеством?','Не больше','Пересечение входит в каждое множество.',['Всегда больше','Не больше','Всегда меньше']],
  ['Сколько страниц входит в объединение по сравнению с большим множеством?','Не меньше','Объединение содержит каждое множество.',['Всегда меньше','Не меньше','Всегда больше']],
  ['Что учтено дважды в сумме N(A) + N(B)?','Общие страницы','Посмотри на круги Эйлера.',['Все страницы','Общие страницы','Страницы только A']],
  ['Когда формула гарантирует точное равенство?','При точном подсчёте на одной базе с одинаковыми правилами','Все операции должны относиться к одним и тем же множествам.',['При округлении','При точном подсчёте на одной базе с одинаковыми правилами','Только в Google']],
  ['Что означает отрицательное Δ?','Оценка ИЛИ меньше T','Вспомни порядок вычитания.',['Ошибка формулы','Оценка ИЛИ больше T','Оценка ИЛИ меньше T']]
];
function task(i,report=false){
  const [q,a,h,options]=tasks[i],k='t'+i;
  const keys=[a].flat().map((_,j)=>k+'_'+j);
  const ok=keys.every((id,j)=>(options?s[id]:num(id))===[a].flat()[j]);
  const checked=s[k+'Check'];
  if(report==='score')return Number(ok && !!checked);
  return `<section><b>${i+1}. ${q}</b>
  ${report?'<p>'+keys.map(id=>esc(s[id]||'нет ответа')).join(', ')+'</p>':options?select(keys[0],'Ответ',options):keys.map((id,j)=>`<label>${keys.length>1?['A ∧ B','A ∨ B','A ∧ ¬B','¬A ∧ B'][j]:'Ответ'}${field(id,'Ответ '+(j+1),true)}</label>`).join('')}
  ${report?'':`<button data-check="${k}">Проверить</button>`}
  ${checked?msg(ok,ok?'Верно':keys.some(id=>options?!s[id]:num(id)==null)?'Заполни ответ полностью.':h):report?'Не проверено':''}</section>`;
}
const summary=['Сравни δ у Яндекса и Google в каждом опыте. Когда результат поиска оказался ближе всего к расчёту? Почему счётчики могут показывать меньше страниц для ИЛИ, чем для одного слова?','Как повлияли кавычки и ограничение домена? Подкрепи вывод числами. Если данных мало, укажи, чего не хватило.'];
function surname(){
  return (s.surname||'').trim().normalize('NFC').replace(/\s+/g,' ');
}
function studentName(){
  return [surname(),s.student?.trim()].filter(Boolean).join(' ')||'Имя не указано';
}
const surnameField=()=>`<label class="surname">Фамилия<input data-k="surname" autocomplete="family-name" required maxlength="60" placeholder="Фамилия" value="${esc(s.surname)}"></label>`;
const downloadButton='<button class="download current" data-pdf>Скачать отчёт</button><p role="status" id="pdf-status"></p>';
function submission(){
  return `<div class="submission">
    <h2>Общий отчёт</h2>
    <p>Отправь учителю один PDF с лабораторной работой, самостоятельной и самопроверкой.</p>
    ${surnameField()}
    <label>Имя и класс${field('student','Например, Анна, 10А')}</label>
    ${downloadButton}
  </div>`;
}
function report(){
  const score=tasks.reduce((n,_,i)=>n+task(i,'score'),0);
  return `<p class="report">${esc(studentName())}</p>
  <h2>1. Лабораторная работа</h2>
  <p>${names.slice(1,5).every((_,i)=>completed(i+1))?'Все этапы выполнены.':'Осталось проверить или заполнить этапы '+names.slice(1,5).map((_,i)=>completed(i+1)?null:i+1).filter(Boolean).join(', ')+'.'}</p>
  <p class="reminder">Для гостя ответы сохраняются в этой вкладке. На общем компьютере после печати или сохранения PDF нажми ↻ и подтверди сброс.</p>
  <button data-print>Печать</button>
  ${[1,2,3].map(p=>`<section><h2>${names[p]}</h2>

  <table><tr><th>Страницы</th><th>Яндекс</th><th>Google</th></tr>
  ${rows.map((r,i)=>`<tr><td>${r}</td>${engines.map((_,e)=>{
    const k='e'+p+e,o=calc(k);
    return `<td>${i<4?'<div class="report">'+esc(query(p,e,i))+'</div>':''}${i===6?o.ok?o.delta:'нет данных':fmt(o.v[i])}</td>`;
  }).join('')}</tr>`).join('')}</table>
  ${engines.map((name,e)=>{const k='e'+p+e,o=calc(k);return `<p>${name}: ${!s[k+'Check']?'нет проверки':!o.ok?'проверь данные':o.missing?'нет данных для расчёта':'расчёт верен'}</p>${notice(k)}`}).join('')}</section>`).join('')}
  ${summary.map((q,i)=>`<section class="report"><b>${q}</b><p>${esc(s['note'+i]||'нет данных')}</p></section>`).join('')}
  <h2>2. Самостоятельная работа и самопроверка</h2>
  <p>Верно решено заданий: ${score} из 10. Проверено ответов: ${tasks.filter((_,i)=>s['t'+i+'Check']).length} из 10.</p>
  ${tasks.map((_,i)=>(i%5===0?`<h2>${names[i?6:5]}</h2>`:'')+task(i,true)).join('')}`;
}
function completed(i){
  if(i===5||i===6)return Array.from({length:5},(_,j)=>task((i-5)*5+j,'score')).every(Boolean);
  if(i===4)return s.note0?.trim() && s.note1?.trim();
  return engines.every((_,e)=>s['e'+i+e+'Check'] && calc('e'+i+e).ok && !calc('e'+i+e).missing);
}
function conclusions(){
  return `<p>Сравни результаты трёх опытов. Чем меньше δ, тем ближе число найденных страниц к расчёту.</p>
  <table><tr><th>Опыт</th>${engines.map(n=>`<th>${n} (δ)</th>`).join('')}</tr>
  ${[1,2,3].map(p=>`<tr><td>${names[p]}</td>${engines.map((_,e)=>{
    const k='e'+p+e,c=calc(k);
    return `<td>${!s[k+'Check']||!c.ok?`<button data-page="${p}">К шагу ${p}</button>`:c.missing?'Нет данных':c.t>0?c.delta:'Не определено'}</td>`;
  }).join('')}</tr>`).join('')}</table>
  <details><summary>Сравнить число страниц на диаграммах</summary>${[1,2,3].map(chart).join('')}</details>
  ${summary.map((q,i)=>note('note'+i,q)).join('')}`;
}
function updateCount(){
  $('#lab-count').textContent='Выполнено '+$('nav').querySelectorAll('[data-done]').length+' из 6';
}
function render(){
  const p=Number.isInteger(s.page)&&s.page>=1&&s.page<=7?s.page:s.page===0&&s.fourSteps?0:1;
  $('nav').innerHTML=[1,2,3,4,5,6].map(i=>`<button data-page="${i}" ${completed(i)?'data-done':''} ${p===i?'class="current" aria-current="step"':''}>${i}.&nbsp;${names[i]}</button>`).join('');
  updateCount();
  $('article').innerHTML=p===0?intro():p<4?experiment(p):p===4?conclusions():p===7?report():
    `<h2>${names[p]}</h2><p>Считай данные точными. Запиши решения в тетрадь.</p>`+Array.from({length:5},(_,i)=>task(i+(p===6?5:0))).join('');
  if(p===6)$('article').insertAdjacentHTML('beforeend',submission());
  const next=[1,2,3,4,5,6,7,4][p];
  const back=p===7?6:p-1;
  $('footer').innerHTML=(p>1?`<button data-page="${back}">Назад</button>`:'')+
    `<button class="${p===6?'preview':'current'}" data-page="${next}">${p===6?'Предпросмотр отчёта':p===7?'К выводам':names[next]+' →'}</button>`+
    (p===1?'<div class="extras"><button data-page="0">Разминка</button></div>':'');
}
function invalidate(k){
  if(/^e[1-3]/.test(k)){
    const base=k.slice(0,3);
    delete s[base+'Check'];
    if(+k[3]<4){delete s[base+4];delete s[base+5]}
  }else delete s[k.split('_')[0]+'Check'];
}
root.addEventListener('input',({target:f})=>{
  const k=f.dataset.k;
  if(!k)return;
  let value=f.value;
  if(f.hasAttribute('data-num')){
    value=value.replace(/\s/g,'').replace('−','-');
    if(!/^-?\d{0,15}$/.test(value)){f.value=s[k]||'';return}
  }
  s[k]=value;
  if(k==='surname'||k==='student'){
    f.setCustomValidity('');
  }
  invalidate(k);
  if(k.startsWith('e'))$('#result'+k[2]).textContent='';
  const box=f.closest('section');
  if(box){
    if(!k.startsWith('e'))box.querySelector('[role=status]')?.remove();
    if(k.startsWith("e")){
      box.querySelectorAll('[data-num]').forEach(x=>{if(!s[x.dataset.k])x.value=''});
    }
  }
  if(k!=='surname'&&k!=='student')$('nav [aria-current]')?.removeAttribute('data-done');
  updateCount();
  save();
});
root.addEventListener('focusout',({target:f})=>{
  if(f.hasAttribute('data-num')&&num(f.dataset.k)!=null)f.value=fmt(num(f.dataset.k));
});
root.addEventListener('click',async ({target:b})=>{
  b=b.closest('button');if(!b)return;
  const d=b.dataset;
  if(b.id==='clear'){
    if(!confirm('Удалить все ответы этой работы из браузера?'))return;
    s={queryVersion:3};
  }else if(d.search){
    const q=query(+d.search[1],+d.engine,+d.search[3]);
    window.open((+d.engine?'https://www.google.com/search?q=':'https://yandex.ru/search/?text=')+encodeURIComponent(q),'_blank','noopener,noreferrer');
    return;
  }else if(d.op){$('#venn').innerHTML=venn(+d.op);return}
  else if(d.print!==undefined){window.print();return}
  else if(d.page!==undefined){s.fourSteps=true;s.page=+d.page;window.scrollTo(0,0)}
  else if(d.pdf!==undefined){
    const input=$('[data-k="surname"]');
    const prefix=surname();
    if(!/^\p{L}[\p{L}\p{M}’' -]*$/u.test(prefix)){
      input.setCustomValidity('Введи фамилию. Можно использовать буквы, пробел, дефис и апостроф.');
      input.reportValidity();
      input.focus();
      return;
    }
    const student=$('[data-k="student"]');
    if(!student.value.trim()){
      student.setCustomValidity('Введи имя и класс.');
      student.reportValidity();
      student.focus();
      return;
    }
    const status=$('#pdf-status');
    b.disabled=true;
    try{
      const data=document.createElement('div');
      data.innerHTML=report();
      data.querySelectorAll('button,.reminder,.surname,#pdf-status').forEach(n=>n.remove());
      const {download}=await import('./report.js?v=2');
      await download(data,$('h1').textContent,prefix);
    }catch(error){
      console.error(error);
      status.innerHTML='Не удалось скачать PDF. <button data-page="7">Открыть отчёт для печати</button>';
    }finally{b.disabled=false}
    return;
  }
  else if(d.check){
    s[d.check+'Check']=true;
    if(d.check.startsWith('e')&&s.recheck){
      const step=Number(d.check[1]);
      if(engines.every((_,e)=>s['e'+step+e+'Check']&&calc('e'+step+e).ok))
        s.recheck=s.recheck.filter(n=>n!==step);
    }
  }
  save();render();
  if(d.page!==undefined) $('nav [aria-current]')?.focus({preventScroll:true});
  if(d.check?.startsWith('e'))$('#result'+d.check[2]).scrollIntoView({block:'nearest'});
  else if(d.check) $('[data-check="'+d.check+'"]').closest('section')?.querySelector('[role=status]')?.scrollIntoView({block:'nearest'});
});
render();
}
