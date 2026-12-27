// Схемы. Узлы хранят ссылки на входы A…F или индексы других узлов.
const circuitLab = (() => {
const letters='ABCDEP', names=['И','ИЛИ','НЕ','Искл. ИЛИ','И-НЕ','ИЛИ-НЕ'];
const chars='&|!^%$', signs=['∧','∨','¬','⊕','↑','↓'];
const calc=[(a,b)=>a&b,(a,b)=>a|b,a=>1-a,(a,b)=>a^b,(a,b)=>1-(a&b),(a,b)=>1-(a|b)];
const arity=t=>t===2?1:2;
const inputs=n=>[...letters.slice(0,n)];
const sets=n=>Array.from({length:2**n},(_,i)=>[...i.toString(2).padStart(n,'0')].map(Number));
const blank=(n=2,m=1)=>({n,bits:Array(n).fill(0),g:[],out:Array(m).fill(null)});
const clone=x=>JSON.parse(JSON.stringify(x));
function compile(code,n){
 const b=blank(n||1);
 for(const [i,expr] of code.split(',').entries()){
  const a=[];
  for(const c of expr){
   if(letters.includes(c)){b.n=Math.max(b.n,letters.indexOf(c)+1);a.push(c);continue}
   const t=chars.indexOf(c),p=a.splice(-arity(t));
   if(t<0||p.length!==arity(t))throw Error(code);
   let k=b.g.findIndex(g=>g.t===t&&String(g.p)===String(p));
   if(k<0)k=b.g.push({t,p})-1;
   a.push(k);
  }
  if(a.length!==1)throw Error(code);
  b.out[i]=a[0];
 }
 b.bits=Array(b.n).fill(0);
 return arrange(b);
}
function inspect(b,bits=b.bits,formula=false){
 const v=[],depth=[],used=new Set(),busy=new Set();
 function read(id){
  if(id===null)return null;
  if(typeof id==='string')return formula?id:bits[letters.indexOf(id)];
  if(busy.has(id))throw Error('Цикл');
  if(id in v)return v[id];
  busy.add(id);
  const {p,t}=b.g[id],xs=p.map(read);
  depth[id]=1+Math.max(...p.map(x=>depth[x]||0));
  busy.delete(id);
  if(xs.includes(null))return v[id]=null;
  if(!formula)return v[id]=calc[t](...xs);
  const str=t===2?'¬'+xs[0]:'('+xs.join(' '+signs[t]+' ')+')';
  return v[id]=str.length>300?'X'+(id+1):str;
 }
 const out=b.out.map(read);
 v.forEach((_,i)=>used.add(i));
 b.g.forEach((_,i)=>read(i));
 return {out,v,depth,used,read};
}
function arrange(b){
 const {depth}=inspect(b),slots={};
 b.g.forEach((g,i)=>{g.x=depth[i];const free=slots[g.x]??=new Set();g.y=typeof g.p[0]==='string'?letters.indexOf(g.p[0]):0;while(free.has(g.y))g.y++;free.add(g.y)});
 return b;
}
function valid(b){
 try{
 const range=(x,max)=>Number.isInteger(x)&&x>=0&&x<max;
 const ref=x=>x===null||range(x,b.g.length)||inputs(b.n).includes(x);
 if(!range(b.n,7)||b.n<1||!Array.isArray(b.bits)||b.bits.length!==b.n||!b.bits.every(x=>range(x,2))||
 !Array.isArray(b.out)||!b.out.length||b.out.length>3||!b.out.every(ref)||!Array.isArray(b.g)||b.g.length>48||
 !b.g.every(({t,p,x,y})=>range(t,6)&&Array.isArray(p)&&p.length===arity(t)&&p.every(ref)&&range(x,50)&&x&&range(y,48)))return false;
 inspect(b);return true;
 }catch{return false}
}
function migrate(s){
 if(s?.g)return s;
 if(!s?.gates)return null;
 try{return arrange({n:s.count,bits:s.bits.slice(0,s.count),out:[s.lamp],g:s.gates.map(g=>({t:g.type==='XOR'?3:names.indexOf(g.type),p:g.inputs}))})}catch{return null}
}
function vector(b){return sets(b.n).map(bits=>inspect(b,bits).out.join('')).join('')}
function expression(s,n){
 const a=[],ops=[],priority={'(':0,'∨':1,'⊕':2,'∧':3,'¬':4};
 let need=true;
 function pop(){const op=ops.pop();if(!op||op==='(')throw Error();a.push(chars[signs.indexOf(op)])}
 for(const c of s.toUpperCase().replace(/\s/g,'')){
  if(need&&inputs(n).includes(c)){a.push(c);need=false}
  else if(need&&'¬('.includes(c))ops.push(c);
  else if(!need&&c===')'){while(ops.at(-1)!=='(')pop();ops.pop()}
  else if(!need&&'∧∨⊕'.includes(c)){while(priority[ops.at(-1)]>=priority[c])pop();ops.push(c);need=true}
  else throw Error();
 }
 while(ops.length)pop();
 if(need)throw Error();
 return compile(a.join(''),n);
}
// Маршруты проходят по свободным каналам между рядами и столбцами.
const dx=176,dy=132;
function layout(b){
 const end=1+Math.max(0,...b.g.map(g=>g.x)),rows=Math.max(b.n,b.out.length,...b.g.map(g=>1+g.y));
 const pt=(x,y)=>[72+x*dx,72+y*dy];
 const pos=id=>typeof id==='string'?pt(0,letters.indexOf(id)):pt(b.g[id].x,b.g[id].y);
 const dest=i=>pt(end,i);
 const lines=[],lanes=new Map();
 function wire(id,[x,y],offset,key){
  if(id===null)return;
  const [u,v]=pos(id),a=u+42,d=x-42,e=y+offset;
  const path=[[a,v]],near=x-u===dx;
  const lane=(k)=>{let l=lanes.get(k)||0;lanes.set(k,l+1);return (l%7-3)*6};
  const h=u+dx/2+lane('v'+u);
  if(near&&v!==e)path.push([h,v],[h,e]);
  else if(!near){
   const f=x-dx/2+lane('v'+(x-dx)),z=v+dy/2+lane('h'+v)*0.45;
   path.push([h,v],[h,z],[f,z],[f,e]);
  }
  path.push([d,e]);lines.push({id,path,key});
 }
 b.g.forEach((g,i)=>g.p.forEach((id,j)=>wire(id,pos(i),g.p.length===1?0:j?23:-23,i+':'+j)));
 b.out.forEach((id,i)=>wire(id,dest(i),0,'o:'+i));
 return {pos,dest,lines,w:end*dx+144,h:rows*dy+12};
}

const modes=['Мастерская','Анализ','Синтез','Поиск ошибок','Оптимизация','Устройства','Самостоятельная'];
const kinds=['Выход','Сигналы','Формула','Таблица','Все наборы','Сравнение','По выражению','По таблице','По условию','Исправление','Ограничения','Устройство'];
const series='AB& AB| AB!& AB|! AB&! AB^ AB!| A!B!& AB|C& AB&C!| AB!C|& AB^C& AB&C|! AB|AC|& A!B&AC&| AB|C!D&^ AB&AC&|BC&| AB^CD^& ABC&|D!& AB|CD&!& AB&CD&| AB^C^ AB!&CD!&| ABC|&A!D&|'.split(' ');
const stories=[
 ['Два ключа','Лампа горит тогда и только тогда, когда оба ключа A и B включены.','AB&'],
 ['Два звонка','Сигнал звучит, пока нажата хотя бы одна кнопка A или B.','AB|'],
 ['Блокировка','A включает свет, но B запрещает включение даже при A = 1.','AB!&'],
 ['Один из двух','Лампа горит, когда включён ровно один из ключей A и B. Используйте И, ИЛИ и НЕ.','AB^'],
 ['Сигнализация','C включает охрану. Тревога нужна только при включённой охране, если движение обнаружил хотя бы один датчик A или B.','AB|C&'],
 ['Проветривание','Включите вентилятор при одновременном превышении температуры A и влажности B либо по команде C.','AB&C|'],
 ['Замок','Код A и карта B вместе или команда охраны C открывают дверь. Блокировка D запрещает открытие во всех случаях.','AB&C|D!&'],
 ['Голосование','Решение принято, если за него подано не менее двух из трёх голосов A, B, C.','AB&AC&|BC&|'],
 ['Полив','Полив нужен, если почва сухая A, дождя B нет и бак не пуст C (C = 1 означает наличие воды).','AB!&C&'],
 ['Резерв','Перейдите на резерв при отказе основной линии A или B, если резерв готов C. Единица на A и B означает исправность.','AB&!C&'],
 ['Сейф','Два ключа A, B должны совпадать по состоянию. Кроме того, нужен допуск C.','AB^!C&'],
 ['Лестница','При всех выключенных ключах свет погашен. Переключение любого из трёх ключей A, B, C меняет состояние света.','AB^C^'],
 ['Канал','Если A = 1, передайте сигнал B, иначе передайте C.','AB&A!C&|'],
 ['Насос','Запуск разрешён при запросе A или B, если отсутствуют перегрев C и утечка D.','AB|CD|!&'],
 ['Судьи','Для победы нужен голос старшего судьи C и хотя бы одного из судей A и B.','CAB|&'],
 ['Дежурный','Подайте сигнал, когда ровно один из трёх пультов A, B, C активен.','AB!&C!&A!B&C!&|A!B!&C&|'],
 ['Линия','Обе пары датчиков (A, B) и (C, D) должны содержать хотя бы один активный датчик.','AB|CD|&'],
 ['Контроль','Выдайте 1, если целиком активна ровно одна из пар (A, B) и (C, D).','AB&CD&^'],
 ['Склад','Включите свет при движении A в темноте B либо вручную C. Аварийный выключатель D имеет приоритет и гасит свет.','AB&C|D!&'],
 ['Робот','Движение разрешено, если путь свободен A и есть ровно одна команда направления B или C. В режиме обслуживания D движение запрещено.','ABC^&D!&']
];
const devices=[
 ['Полусумматор','Сложите два бита A, B. F – сумма без переноса, G – перенос.','AB^,AB&'],
 ['Полувычитатель','Вычтите B из A. F – бит разности, G – заём.','AB^,A!B&'],
 ['Компаратор','Сравните биты A и B. F означает A > B, G означает равенство, H означает A < B.','AB!&,AB^!,A!B&'],
 ['Демультиплексор','При B = 0 передайте A на F, иначе на G. Неактивный выход равен нулю.','AB!&,AB&'],
 ['Дешифратор','F, G и H распознают соответственно коды AB = 00, 01 и 10. Для 11 все выходы нулевые.','A!B!&,A!B&,AB!&'],
 ['Общий узел','Соберите F = (A ∧ B) ∨ C и G = (A ∧ B) ∨ D. Используйте до трёх элементов.','AB&C|,AB&D|'],
 ['Сумматор','Сложите биты A, B и входной перенос C. F – младший бит суммы, G – выходной перенос.','AB^C^,AB&AB^C&|'],
 ['Двухразрядная сумма','Сложите двоичные числа AB и CD. Выходы HGF образуют результат от старшего бита к младшему.','BD^,AC^BD&^,AC&AC^BD&&|']
];
const limits=[
 ['AB&AC&|','ABC|&'],['AAB&|','A'],['AB|AC|&','ABC&|'],['AAB|&','A'],
 ['A!B!&!','AB|'],['A!B!|!','AB&'],['AB&A!B&|','B'],['AB|A!B|&','B'],
 ['AB|','AA%BB%%',4],['AB&','AB%AB%%',4],['AB^','AAB%%BAB%%%',4],['A!','AA%',4],
 ['AB&','AA$BB$$',5],['AB|','AB$AB$$',5],['AB^!','AAB$$BAB$$$',5],['A!','AA$',5]
];
function task(k,code,i,extra={}){
 const goal=compile(code),{n}=goal;
 const q={k,goal,i,allowed:[0,1,2,3,4,5],title:kinds[k],text:'',...extra};
 q.start=k<=5||k===9?clone(goal):blank(n,goal.out.length);
 q.start.bits=sets(n)[(i*5+1)%2**n];
 if(k===2||k===3||k===4)q.start.bits.fill(0);
 if(k===5&&!(i%2)&&goal.g.at(-1).t<=1){
  const pair=clone(goal),g=pair.g.at(-1),idx=pair.g.length-1;
  g.p=g.p.map(x=>pair.g.push({t:2,p:[x]})-1);
  g.t=1-g.t;
  pair.out[0]=pair.g.push({t:2,p:[idx]})-1;
  q.pair=arrange(pair);
 }else if(k===5){
  const pair=clone(goal);
  if(i%2){
   const gate=pair.g.find(g=>g.p.length===2);
   gate.t=gate.t===0?1:0;
  }
  else {
   const last=pair.g.at(-1);
   if(last.p.length===2)last.p.reverse();
   else pair.g[0].p.reverse();
  }
  if(i%2&&vector(pair)===vector(goal)){
   pair.out[0]=pair.g.push({t:2,p:[pair.out[0]]})-1;
  }
  if(!(i%2)){
   const id=pair.out[0];
   pair.g.push({t:2,p:[id]},{t:2,p:[id+1]});pair.out[0]=id+2;
  }
  q.pair=arrange(pair);
 }
 if(k===9){
  const g=q.start.g.at(-1);
  q.issue=i%5;
  if(q.issue===1||q.issue===4)g.p[0]=null;
  if(q.issue===4&&g.p.length>1)g.p[1]=null;
  if(q.issue===3){q.start.out[0]=q.start.g.push({t:2,p:[q.start.out[0]]})-1;arrange(q.start)}
  if([0,2].includes(q.issue))g.t=g.t===2?2:g.t===0?1:0;
  if([0,2,3].includes(q.issue)&&vector(q.start)===vector(goal)){
   q.issue=1;g.t=goal.g.at(-1).t;g.p[0]=null;
  }
 }
 return q;
}
function bank(){
 const all=[];
 for(let i=0;i<24;i++)all.push(task(i%5,series[i],i));
 for(let i=0;i<12;i++)all.push(task(5,series[i+6],i));
 for(let i=0;i<20;i++)all.push(task(6,series[i+2],i));
 for(let i=0;i<16;i++)all.push(task(7,series[i+4],i));
 stories.forEach(([title,text,c],i)=>all.push(task(8,c,i,{title,text,...(i===3?{allowed:[0,1,2]}:{})})));
 for(let i=0;i<20;i++)all.push(task(9,series[i+2],i));
 limits.forEach(([source,c,t],i)=>all.push(task(10,source,i,{limit:compile(c).g.length,allowed:t?[t]:[0,1,2]})));
 devices.forEach(([title,text,c],i)=>all.push(task(11,c,i,{title,text,...(i===5?{limit:3}:{})})));
 return all;
}
function generate(k,level,seed){
 const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)};
 if(k===10){
  const i=rand(limits.length),[source,c,t]=limits[i],n=compile(source).n;
  const swap=x=>letters[(letters.indexOf(x)+1)%n];
  return task(10,source.replace(/[ABC]/g,swap),i,{limit:compile(c).g.length,allowed:t?[t]:[0,1,2]});
 }
 if(k===8){
  const i=rand(stories.length),[title,text,c]=stories[i],n=compile(c).n;
  const swap=x=>letters[(letters.indexOf(x)+1)%n];
  return task(8,c.replace(/[ABCD]/g,swap),i,{title,text:text.replace(/[ABCD]/g,swap),...(i===3?{allowed:[0,1,2]}:{})});
 }
 const pool=inputs(level+2),pick=()=>pool.splice(rand(pool.length),1)[0];
 let c=pick();
 while(pool.length){
  const r=pick()+(rand(3)?'':'!');
  c=(rand(2)?c+r:r+c)+'&|^'[rand(level?3:2)];
  if(level&&rand(4)===0)c+='!';
 }
 return task(k,c,rand(256));
}

const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const tag=(a,label,attr='',cls='secondary')=>`<button type="button" class="ui-button ${cls}" data-a="${a}" ${attr}>${label}</button>`;
const select=(key,label,list,id)=>`<label>${label} <select class="ui-field" data-s="${key}">${list.map(([v,t])=>`<option value="${v}" ${v==id?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
const row=s=>`<div class="ui-row">${s}</div>`;
const field=(id,label,value,size=1)=>`<input class="ui-field" data-f="${id}" aria-label="${esc(label)}" maxlength="${size}" value="${esc(value)}" ${size===1?'inputmode="numeric"':''}>`;
const output=i=>'FGH'[i],xname=i=>'X'+(i+1);
const groups=[[],[0,1,2,3,4,5],[6,7,8],[9],[10],[11]];
function mount(root,lesson){
 const all=bank(),hub=window.sborkaStudy,active=hub?.active;
 const key='draft:circuits:v2';
 let storage;
 let data={drafts:{},saved:[],solved:{}},warn='';
 try{
  storage=active?hub.storage:sessionStorage;
  const cache=lesson?null:JSON.parse(storage.getItem(key));
  if(cache?.drafts&&cache.saved&&cache.solved)data=cache;
 }catch{warn='Хранилище недоступно.'}
 const readLink=new URLSearchParams(location.search).get('circuit')||'';
 if(!lesson&&readLink.startsWith('b')&&location.protocol!=='file:'){
  const u=new URL(location.href);u.searchParams.delete('circuit');
  history.replaceState(history.state,'',u);
 }
 let filesOpen=false,mode=0,id='work',q,b,fields,undo=[],redo=[],src=null,sel=null,feedback='',pass=false,zoom=1,step=-1,table=false,trace=false,fail=null,genLevel=1,examIndex=0;
 const exam=()=>mode===6;
 const fixed=()=>q&&q.k<=5;
 const locked=()=>fixed()||q?.k===9;
 function report(index,error){
  if(lesson||!active||!hub.active)return;
  const title=q.title+' '+(String(index).startsWith('r')?'вариант '+index:1+Number(index));
  const result=fixed()?Object.values(fields).join(' '):inspect(b,b.bits,true).out.map((x,i)=>output(i)+' = '+(x??'не подключён')).join(', ');
  hub.record('circuits',(exam()?'Самостоятельная – ':'')+title,(result||'Нет ответа')+(error?' – '+error:''),!error);
 }
 const current=()=>({b,fields});
 function save(){
  if(lesson){lesson.save(b);return}
  if(hub?.active!==active)return;
  data.drafts[id]=current();
  if(active)data.last=id;
  if(location.protocol!=='file:'&&!exam()&&q&&new URLSearchParams(location.search).has('circuit')){
   const url=new URL(location.href);url.searchParams.set('circuit',id);history.replaceState(history.state,'',url);
  }
  if(location.protocol!=='file:'&&(!q||exam())&&new URLSearchParams(location.search).has('circuit')){
   const url=new URL(location.href);url.searchParams.delete('circuit');history.replaceState(history.state,'',url);
  }
  try{storage.setItem(key,JSON.stringify(data))}catch{warn='Не удалось сохранить работу.'}
 }
 function reset(){src=sel=null;trace=false;fail=null;step=-1;feedback='';pass=false}
 function open(next,custom){
  reset();id=String(next);undo=[];redo=[];zoom=1;table=false;
  q=custom||all[+id];
  const d=data.drafts[id];
  b=valid(d?.b)&&(!q||d.b.n===q.goal.n&&d.b.out.length===q.goal.out.length)?clone(d.b):clone(q?.start||compile('AB!&'));
  fields={...d?.fields};
  if(fixed())b=clone(q.start);
  if(!exam())mode=q?groups.findIndex(g=>g.includes(q.k)):0;
 }
 function startExam(){
  if(!data.exam)data.exam=[0,3,6,7,8,9].map(k=>{
   const ids=all.flatMap((t,i)=>t.k===k?[i]:[]);
   return ids[Math.floor(Math.random()*ids.length)];
  });
  mode=6;open('exam'+examIndex,all[data.exam[examIndex]]);
 }
 if(lesson){
  const n=lesson.level===5?3:2;
  const old=migrate(lesson.board);
  b=valid(old)&&old.n===n&&old.out.length===1&&old.g.every(g=>g.t<(lesson.level===4?3:4))?old:blank(n);
  fields={};
  root.innerHTML='';
  const style=document.createElement('link');style.rel='stylesheet';style.href='design.css';root.before(style);
 }else{
  open('work');
  if(!readLink&&active&&data.last&&all[+data.last])open(data.last);
  if(!readLink&&active&&data.exam&&/^exam[0-5]$/.test(data.last)){examIndex=Number(data.last.slice(-1));startExam()}
  if(all[+readLink]&&readLink!=='')open(+readLink);
  else if(/^r(?:[0-9]|10)-[0-2]-\d+$/.test(readLink)){
   const [k,l,s]=readLink.slice(1).split('-').map(Number);genLevel=l;open(readLink,generate(k,l,s));
  }else if(readLink.startsWith('b')){
   try{const copy=JSON.parse(atob(readLink.slice(1)));if(valid(copy)){open('shared');b=copy}}catch{}
  }
 }
 const allowed=()=>lesson?(lesson.level===4?[0,1,2]:[0,1,2,3]):q?.allowed||[0,1,2,3,4,5];
 function mutate(fn){
  const prev=clone(b);fn();
  if(!valid(b)){b=prev;feedback='Проверьте соединение. Замкнутая цепь недопустима.';src=null;return}
  undo.push(prev);if(undo.length>60)undo.shift();redo=[];reset();b.done=false;
 }
 function board(model,second=false){
  const {pos,dest,lines,w,h}=layout(model),r=inspect(model),staticBoard=fixed()||second;
  const show=!q||trace||q.k>=6&&!exam()&&q.k!==9;
  const value=id=>!show||id===null||typeof id==='number'&&step>=0&&r.depth[id]>step?null:r.read(id);
  const at=([x,y])=>`left:${x}px;top:${y}px`;
  const pin=(a,name,v,side,off=0)=>`<button class="cx-pin ${side}" style="top:calc(50% + ${off}px)" data-a="${a}" aria-label="${name}${v==null?'':', '+v}" data-v="${v}" ${staticBoard?'disabled':''} aria-pressed="${a==='src:'+src}">${v??(side==='left'&&!staticBoard?'＋':'–')}</button>`;
  const mark=id=>`data-node="${id}"`;
  const forks=lines.filter((l,i)=>lines.findIndex(w=>w.id===l.id)===i&&lines.filter(w=>w.id===l.id).length>1)
    .map(({id})=>{const [x,y]=pos(id);return '<circle cx="'+(x+64)+'" cy="'+y+'" r="5" fill="#192e3d"/>'}).join('');
  const paths=lines.map(({id,path,key})=>{
   const d='M'+path.map(p=>p.join(',')).join(' L');
   return `<g ${mark(id)} data-v="${value(id)}"><path d="${d}" stroke="#f4f8fa" stroke-width="8"/><path d="${d}" class="signal" stroke-width="3" ${show&&value(id)==null?'stroke-dasharray="6 5"':''}/></g>`;
  }).join('');
  const nodes=inputs(model.n).map((a,i)=>`<div class="cx-node start" ${mark(a)} style="${at(pos(a))}"><button data-a="bit:${i}" aria-pressed="${!!model.bits[i]}" ${staticBoard?'disabled':''}>${a} ${model.bits[i]}</button>${pin('src:'+a,'Выход '+a,model.bits[i],'right')}</div>`).join('')+
  model.g.map(({t,p},i)=>{
   const hide=q?.issue===2&&i===model.g.length-1&&t===q.start.g[i].t;
   return `<div class="cx-node gate" ${mark(i)} style="${at(pos(i))}"><span>${xname(i)}</span><button aria-pressed="${sel===i&&!second}" aria-label="${hide?'Неизвестный элемент':names[t]} ${xname(i)}" data-a="gate:${i}" ${staticBoard?'disabled':''} class="${t===2||t>3?'inv':''}">${hide?'?':['&amp;','1','1','=1','&amp;','1'][t]}</button>${p.map((id,j)=>pin('in:'+i+':'+j,'Вход '+(j+1)+' '+xname(i),value(id),'left',p.length===1?0:j?23:-23)).join('')}${pin('src:'+i,'Выход '+xname(i),value(i),'right')}</div>`;
  }).join('')+
  model.out.map((id,i)=>`<div class="cx-node finish" style="${at(dest(i))}">${pin('in:o:'+i,'Вход '+output(i),value(id),'left')}<strong data-v="${value(id)}">${output(i)}${show?' = '+(value(id)??'–'):''}</strong></div>`).join('');
  return `<div class="cx-view" tabindex="0" aria-label="Поле схемы"><div style="width:${w*zoom}px;height:${h*zoom}px"><div class="cx-grid" style="width:${w}px;height:${h}px;transform:scale(${zoom})"><svg width="${w}" height="${h}" aria-hidden="true">${paths}${forks}</svg>${nodes}</div></div></div>`;
 }
 function truth(model,kind){
  const mid=kind==='live'?model.g.map((_,i)=>xname(i)):[];
  return `<div class="cx-scroll"><table><thead><tr>${[...inputs(model.n),...mid,...model.out.map((_,i)=>output(i))].map((x,i)=>`<th ${mid.length&&i>=model.n&&i<model.n+mid.length?'data-node="'+(i-model.n)+'"':''}>${x}</th>`).join('')}</tr></thead><tbody>${sets(model.n).map((bits,i)=>{
   const r=inspect(model,bits),live=kind==='live';
   return `<tr ${live?'tabindex="0" data-a="row:'+i+'"':''} aria-current="${live&&bits.join('')===b.bits.join('')}">${bits.map(x=>'<td>'+x+'</td>').join('')}${mid.map((_,j)=>`<td data-node="${j}">${r.v[j]??'–'}</td>`).join('')}${r.out.map(x=>`<td>${kind==='fill'?field('r'+i,'F при '+bits.join(''),fields['r'+i]):x??'–'}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div>`;
 }
 function prompt(){
  const {k,goal,title,text,limit,issue}=q,formula=esc(inspect(goal,goal.bits,true).out[0]);
  const instructions=['Укажите значение F для заданных входов.','Определите сигналы на выходах элементов.','Запишите выражение для F.','Заполните столбец F.','Перечислите через пробел все наборы с F = 1. Порядок переменных – '+inputs(b.n).join('')+'.','Равносильны ли схемы? Напишите «да» либо один набор, на котором выходы различаются.','Соберите схему для F = '+formula,'Постройте схему по таблице истинности.',text,
   ['Замените один элемент','Восстановите соединение','Определите элемент со знаком вопроса','Удалите лишний инвертор','Восстановите недостающие связи'][issue]+' для F = '+formula,
   'Соберите F = '+formula+'. '+(q.allowed.length===1?'Используйте только '+names[q.allowed[0]]+'.':''),text];
  return `<div class="cx-task"><b>${title}</b> ${instructions[k]} ${limit!=null?'Максимум элементов – '+limit+'.':''}</div>`;
 }
 function answer(){
  if(q.k===3)return truth(b,'fill');
  if(q.k===1)return row(b.g.map((_,i)=>`<label>${xname(i)} ${field('x'+i,xname(i),fields['x'+i])}</label>`).join(''));
  return row('<label>Ответ '+field('a','Ответ',fields.a,q.k===0?1:180)+'</label>')+(q.k===2?row([...inputs(b.n),'¬','∧','∨','⊕','(',')','⌫'].map(c=>tag('key:'+c,c)).join('')):'');
 }
 function check(){
  const k=q?.k,r=inspect(b);
  if(fixed()){
   const a=(fields.a||'').trim();
   if(k===1||k===3){
    const vals=k===1?r.v:[...vector(b)],pre=k===1?'x':'r';
    const j=vals.findIndex((v,i)=>String(v)!==fields[pre+i]);
    return j<0?'':k===1?'Проверьте '+xname(j)+'.':'Проверьте набор '+sets(b.n)[j].join('')+'.';
   }
   if(!a)return 'Введите ответ.';
   if(k===0)return a===String(r.out[0])?'':'Проследите сигнал до последнего элемента.';
   if(k===2){
    try{return vector(expression(a,b.n))===vector(b)?'':'Выражение неравносильно схеме.'}catch{return 'Проверьте скобки и знаки операций.'}
   }
   if(k===4)return a.split(/[\s,;]+/).sort().join(' ')===sets(b.n).filter(t=>inspect(b,t).out[0]).map(t=>t.join('')).join(' ')?'':'Проверьте полноту списка наборов.';
   if(k===5){
    const same=vector(b)===vector(q.pair);
    if(a.toLowerCase()==='да')return same?'':'Есть набор с разными выходами.';
    if(!/^[01]+$/.test(a)||a.length!==b.n)return 'Введите «да» или двоичный набор длины '+b.n+'.';
    return inspect(b,[...a].map(Number)).out[0]!==inspect(q.pair,[...a].map(Number)).out[0]?'':'На этом наборе выходы совпадают.';
   }
  }
  if(r.out.includes(null))return 'Подключите выходы и незаполненные входы используемых элементов.';
  if(b.g.some(g=>!allowed().includes(g.t)))return 'Используйте разрешённые элементы.';
  if(k===9){
   if(q.issue===3&&b.g.length!==q.start.g.length-1)return 'Уберите одну инверсию.';
   const diff=b.g.filter((g,i)=>g.t!==q.start.g[i].t).length;
   if([0,2].includes(q.issue)&&diff!==1)return 'Замените ровно один элемент.';
  }
  for(const t of sets(b.n)){
   const got=inspect(b,t).out,want=lesson?[Number(lesson.target(...t))]:inspect(q.goal,t).out;
   const j=got.findIndex((x,i)=>x!==want[i]);
   if(j>=0){
    fail=t;if(!exam())b.bits=t;
    return inputs(b.n).map((a,i)=>a+' = '+t[i]).join(', ')+'. Получено '+output(j)+' = '+got[j]+', требуется '+want[j]+'.';
   }
  }
  if(q?.limit!=null&&b.g.length>q.limit)return 'Функция верна. Сократите число элементов до '+q.limit+'.';
  return '';
 }

 function explain(t){
  const [a,c,d,e]=t;
  if(q.k===8&&!id.startsWith('r')){
   const reasons=[
    'Для света нужны два включённых ключа.',
    'Одного нажатия достаточно. Две кнопки вместе тоже дают сигнал.',
    c?'Блокировка B имеет приоритет над A.':'Блокировка снята. Выход повторяет A.',
    a===c?'Состояния ключей одинаковы.':'Ключи находятся в разных состояниях.',
    !d?'Охрана выключена.':a||c?'Охрана включена, обнаружено движение.':'Оба датчика молчат.',
    d?'Команда C включает вентилятор независимо от показаний.':'Без команды C нужны оба превышения.',
    e?'Блокировка D запрещает открытие.':d?'Охрана разрешила доступ.':'Проверьте код и карту вместе.',
    'Голосов за – '+(a+c+d)+'. Нужны хотя бы два.',
    'Для полива одновременно нужны сухая почва, отсутствие дождя и запас воды.',
    !d?'Резерв недоступен.':'Отказ любой из двух линий требует переключения.',
    d?'При допуске ключи должны совпадать.':'Без допуска сейф закрыт.',
    'Включено ключей – '+(a+c+d)+'. Каждая единица меняет состояние света.',
    a?'Выбран канал B.':'Выбран канал C.',
    d||e?'При перегреве или утечке пуск запрещён.':'Проверьте, есть ли хотя бы один запрос.',
    d?'Достаточно одного голоса из A и B.':'Без голоса C победы нет.',
    'Активных пультов – '+(a+c+d)+'. Должен быть ровно один.',
    'В первой паре активны '+(a+c)+', во второй – '+(d+e)+'.',
    'Полностью активных пар – '+(a*c+d*e)+'.',
    e?'Аварийный выключатель гасит свет.':d?'Включён ручной режим.':'Проверьте движение и темноту одновременно.',
    e||!a?'Движение запрещено.':'Команд направления – '+(c+d)+'.'
   ];
   return reasons[q.i];
  }
  if(q.k===7)return 'Сравните строку таблицы с сигналом на выходе.';
  if(q.k===11)return q.text;
  const r=inspect(q.goal,t);
  return 'Вычислите сначала '+escFormula(q.goal)+'. На этом наборе требуется '+r.out.join(', ')+'.';
 }
 function escFormula(model){return inspect(model,model.bits,true).out.join(', ')}
 function verify(){
  fail=null;trace=false;
  const error=check();pass=!error;b.done=pass;
  feedback=error||'Верно!'+(fixed()?'':' Проверены все наборы входов.');
  if(pass)data.solved[id]=true;
  report(id,error);
  draw();return pass;
 }
 function nav(){
  const tabs=`<div class="ui-tabs">${modes.map((m,i)=>`<button data-a="mode:${i}" aria-pressed="${i===mode}">${m}</button>`).join('')}</div>`;
  if(!mode)return tabs;
  if(exam())return tabs+row(data.exam.map((_,i)=>tag('exam:'+i,i+1,'',examIndex===i?'':'secondary')).join('')+tag('finish','Завершить','','')+tag('new','Другой вариант'));
  const counters={};
  const list=all.flatMap((t,i)=>groups[mode].includes(t.k)?[[i,(data.solved[i]?'✓ ':'')+kinds[t.k]+' '+(counters[t.k]=(counters[t.k]||0)+1)+(t.title!==kinds[t.k]?' – '+t.title:'')]]:[]);
  if(id.startsWith('r'))list.push([id,'Новый вариант']);
  return tabs+row(select('task','Задание',list,id)+tag('next','Следующее')+([1,2,3,4].includes(mode)?(q.k===8||q.k===10?'':select('difficulty','Уровень',[[0,'Базовый'],[1,'Средний'],[2,'Сложный']],genLevel))+tag('generate','Другой пример'):''));
 }
 function tools(){
  const replace=q?.k===9&&[0,2].includes(q.issue);
  return row((!locked()||replace?allowed().map(t=>tag('add:'+t,(replace?'':'＋ ')+names[t],`title="${['Оба входа равны 1','Хотя бы один вход равен 1','Инверсия','Входы различны','Отрицание И','Отрицание ИЛИ'][t]}"`)).join(''):'')+
   (!fixed()?tag('undo','↶','aria-label="Отменить" '+(undo.length?'':'disabled'))+tag('redo','↷','aria-label="Повторить" '+(redo.length?'':'disabled'))+
    (!locked()||q?.issue===3?tag('delete','Удалить',sel==null?'disabled':''):'')+tag('clear',locked()?'Сначала':'Очистить'):'')+
   tag('layout','Выровнять')+tag('minus','−','aria-label="Уменьшить"')+tag('fit','Вписать')+tag('plus','＋','aria-label="Увеличить"'));
 }
 function draw(){
  save();
  const view=root.querySelector('.cx-view'),left=view?.scrollLeft||0,top=view?.scrollTop||0;
  const focus=root.getRootNode().activeElement?.dataset?.a;
  const r=inspect(b),depth=Math.max(0,...r.depth);
  const formula=inspect(b,b.bits,true);
  const summary=`<div class="cx-info">${formula.out.map((s,i)=>output(i)+' = '+esc(s??'–')).join(' ')}<small>Элементов – ${b.g.length}　Инверсий – ${b.g.filter(g=>[2,4,5].includes(g.t)).length}　Глубина – ${Math.max(0,...b.out.map(x=>r.depth[x]||0))}　Вне схемы – ${b.g.length-r.used.size}</small></div>`;
  const hints=src!==null?'Выберите вход элемента или выход схемы.':sel!==null?'Нажмите свободное место для переноса или выберите замену.':q?.issue===3?'Выберите НЕ и нажмите «Удалить».':q?.k===9?([0,2].includes(q.issue)?'Выберите элемент, затем замену.':'Соедините свободные контакты.'):'Соедините выход справа со входом слева. Для снятия провода нажмите занятый вход.';
  const library=!mode&&!lesson?row(select('n','Входы',[1,2,3,4,5,6].map(x=>[x,x]),b.n)+select('m','Выходы',[1,2,3].map(x=>[x,x]),b.out.length)+tag('files','Схемы и экспорт')+tag('table',table?'Скрыть таблицу':'Таблица истинности')+tag('step',step<0?'По шагам':step>=depth?'Все сигналы':'Далее')+(step>=0?'Уровень '+step+' из '+depth:'')+(filesOpen?tag('save','Сохранить схему')+(data.saved.length?select('load','Мои схемы',[['','Выбрать'],...data.saved.map((s,i)=>[i,s.name])],''):'')+tag('svg','Экспорт SVG')+(!active&&hasLegacy()?tag('legacy','Прежние схемы'):'')+tag('example','Вернуть пример')+(!active?tag('reset','Сброс гостя'):'') :'')):'';
  const actions=q&&!lesson&&!exam()?row((!fixed()&&q.k!==7&&q.k!==9?tag('table',table?'Скрыть таблицу':'Таблица истинности'):'')+
  (trace?tag('step',step<0?'По шагам':step>=depth?'Все сигналы':'Далее')+(step>=0?'Уровень '+step+' из '+depth:''):'')+
  (fail?tag('why','Разобрать набор')+tag('trace','Показать сигналы'):'')):'';
  const intermediate=table&&!q?'<div class="cx-signals">'+b.g.map((g,i)=>'<span data-node="'+i+'">'+xname(i)+' = '+esc(formula.v[i]??'–')+'</span>').join('')+'</div>':'';
  const side=q?.k===7?truth(q.goal,'goal'):q?.k===3?answer():table&&!exam()?truth(b,'live'):'';
  root.innerHTML=(lesson?'':`<div class="cx-head"><img src="trainers/icons/circuits.webp" alt=""><h1>Конструктор логических схем</h1>${exam()?'':location.protocol==='file:'?'':tag('link','Ссылка')}${tag('full','⛶','aria-label="На весь экран"')}</div>${nav()}`)+
  `<section class="ui-card ui-stack">${warn?'<p class="ui-warning">'+warn+'</p>':''}${q?prompt():''}${library}${tools()}
  <div class="cx-layout ${side?'split':''}"><div>${q?.pair?'<p class="ui-caption">Схема 1</p>':''}${board(b)}${q?.pair?'<p class="ui-caption">Схема 2</p>'+board(q.pair,true):''}</div>${side}</div>
  ${!q&&!lesson?summary+intermediate:''}
  ${fixed()&&q.k!==3?answer():''}
  <div class="ui-row">${q&&!exam()?tag('check','Проверить','',''):''}<output role="status" class="${feedback?pass?'ui-success':'ui-warning':'ui-caption'}">${esc(feedback||(!fixed()?hints:''))}</output></div>
  ${actions}</section>`;
  const next=root.querySelector('.cx-view');next.scrollLeft=left;next.scrollTop=top;
  if(focus)Array.from(root.querySelectorAll('[data-a]')).find(el=>el.dataset.a===focus)?.focus({preventScroll:true});
 }
 function hasLegacy(){try{return !!localStorage.getItem('sborka.circuits.v1')}catch{return false}}
 function modal(title,content,ok,fn){
  const dlg=document.createElement('dialog');dlg.className='ui-dialog';
  dlg.innerHTML=`<form method="dialog" class="ui-stack"><h2>${title}</h2>${content}<div class="ui-row"><button value="ok" class="ui-button">${ok}</button><button value="cancel" formnovalidate class="ui-button secondary">Закрыть</button></div></form>`;
  root.append(dlg);dlg.onclose=()=>{if(dlg.returnValue==='ok')fn(dlg);dlg.remove()};dlg.showModal();
 }
 function finish(){
  const old=current(),prev=q;
  const scores=data.exam.map((idx,i)=>{
   q=all[idx];const d=data.drafts['exam'+i];b=clone(d?.b||q.start);fields=d?.fields||{};
   const error=check();
   report(idx,error);
   return error;
  });
  b=old.b;fields=old.fields;q=prev;fail=null;
  modal('Верно '+scores.filter(s=>!s).length+' из 6',scores.map((s,i)=>'<p>'+(i+1)+') '+esc(s||'Верно')+'</p>').join(''),'Вернуться',()=>{});
 }
 function exportSvg(){
  const {w,h,pos,dest,lines}=layout(b),rect=([x,y],s,inv=false)=>`<rect x="${x-42}" y="${y-38}" width="84" height="76" stroke="#203041" stroke-width="2" fill="white"/><text x="${x}" y="${y+7}">${s}</text>${inv?`<circle cx="${x+42}" cy="${y}" r="6" fill="white" stroke="#203041" stroke-width="2"/>`:''}`;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" text-anchor="middle" font-family="sans-serif" font-size="22">${lines.map(l=>'<polyline stroke="#203041" stroke-width="2" fill="none" points="'+l.path.map(p=>p.join(',')).join(' ')+'"/>').join('')}${inputs(b.n).map(a=>rect(pos(a),a)).join('')}${b.g.map(({t},i)=>rect(pos(i),['&amp;','1','1','=1','&amp;','1'][t],t===2||t>3)).join('')}${b.out.map((_,i)=>rect(dest(i),output(i))).join('')}</svg>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download='Схема.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 }
 function goto(i){mode=0;open(i)}
 function fit(){
  const view=root.querySelector('.cx-view'),s=layout(b);
  if(q?.pair){const p=layout(q.pair);s.w=Math.max(s.w,p.w);s.h=Math.max(s.h,p.h)}
  zoom=Math.min(1,view.clientWidth/s.w,innerHeight*.58/s.h);
 }
 function connect(i,j){
  if(q?.k===9&&(i==='o'||q.start.g[i].p[j]!==null)){feedback='В этой задаче изменяйте только пропущенные связи.';return}
  const p=i==='o'?b.out:b.g[i].p;
  if(src===null&&p[j]===null){feedback='Сначала выберите выход.';return}
  mutate(()=>p[j]=src);
 }
 function move(i,x,y){
  if(locked())return;
  mutate(()=>{
   const other=b.g.find(g=>g.x===x&&g.y===y),g=b.g[i];
   if(other){other.x=g.x;other.y=g.y}
   g.x=x;g.y=y;
  });
 }
 function act(action){
  const [a,i,j]=action.split(':'),k=+i;
  feedback='';
  switch(a){
   case 'mode': if(k===6)startExam();else goto(k?all.findIndex(t=>groups[k].includes(t.k)):'work');break;
   case 'exam':examIndex=k;startExam();break;
   case 'finish':return finish();
   case 'new':return modal('Начать новый вариант?','Ответы текущего варианта будут заменены.','Начать',()=>{delete data.exam;for(let i=0;i<6;i++)delete data.drafts['exam'+i];examIndex=0;startExam();draw()});
   case 'next':{
    const ids=all.flatMap((t,i)=>groups[mode].includes(t.k)?[i]:[]);
    goto(ids[(ids.indexOf(+id)+1)%ids.length]);break}
   case 'generate':{
    const seed=Math.floor(Math.random()*1e8),kind=q.k;
    open('r'+kind+'-'+genLevel+'-'+seed,generate(kind,genLevel,seed));break}
   case 'link':{
    const url=new URL(location.href);
    url.searchParams.set('circuit',q?id:'b'+btoa(JSON.stringify({g:b.g.map(({t,x,y,p})=>({t,x,y,p})),n:b.n,bits:b.bits,out:b.out})));
    return modal('Ссылка на '+(q?'задание':'схему'),`<input class="ui-field" aria-label="Ссылка" readonly value="${esc(url)}" onclick="this.select()">`,'Копировать',dlg=>navigator.clipboard.writeText(dlg.querySelector('input').value).catch(()=>{feedback='Скопируйте ссылку вручную.';draw()}))}
   case 'files':filesOpen=!filesOpen;break;
   case 'save':return modal('Сохранить схему','<input required maxlength="45" class="ui-field" placeholder="Название" aria-label="Название">','Сохранить',dlg=>{
    const name=dlg.querySelector('input').value.trim();
    if(name){data.saved.unshift({name,b:clone(b)});feedback='Сохранено.';draw()}
   });
   case 'legacy':{
    try{const states=JSON.parse(localStorage.getItem('sborka.circuits.v1')).states;
     states.forEach((s,i)=>{const copy=migrate(s);if(valid(copy)&&copy.g.length)data.saved.push({name:i?stories[i-1][0]:'Мастерская',b:copy})});
     feedback='Схемы добавлены в «Мои схемы».'
    }catch{feedback='Нет доступных схем.'}break}
   case 'reset':return modal('Очистить гостевую работу?','Схемы и ответы этого сеанса будут удалены.','Очистить',()=>{data={drafts:{},saved:[],solved:{}};examIndex=0;goto('work');draw()});
   case 'svg':return exportSvg();
   case 'full':if(document.fullscreenElement)document.exitFullscreen();else root.requestFullscreen?.().catch(()=>{feedback='Режим недоступен.';draw()});return;
   case 'key':{
    const input=root.querySelector('[data-f="a"]');
    const l=input.selectionStart,r=input.selectionEnd;
    input.setRangeText(i==='⌫'?'':i,i==='⌫'&&l===r?Math.max(0,l-1):l,r,'end');fields.a=input.value;input.focus();save();return}
   case 'check':return verify();
   case 'why':if(fail){
    const t=fail.map((x,i)=>letters[i]+' = '+x).join(', ');
    feedback=t+'. '+explain(fail);}break;
   case 'trace':trace=true;step=0;break;
   case 'table':table=!table;break;
   case 'step':step=step>=Math.max(0,...inspect(b).depth)?-1:step+1;break;
   case 'layout':arrange(b);break;
   case 'fit':fit();break;
   case 'plus':zoom=Math.min(2,zoom+.2);break;
   case 'minus':zoom=Math.max(.15,zoom-.2);break;
   case 'bit':b.bits[k]^=1;reset();break;
   case 'row':b.bits=sets(b.n)[k];reset();break;
   case 'src':src=src===i||src===k?null:letters.includes(i)?i:k;sel=null;break;
   case 'gate':sel=sel===k?null:k;src=null;break;
   case 'in':connect(i,j);break;
   case 'add':{
    if(locked()){
     if(sel===null||arity(k)!==b.g[sel].p.length){feedback='Выберите элемент с таким же числом входов.';break}
     if(q.issue===2&&sel!==b.g.length-1){feedback='Выберите знак вопроса.';break}
     mutate(()=>{b.g[sel].t=k});break
    }
    if(b.g.length>=48){feedback='Достигнут предел в 48 элементов.';break}
    mutate(()=>{
     let z=0;const cols=Math.max(3,Math.max(0,...b.g.map(g=>g.x)));
     while(b.g.some(g=>g.x===1+z%cols&&g.y===Math.floor(z/cols)))z++;
     b.g.push({t:k,p:Array(arity(k)).fill(null),x:1+z%cols,y:Math.floor(z/cols)});
    });break}
   case 'delete':
    if(q?.issue===3&&sel!==null){
     if(b.g[sel].t!==2){feedback='Выберите инвертор.';break}
     mutate(()=>{
      const x=b.g[sel].p[0],map=v=>{if(v===sel)v=x;return typeof v==='number'&&v>sel?v-1:v};
      b.g.splice(sel,1);b.g.forEach(g=>g.p=g.p.map(map));b.out=b.out.map(map);
     });break
    }
    if(sel!==null)mutate(()=>{
    const map=x=>typeof x!=='number'?x:x===sel?null:x>sel?x-1:x;
    b.g.splice(sel,1);b.g.forEach(g=>g.p=g.p.map(map));b.out=b.out.map(map);
   });break;
   case 'undo':if(undo.length){redo.push(b);b=undo.pop();reset()}break;
   case 'redo':if(redo.length){undo.push(b);b=redo.pop();reset()}break;
   case 'example':mutate(()=>b=compile('AB!&'));break;
   case 'clear':return modal('Начать сначала?','Текущую схему можно будет вернуть кнопкой отмены.','Сначала',()=>{mutate(()=>b=clone(q?.start||blank(b.n,b.out.length)));fields={};draw()});
  }
  draw();
  if(a==='add'&&!locked())root.querySelectorAll('.cx-node.gate')[b.g.length-1]?.scrollIntoView({block:'nearest',inline:'nearest'});
 }

 root.classList.add('cx','grade-10');
 root.onchange=e=>{
  const k=e.target.dataset.s,i=+e.target.value;
  if(!k)return;
  if(k==='task')goto(e.target.value);
  if(k==='difficulty')genLevel=i;
  if(k==='load'&&e.target.value!=='')mutate(()=>b=clone(data.saved[i].b));
  if(k==='n'||k==='m')mutate(()=>{
   if(k==='n'){
    b.n=i;b.bits=inputs(i).map((_,j)=>b.bits[j]||0);
    const keep=x=>typeof x==='string'&&!inputs(i).includes(x)?null:x;
    b.g.forEach(g=>g.p=g.p.map(keep));b.out=b.out.map(keep);
   }else b.out=Array.from({length:i},(_,j)=>b.out[j]??null);
  });
  draw();
 };
 root.oninput=e=>{
  if(e.target.dataset.f){
   fields[e.target.dataset.f]=e.target.value;
   root.querySelector('output').textContent='';save();
  }
 };
 root.onkeydown=e=>{
  if(e.key==='Escape'&&(src!=null||sel!=null)){reset();draw()}
  if(e.target.matches('tr[data-a]')&&['Enter',' '].includes(e.key)){e.preventDefault();act(e.target.dataset.a)}
  if(sel!==null&&!locked()&&e.key.startsWith('Arrow')){
   e.preventDefault();const i=sel,{x,y}=b.g[i];
   move(i,Math.max(1,Math.min(49,x+(e.key==='ArrowRight')-(e.key==='ArrowLeft'))),Math.max(0,Math.min(47,y+(e.key==='ArrowDown')-(e.key==='ArrowUp'))));sel=i;draw()
  }
 };
 const position=(e,grid)=>{
  const box=grid.getBoundingClientRect();
  return [Math.max(1,Math.round(((e.clientX-box.left)/zoom-72)/dx)),Math.max(0,Math.round(((e.clientY-box.top)/zoom-72)/dy))];
 };
 let drag,suppress=false;
 root.onclick=e=>{
  if(suppress){suppress=false;return}
  const a=e.target.closest('[data-a]')?.dataset.a;
  if(a)act(a);
  else if(e.target.closest('.cx-grid')&&sel!==null&&!locked()){move(sel,...position(e,e.target.closest('.cx-grid')));draw()}
 };
 root.onpointerdown=e=>{
  suppress=false;
  const a=e.target.closest('[data-a]')?.dataset.a;
  if(!a||fixed()||!(a.startsWith('src:')||a.startsWith('gate:')&&!locked()))return;
  drag={a,x:e.clientX,y:e.clientY,grid:e.target.closest('.cx-grid')};
  e.target.setPointerCapture(e.pointerId);
 };
 root.onpointermove=e=>{
  if(!drag||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
  drag.moved=true;
  const box=drag.grid.getBoundingClientRect();
  let path=drag.grid.querySelector('.preview');
  if(!path){
   path=document.createElementNS('http://www.w3.org/2000/svg','path');path.classList.add('preview');
   drag.grid.querySelector('svg').append(path);
  }
  path.setAttribute('d',`M${(drag.x-box.left)/zoom} ${(drag.y-box.top)/zoom} H${(e.clientX-box.left)/zoom} V${(e.clientY-box.top)/zoom}`);
  drag.grid.classList.toggle('wiring',drag.a.startsWith('src:'));
 };
 root.onpointercancel=()=>{drag=null;draw()};
 root.onpointerup=e=>{
  const d=drag;drag=null;if(!d?.moved)return;
  suppress=true;
  const a=root.getRootNode().elementFromPoint(e.clientX,e.clientY)?.closest('[data-a]')?.dataset.a;
  if(d.a.startsWith('gate:'))move(+d.a.split(':')[1],...position(e,d.grid));
  else if(a?.startsWith('in:')){
   const x=d.a.split(':')[1];src=letters.includes(x)?x:+x;connect(...a.split(':').slice(1))
  }
  draw();
 };
 function highlight(e,on){
  const node=e.target.closest('[data-node]')?.dataset.node;
  if(node==null)return;
  const ids=new Set([node]);
  if(on)for(let k=0;k<b.g.length;k++)b.g.forEach((g,i)=>{if(g.p.some(p=>ids.has(String(p))))ids.add(String(i))});
  root.querySelectorAll('[data-node]').forEach(el=>el.classList.toggle('lit',on&&ids.has(el.dataset.node)));
 }
 root.onmouseover=e=>highlight(e,true);root.onmouseout=e=>highlight(e,false);
 draw();
 if(lesson)return verify;
}
return {mount};
})();
