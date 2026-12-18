'use strict';
const key='sborka.search8.v1', $=s=>document.querySelector(s);
let s={};
try{s=JSON.parse(localStorage.getItem(key))||{}}catch{}
function save(){
  try{localStorage.setItem(key,JSON.stringify(s))}
  catch{$('#storage').textContent='Автосохранение недоступно. Не закрывай вкладку.'}
}
const names=['Подготовка','Обычный поиск','Поиск в кавычках','Один домен','Сравнение','Самостоятельная работа','Выводы','Отчёт'];
const engines=['Яндекс','Google'], rows=['A','B','A ∧ B','A ∨ B','Расчёт T','Отклонение Δ','Относительное δ'];
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const fmt=n=>n==null?'—':n.toLocaleString('ru-RU',{useGrouping:true});
const num=k=>typeof s[k]==='string' && /^-?\d{1,15}$/.test(s[k])?Number(s[k]):null;
const field=(k,label,n=false)=>`<input autocomplete="off" aria-label="${label}" data-k="${k}" placeholder="${label}" ${n?'data-num maxlength="21"':'maxlength="180"'} value="${esc(n&&num(k)!=null?fmt(num(k)):s[k])}">`;
const select=(k,label,options)=>`<label>${label}<select data-k="${k}"><option value="">Выбери ответ</option>${options.map(v=>`<option ${s[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`;
const note=(k,label)=>`<label>${label}<textarea maxlength="1800" data-k="${k}">${esc(s[k])}</textarea></label>`;
const msg=(ok,t)=>`<p role="status" class="${ok?'ok':'bad'}">${t}</p>`;
const formula=`<p><strong>T = N(A) + N(B) − N(A ∧ B)</strong><br>Δ = N(A ∨ B) − T<br>δ = <span class="frac"><span>|Δ|</span><span>T</span></span> · 100 % при T &gt; 0</p>`;
const guide=`<details><summary>Как составить запрос и найти число страниц</summary>
<p>Пример для слов «чай» и «кофе». Для И введи оба слова через пробел. Для ИЛИ в Яндексе набери <code>чай | кофе</code>, в Google — <code>чай OR кофе</code>. Это приближения к операциям над множествами. Поисковик может менять запрос.</p>
<p>Во втором опыте заключи каждое слово отдельно в прямые кавычки. В третьем добавь <code>site:ucoz.ru</code> к каждому запросу. Для ИЛИ повтори ограничение в обеих частях, например <code>"чай" site:ucoz.ru OR "кофе" site:ucoz.ru</code>. Проверь адреса в выдаче.</p>
<p><b>Яндекс</b> — наведи мышь на вкладку с результатами и прочитай заголовок. <b>Google</b> — нажми «Инструменты» под строкой поиска. Если счётчика нет, выбери «Нет данных». Ноль вводи только при пустой выдаче.</p>
<p>Записывай число страниц целиком. Например, 1,2 млн = 1 200 000. Счётчики приблизительные. Возможны расхождения даже при правильных вычислениях.</p></details>`;
function venn(op=0){
  const parts=['A','B','A ∧ B','A ∨ B','A ∧ ¬B'];
  const fills=['#f0a181','#8ac6de','#e5c27e','#91d6bb','#f0a181'];
  return `<svg viewBox="0 0 320 180" role="img" aria-label="${parts[op]}">
  <defs><clipPath id="right"><circle cx="205" cy="90" r="78"/></clipPath></defs>
  <circle cx="115" cy="90" r="78" fill="${op===1?'none':op===2?'none':fills[op]}"/>
  <circle cx="205" cy="90" r="78" fill="${op===4?'#23272c':op===1||op===3?fills[op]:'none'}"/>
  ${op===2?'<circle cx="115" cy="90" r="78" fill="#e5c27e" clip-path="url(#right)"/>':''}
  <g fill="none" stroke="#fff"><circle cx="115" cy="90" r="78"/><circle cx="205" cy="90" r="78"/></g>
  <g text-anchor="middle" fill="white" stroke="#23272c" stroke-width="4" paint-order="stroke" font-size="20"><text x="84" y="96">A</text><text x="236" y="96">B</text></g></svg>
  <div class="row">${parts.map((p,i)=>`<button data-op="${i}" class="${i===op?'current':''}">${p}</button>`).join('')}</div>
  <p>${['Все страницы со словом A','Все страницы со словом B','На странице есть оба слова','Есть хотя бы одно слово, возможно оба','Есть A, но нет B'][op]}</p>`;
}
function intro(){
  return `<p>За 45 минут сравни оценки Яндекса и Google с расчётом по формуле включений и исключений. Ответы сохраняются в этом браузере. На общем компьютере после печати нажми «Начать заново».</p>
  <div class="grid"><section><h2>Какие страницы подходят?</h2>Выбирай операцию и следи за закрашенной областью.<div id="venn">${venn()}</div></section>
  <section><h2>Проверь догадку</h2>На 120 страницах есть слово «яблоки» (A), на 80 — «груши» (B). На 30 есть оба слова. Сколько страниц содержат хотя бы одно слово?
  ${field('warm','Количество страниц',true)}<button data-check="warm">Проверить</button>
  ${s.warmCheck?msg(num('warm')===170,num('warm')===170?'Верно! 120 + 80 − 30 = 170.':'При сложении общая область учтена дважды. Вычти её один раз.'):''}
  ${formula}Запиши в тетрадь формулу для T и объясни, зачем вычитать пересечение.</section></div>${guide}`;
}
const hypotheses=['Где оценка для A будет больше?','Что произойдёт с оценкой для A в Яндексе после добавления кавычек?','Как изменится оценка для A в Яндексе при ограничении домена?'];
function calc(k){
  const v=rows.slice(0,6).map((_,i)=>num(k+i));
  const missing=v.slice(0,4).some((n,i)=>s[k+i]==='na');
  const ready=v.slice(0,4).every((n,i)=>s[k+i]==='na'||n!=null&&n>=0);
  const t=ready&&!missing?v[0]+v[1]-v[2]:null;
  const d=t==null?null:v[3]-t;
  return {v,ready,missing,t,d,ok:ready&&(missing||v[4]===t&&v[5]===d),delta:t>0?fmt(Math.abs(d)/t*100)+' %':'—'};
}
function panel(p,e){
  const k='e'+p+e, {v,missing,t,ok,ready,delta}=calc(k);
  const words=p===1?['яблоки','груши']:['"яблоки"','"груши"'];
  return `<section><h2>${engines[e]}</h2>${rows.slice(0,4).map((r,i)=>{
    const id=k+i, na=s[id]==='na';
    return `<div class="line"><b>${r}　${words[i]||['оба слова','хотя бы одно'][i-2]}</b>
    <div class="row">${field('q'+id,'Запрос '+r)}<button data-search="${id}" data-engine="${e}">Искать</button></div>
    <div class="row">${na?'Счётчик недоступен':field(id,'Число страниц '+r,true)}<button data-na="${id}">${na?'Вернуть поле':'Нет данных'}</button></div></div>`
  }).join('')}
  <div class="line">${missing?'Расчёт пропущен из-за отсутствия данных.':rows.slice(4,6).map((r,i)=>`<label>${r}${field(k+(4+i),r,true)}</label>`).join('')}</div>
  <button data-check="${k}">Проверить</button>
  ${s[k+'Check']?msg(ok,!ready?'Заполни все четыре строки целыми неотрицательными числами или укажи отсутствие данных.':missing?'Пропуск отмечен.':!ok?v[4]!==t?'Проверь T. Вычти пересечение из суммы.':'Проверь знак Δ. Из результата ИЛИ вычти T.':'Вычисления верны. '+(t>0?'δ ≈ '+delta:'При T ≤ 0 относительное отклонение не определяем.')):''}</section>`;
}
function chart(p){
  const a=calc('e'+p+0),b=calc('e'+p+1);
  const max=Math.max(1,...[a,b].flatMap(o=>o.v.slice(0,4)));
  const x=a.v[0],y=p===1?b.v[0]:calc('e'+(p-1)+0).v[0];
  const result=x==null||y==null?'Недостаточно данных':x===y?'Одинаково':p===1?(x>y?'Яндекс':'Google'):(x>y?'Увеличится':'Уменьшится');
  return `<section><h2>${names[p]}</h2>${rows.slice(0,4).map((r,i)=>`<b>${r}</b><div class="grid">${[a,b].map(({v},e)=>`<div>${engines[e]}　${fmt(v[i])}<div class="bar ${e?'alt':''}" style="width:${100*Math.max(0,v[i])/max}%"></div></div>`).join('')}</div>`).join('')}
  <p>${hypotheses[p-1]}<br>Гипотеза — ${esc(s['h'+p]||'—')}. Результат — ${result}.</p>
  ${[a,b].map((o,e)=>`<div>${engines[e]}　δ ≈ ${o.ok?o.delta:'—'}</div>`).join('')}</section>`;
}
function experiment(p){
  return `<p>${['A — яблоки, B — груши. Вводи слова без кавычек.','Заключи каждое слово в кавычки отдельно. Сравни найденные словоформы с первым опытом.','Сохрани кавычки. Ограничь все запросы одним доменом ucoz.ru с помощью site:ucoz.ru.'][p-1]} Составь запросы в верхних полях каждой строки. Под ними запиши число страниц.</p>
  ${guide}${select('h'+p,hypotheses[p-1],[...(p===1?engines:['Увеличится','Уменьшится']),'Одинаково','Затрудняюсь ответить'])}
  ${formula}<div class="grid">${panel(p,0)}${panel(p,1)}</div>
  ${[0,1].every(e=>s['e'+p+e+'Check']&&calc('e'+p+e).ok)?chart(p):''}`;
}
const tasks=[
  ['Python — 750 страниц, Java — 600, оба слова — 250. Сколько страниц содержит хотя бы одно слово?',1100,'Сложи размеры множеств и вычти пересечение.'],
  ['Музыка — 820, кино — 640, хотя бы одно слово — 1100. Сколько страниц содержит оба слова?',360,'Вырази пересечение через объединение.'],
  ['Москва — 540, оба города — 120, хотя бы один город — 900. Сколько страниц упоминают Санкт-Петербург?',480,'Из объединения вычти страницы только с Москвой.'],
  ['Только A — 35, оба слова — 15, только B — 20. Найди N(A ∧ B), N(A ∨ B), N(A ∧ ¬B) и N(¬A ∧ B) по порядку.',[15,70,35,20],'Объединение включает три непересекающиеся области.'],
  ['Кошки — 350, собаки — 480, оба слова — 400, хотя бы одно — 430. Что невозможно при точном подсчёте?','Оба нарушения','Сравни пересечение с меньшим множеством, а объединение с большим.',['Только слишком большое пересечение','Только слишком маленькое объединение','Оба нарушения','Ошибок нет']],
  ['Размер пересечения по сравнению с меньшим множеством…','Не больше','Пересечение входит в каждое множество.',['Всегда больше','Не больше','Всегда меньше']],
  ['Размер объединения по сравнению с большим множеством…','Не меньше','Объединение содержит каждое множество.',['Всегда меньше','Не меньше','Всегда больше']],
  ['Что учтено дважды в сумме N(A) + N(B)?','Общие страницы','Посмотри на круги Эйлера.',['Все страницы','Общие страницы','Страницы только A']],
  ['Когда формула гарантирует точное равенство?','При точном подсчёте на одной базе с одинаковыми правилами','Все операции должны относиться к одним и тем же множествам.',['При округлении','При точном подсчёте на одной базе с одинаковыми правилами','Только в Google']],
  ['Что означает отрицательное Δ?','Оценка ИЛИ меньше T','Вспомни порядок вычитания.',['Ошибка формулы','Оценка ИЛИ больше T','Оценка ИЛИ меньше T']]
];
function task(i,report=false){
  const [q,a,h,options]=tasks[i],k='t'+i;
  const keys=[a].flat().map((_,j)=>k+'_'+j);
  const ok=keys.every((id,j)=>(options?s[id]:num(id))===[a].flat()[j]);
  const checked=s[k+'Check'];
  if(report==='score')return Number(ok&&checked);
  return `<section><b>${i%5+1}. ${q}</b>
  ${report?'<p>'+keys.map(id=>esc(s[id]||'—')).join(', ')+'</p>':options?select(keys[0],'Ответ',options):keys.map((id,j)=>`<label>${keys.length>1?['A ∧ B','A ∨ B','A ∧ ¬B','¬A ∧ B'][j]:'Ответ'}${field(id,'Ответ '+(j+1),true)}</label>`).join('')}
  ${report?'':`<button data-check="${k}">Проверить</button>`}
  ${checked?msg(ok,ok?'Верно':h):report?'Не проверено':''}</section>`;
}
const summary=['В каких опытах оценка ближе к модели? Сравни δ двух систем. Что могло вызвать расхождения?','Как повлияли кавычки и ограничение домена? Подкрепи вывод числами. Если данных мало, укажи, чего не хватило.'];
function report(){
  const score=tasks.reduce((n,_,i)=>n+task(i,'score'),0);
  return `<p class="report">${esc(s.student||'Имя не указано')}</p>
  <p>Самопроверка — ${score} из 10. Учитываются проверенные ответы. Достоверность выдачи и выводы оценивает учитель.</p>
  <button class="current" data-print>Печать / Сохранить PDF</button>
  ${[1,2,3].map(p=>`<section><h2>${names[p]}</h2>
  Гипотеза — ${esc(s['h'+p]||'—')}
  <table><tr><th>Страницы</th><th>Яндекс</th><th>Google</th></tr>
  ${rows.map((r,i)=>`<tr><td>${r}</td>${engines.map((_,e)=>{
    const k='e'+p+e,o=calc(k);
    return `<td>${i<4?'<div class="report">'+esc(s['q'+k+i])+'</div>':''}${i===6?o.ok?o.delta:'—':s[k+i]==='na'?'Нет данных':fmt(o.v[i])}</td>`;
  }).join('')}</tr>`).join('')}</table>
  ${engines.map((name,e)=>{const k='e'+p+e,o=calc(k);return `<p>${name} — ${!s[k+'Check']?'нет проверки':!o.ok?'проверь данные':o.missing?'нет данных для расчёта':'расчёт верен'}</p>`}).join('')}</section>`).join('')}
  ${summary.map((q,i)=>`<section class="report"><b>${q}</b><p>${esc(s['note'+i]||'—')}</p></section>`).join('')}
  ${tasks.map((_,i)=>(i%5===0?`<h2>${names[i?6:5]}</h2>`:'')+task(i,true)).join('')}`;
}
function render(){
  const p=s.page||0;
  $('nav').innerHTML=names.map((n,i)=>`<button data-page="${i}" title="${n}" aria-label="${n}" ${p===i?'class="current" aria-current="step"':''}>${i+1}</button>`).join('')+`<span>${names[p]}</span>`;
  $('article').innerHTML=(p?`<h2>${names[p]}</h2>`:'')+
    (!p?intro():p<4?experiment(p):p===4?[1,2,3].map(chart).join('')+note('note0',summary[0]):
    p===7?report():(p===5?'<p>Считай данные точными. Запиши решения в тетрадь.</p>':'')+
    Array.from({length:5},(_,i)=>task(i+(p===6?5:0))).join('')+
    (p===6?note('note1',summary[1])+field('student','Имя и класс')+'<p>Введи имя и класс для отчёта. Данные останутся в браузере.</p>':''));
  $('footer').innerHTML=(p?`<button data-page="${p-1}">Назад</button>`:'')+(p<7?`<button class="current" data-page="${p+1}">Далее — ${names[p+1]}</button>`:'');
}
function invalidate(k){
  if(/^e[1-3]/.test(k)){
    const base=k.slice(0,3);
    delete s[base+'Check'];
    if(+k[3]<4){delete s[base+4];delete s[base+5]}
  }else delete s[k.split('_')[0]+'Check'];
}
document.oninput=({target:f})=>{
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
  save();
};
document.addEventListener('focusout',({target:f})=>{
  if(f.hasAttribute('data-num')&&num(f.dataset.k)!=null)f.value=fmt(num(f.dataset.k));
});
document.onclick=({target:b})=>{
  if(b.tagName!=='BUTTON')return;
  const d=b.dataset;
  if(b.id==='clear'){
    if(!confirm('Удалить все ответы этой работы из браузера?'))return;
    s={};
  }else if(d.search){
    const q=s['q'+d.search]?.trim();
    if(!q){$('[data-k="q'+d.search+'"]').focus();return}
    window.open((+d.engine?'https://www.google.com/search?q=':'https://yandex.ru/search/?text=')+encodeURIComponent(q),'_blank','noopener,noreferrer');
    return;
  }else if(d.op){$('#venn').innerHTML=venn(+d.op);return}
  else if(d.print!==undefined){window.print();return}
  else if(d.page!==undefined){s.page=+d.page;window.scrollTo(0,0)}
  else if(d.na){s[d.na]=s[d.na]==='na'?'':'na';invalidate(d.na)}
  else if(d.check)s[d.check+'Check']=true;
  save();render();
};
render();
