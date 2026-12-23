export function mount(host) {
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<link rel="stylesheet" href="${new URL('./lab.css?v=2',import.meta.url)}">
<header><small>Лабораторная работа № 1</small>
<button id="clear" title="Начать заново" aria-label="Начать заново">↻</button></header>
<h1>Исследование запросов для поисковых систем</h1>
<nav aria-label="Этапы работы"></nav>
<p id="storage" role="status"></p>
<article></article><footer></footer>`;
const key='sborka.search8.v1', $=s=>root.querySelector(s);
let s={};
try{s=JSON.parse(localStorage.getItem(key))||{}}catch{}
function save(){
  try{localStorage.setItem(key,JSON.stringify(s))}
  catch{$('#storage').textContent='Автосохранение недоступно. Не закрывай вкладку.'}
}
const names=['Подготовка','Обычный поиск','Поиск в кавычках','Один домен','Сравнение','Самостоятельная работа','Выводы','Отчёт'];
const engines=['Яндекс','Google'], rows=['A','B','A ∧ B','A ∨ B','Расчёт T','Отклонение Δ','Относительное отклонение δ'];
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const fmt=n=>n==null?'нет данных':n.toLocaleString('ru-RU',{useGrouping:true});
const num=k=>typeof s[k]==='string' && /^-?\d{1,15}$/.test(s[k])?Number(s[k]):null;
const field=(k,label,n=false)=>`<input autocomplete="off" aria-label="${label}" data-k="${k}" placeholder="${label}" ${n?'data-num maxlength="21"':'maxlength="180"'} value="${esc(n&&num(k)!=null?fmt(num(k)):s[k])}">`;
const select=(k,label,options)=>`<label>${label}<select data-k="${k}"><option value="">Выбери ответ</option>${options.map(v=>`<option ${s[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`;
const note=(k,label)=>`<label>${label}<textarea maxlength="1800" data-k="${k}">${esc(s[k])}</textarea></label>`;
const msg=(ok,t)=>`<p role="status" class="${ok?'ok':'bad'}">${t}</p>`;
const union='<strong>T = N(A) + N(B) − N(A ∧ B)</strong>';
const formula=`<details><summary>Как вычислить T, Δ и δ</summary>
<p>${union}<br>Сложи числа для A и B. Вычти число страниц, где есть оба слова.</p>
<p><strong>Δ = N(A ∨ B) − T</strong><br>Из числа страниц, которое показал поиск по условию ИЛИ, вычти T. Сохрани знак ответа.</p>
<p><strong>δ = <span class="frac"><span>|Δ|</span><span>T</span></span> · 100 %</strong><br>При T &gt; 0 программа вычислит δ после проверки. Чем меньше δ, тем ближе результат поиска к расчёту.</p></details>`;
function guide(p){
  const example=['чай','"чай"','"чай" site:ucoz.ru'][p-1];
  const other=example.replace('чай','кофе');
  return `<details><summary>Примеры запросов и подсчёт страниц</summary>
  <p>Попробуй составить запросы по образцу для слов «чай» и «кофе».</p>
  <p>Оба слова<br><code>${['чай кофе','"чай" "кофе"','"чай" "кофе" site:ucoz.ru'][p-1]}</code></p>
  <p>Хотя бы одно слово<br>Яндекс <code>${example} | ${other}</code><br>Google <code>${example} OR ${other}</code></p>
  ${p===3?'<p>Повтори ограничение домена с обеих сторон оператора ИЛИ. Проверь адреса найденных страниц.</p>':''}
  <p>В Яндексе наведи курсор на вкладку с результатами. В Google открой «Инструменты». Если число страниц не видно, нажми «Нет данных». Введи 0, только если поиск ничего не нашёл.</p>
  <p>Запиши число полностью. Например, 1,2 млн = 1 200 000. Поисковики могут менять запрос и округлять числа, поэтому результат не всегда совпадает с расчётом.</p></details>`;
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
  return `<p>Сколько страниц найдут Яндекс и Google по одним и тем же запросам? Сравни результаты поиска с расчётом по формуле включений и исключений.</p>
  <div class="grid"><section><h2>Какие страницы подходят?</h2>Выбери условие под рисунком. Цветом выделены подходящие страницы.<div id="venn">${venn()}</div></section>
  <section><h2>Сколько страниц найдётся?</h2>
  <ul><li>Слово «яблоки» (A) есть на 120 страницах.</li><li>Слово «груши» (B) есть на 80 страницах.</li><li>Оба слова встречаются на 30 страницах.</li></ul>
  <b>На скольких страницах есть хотя бы одно из этих слов?</b>
  ${field('warm','Количество страниц',true)}<button data-check="warm">Проверить</button>
  ${s.warmCheck?msg(num('warm')===170,num('warm')==null?'Введи количество страниц.':num('warm')===170?'Верно! 120 + 80 − 30 = 170.':'При сложении общая область учтена дважды. Вычти её один раз.'):''}
  <p>${union}</p>Запиши формулу в тетрадь. Объясни, почему нужно вычесть пересечение.</section></div>
  <p>Ответы сохраняются в этом браузере. Если работаешь за общим компьютером, после сохранения отчёта нажми ↻ и подтверди сброс.</p>`;
}
const hypotheses=['Какой поисковик найдёт больше страниц по слову «яблоки»?','Как изменится число страниц в Яндексе, если взять слово «яблоки» в кавычки?','Как изменится число страниц в Яндексе по сравнению с поиском в кавычках, если искать только на ucoz.ru?'];
function calc(k){
  const v=rows.slice(0,6).map((_,i)=>num(k+i));
  const missing=v.slice(0,4).some((n,i)=>s[k+i]==='na');
  const ready=v.slice(0,4).every((n,i)=>s[k+i]==='na'||n!=null&&n>=0);
  const t=ready&&!missing?v[0]+v[1]-v[2]:null;
  const d=t==null?null:v[3]-t;
  return {v,ready,missing,t,d,ok:ready&&(missing||v[4]===t&&v[5]===d),delta:t>0?fmt(Math.abs(d)/t*100)+' %':'нет данных'};
}
function panel(p,e){
  const k='e'+p+e, {v,missing,t,ok,ready,delta}=calc(k);
  const words=p===1?['яблоки','груши']:['"яблоки"','"груши"'];
  return `<section><h2>${engines[e]}</h2>${rows.slice(0,4).map((r,i)=>{
    const id=k+i, na=s[id]==='na';
    return `<div class="line"><b>${r} ${words[i]||['оба слова','хотя бы одно'][i-2]}</b>
    <div class="row">${field('q'+id,'Запрос '+r)}<button data-search="${id}" data-engine="${e}">Искать</button></div>
    <div class="row">${na?'Счётчик недоступен':field(id,'Число страниц '+r,true)}<button data-na="${id}">${na?'Вернуть поле':'Нет данных'}</button></div></div>`
  }).join('')}
  <div class="line">${missing?'Для расчёта нужны все четыре числа.':rows.slice(4,6).map((r,i)=>`<label>${r}${field(k+(4+i),r,true)}</label>`).join('')}</div>
  <button data-check="${k}">Проверить</button>
  ${s[k+'Check']?msg(ok,!ready?'Заполни все четыре строки целыми неотрицательными числами или укажи отсутствие данных.':missing?'Пропуск отмечен.':!ok?v[4]!==t?'Проверь T. Вычти пересечение из суммы.':'Проверь знак Δ. Из результата ИЛИ вычти T.':'Вычисления верны. '+(t>0?'δ ≈ '+delta:'При T ≤ 0 относительное отклонение не определяем.')):''}</section>`;
}
function chart(p){
  const a=calc('e'+p+0),b=calc('e'+p+1);
  const max=Math.max(1,...[a,b].flatMap(o=>o.v.slice(0,4)));
  const x=a.v[0],y=p===1?b.v[0]:calc('e'+(p-1)+0).v[0];
  const result=x==null||y==null?'Недостаточно данных':x===y?'Одинаково':p===1?(x>y?'Яндекс':'Google'):(x>y?'Увеличится':'Уменьшится');
  return `<section><h2>${names[p]}</h2>${rows.slice(0,4).map((r,i)=>`<b>${r}</b><div class="grid">${[a,b].map(({v},e)=>`<div>${engines[e]} ${fmt(v[i])}<div class="bar ${e?'alt':''}" style="width:${100*Math.max(0,v[i])/max}%"></div></div>`).join('')}</div>`).join('')}
  <p>${hypotheses[p-1]}<br>Предположение: ${esc(s['h'+p]||'не выбрано')}. Результат: ${result}.</p>
  ${[a,b].map((o,e)=>`<div>${engines[e]} δ ${o.ok&&o.t>0?'≈ '+o.delta:'не вычислено'}</div>`).join('')}</section>`;
}
function experiment(p){
  const instruction=[
    'Введи слова без кавычек.',
    'Возьми каждое слово в прямые кавычки. Сравни формы слов в найденных текстах с первым опытом.',
    'Оставь кавычки. Добавь к каждому запросу <code>site:ucoz.ru</code>, чтобы искать только на этом домене.'
  ][p-1];
  return `<p>${instruction}</p>
  ${select('h'+p,hypotheses[p-1],[...(p===1?engines:['Увеличится','Уменьшится']),'Одинаково','Затрудняюсь ответить'])}
  <ol><li>Составь четыре запроса для каждого поисковика. A означает «яблоки», B означает «груши».</li>
  <li>Нажми «Искать». В новой вкладке посмотри число страниц и запиши его под запросом. Если счётчика нет, выбери «Нет данных».</li>
  <li>Вычисли T и Δ для каждого поисковика. Нажми «Проверить».</li></ol>
  <div class="help">${guide(p)}${formula}</div><div class="grid">${panel(p,0)}${panel(p,1)}</div>
  ${[0,1].every(e=>s['e'+p+e+'Check']&&calc('e'+p+e).ok)?chart(p):''}`;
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
const summary=['Сравни δ у Яндекса и Google в каждом опыте. Когда результат поиска оказался ближе всего к расчёту? Почему числа могли различаться?','Как повлияли кавычки и ограничение домена? Подкрепи вывод числами. Если данных мало, укажи, чего не хватило.'];
function report(){
  const score=tasks.reduce((n,_,i)=>n+task(i,'score'),0);
  return `<p class="report">${esc(s.student||'Имя не указано')}</p>
  <p>Верно решено заданий: ${score} из 10. В зачёт идут только проверенные ответы. Учитель проверит результаты поиска и выводы.</p>
  <p>${names.slice(0,7).every((_,i)=>completed(i))?'Все этапы выполнены.':'Осталось проверить или заполнить этапы '+names.slice(0,7).map((_,i)=>completed(i)?null:i+1).filter(Boolean).join(', ')+'.'}</p>
  <button class="current" data-print>Печать / Сохранить PDF</button>
  ${[1,2,3].map(p=>`<section><h2>${names[p]}</h2>
  Предположение: ${esc(s['h'+p]||'не выбрано')}
  <table><tr><th>Страницы</th><th>Яндекс</th><th>Google</th></tr>
  ${rows.map((r,i)=>`<tr><td>${r}</td>${engines.map((_,e)=>{
    const k='e'+p+e,o=calc(k);
    return `<td>${i<4?'<div class="report">'+esc(s['q'+k+i])+'</div>':''}${i===6?o.ok?o.delta:'нет данных':s[k+i]==='na'?'Нет данных':fmt(o.v[i])}</td>`;
  }).join('')}</tr>`).join('')}</table>
  ${engines.map((name,e)=>{const k='e'+p+e,o=calc(k);return `<p>${name}: ${!s[k+'Check']?'нет проверки':!o.ok?'проверь данные':o.missing?'нет данных для расчёта':'расчёт верен'}</p>`}).join('')}</section>`).join('')}
  ${summary.map((q,i)=>`<section class="report"><b>${q}</b><p>${esc(s['note'+i]||'нет данных')}</p></section>`).join('')}
  ${tasks.map((_,i)=>(i%5===0?`<h2>${names[i?6:5]}</h2>`:'')+task(i,true)).join('')}`;
}
function completed(i){
  if(i===0)return s.warmCheck && num('warm')===170;
  if(i<4)return s['h'+i] && [0,1].every(e=>{
    const k='e'+i+e;
    return s[k+'Check'] && calc(k).ok && [0,1,2,3].every(j=>s[k+j]==='na'||s['q'+k+j]?.trim());
  });
  if(i===4)return s.note0?.trim();
  if(i===7)return false;
  return (i===5 || s.note1?.trim()) && tasks.slice(0,5).every((_,j)=>task(j+(i===5?0:5),'score'));
}
function render(){
  const p=Number.isInteger(s.page) && names[s.page] ? s.page : 0;
  $('nav').innerHTML=names.map((n,i)=>`<button data-page="${i}" title="${n}" aria-label="${n}${completed(i)?', выполнено':''}" ${completed(i)?'data-done':''} ${p===i?'class="current" aria-current="step"':''}><span>${i+1}</span><span class="stage">${n}</span></button>`).join('');
  $('article').innerHTML=(p?`<h2>${names[p]}</h2>`:'')+
    (!p?intro():p<4?experiment(p):p===4?[1,2,3].map(chart).join('')+note('note0',summary[0]):
    p===7?report():(p===5?'<p>Считай данные точными. Запиши решения в тетрадь.</p>':'')+
    Array.from({length:5},(_,i)=>task(i+(p===6?5:0))).join('')+
    (p===6?note('note1',summary[1])+field('student','Имя и класс')+'<p>Введи имя и класс для отчёта. Данные останутся в браузере.</p>':''));
  $('footer').innerHTML=(p?`<button data-page="${p-1}">Назад</button>`:'')+(p<7?`<button class="current" data-page="${p+1}">Далее → ${names[p+1]}</button>`:'');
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
  invalidate(k);
  if(k.startsWith('h'))$('article>.grid+section')?.remove();
  if(k.startsWith('q')){
    f.setCustomValidity('');
    const id=k.slice(1);
    if(s[id]==='na'){delete s[id];invalidate(id);render();const next=$('[data-k="'+k+'"]');next.focus();next.setSelectionRange(value.length,value.length)}
    delete s[id];invalidate(id);
    $('[data-k="'+id+'"]').value='';
  }
  const box=f.closest('section');
  if(box){
    box.querySelector('[role=status]')?.remove();
    if(/^(q?e)/.test(k)){
      box.querySelectorAll('[data-num]').forEach(x=>{if(!s[x.dataset.k])x.value=''});
      $('article>.grid+section')?.remove();
    }
  }
  $('nav [aria-current]')?.removeAttribute('data-done');
  save();
});
root.addEventListener('focusout',({target:f})=>{
  if(f.hasAttribute('data-num')&&num(f.dataset.k)!=null)f.value=fmt(num(f.dataset.k));
});
root.addEventListener('click',({target:b})=>{
  b=b.closest('button');if(!b)return;
  const d=b.dataset;
  if(b.id==='clear'){
    if(!confirm('Удалить все ответы этой работы из браузера?'))return;
    s={};
  }else if(d.search){
    const q=s['q'+d.search]?.trim();
    if(!q){
      const input=$('[data-k="q'+d.search+'"]');
      input.setCustomValidity('Сначала введи поисковый запрос.');
      input.reportValidity();
      input.focus();
      return;
    }
    window.open((+d.engine?'https://www.google.com/search?q=':'https://yandex.ru/search/?text=')+encodeURIComponent(q),'_blank','noopener,noreferrer');
    return;
  }else if(d.op){$('#venn').innerHTML=venn(+d.op);return}
  else if(d.print!==undefined){window.print();return}
  else if(d.page!==undefined){s.page=+d.page;window.scrollTo(0,0)}
  else if(d.na){s[d.na]=s[d.na]==='na'?'':'na';invalidate(d.na)}
  else if(d.check)s[d.check+'Check']=true;
  save();render();
  if(d.page!==undefined) $('nav [aria-current]').focus({preventScroll:true});
  if(d.check) $('[data-check="'+d.check+'"]').nextElementSibling?.scrollIntoView({block:'nearest'});
});
render();
}
