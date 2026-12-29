import {mountCounting} from './programming-lesson.js';
import {cards} from './permutations-data.js';

const css=`
#permutations8{container-type:inline-size}
@container(max-width:720px){
 #permutations8 .pair{display:block}
 #permutations8 .demo,#permutations8 .desk{margin-top:16px}
 #permutations8 .bar .tag,#permutations8 .bar button span{display:none}
 #permutations8 .bar b{font-size:16px}
 #permutations8 .question span{flex-basis:100%}
}
#main #permutations8 .lesson-position{height:28px;margin-top:0}
#permutations8 article{clear:both}
#permutations8 .indices{display:inline-grid;vertical-align:middle;font:italic .7em/1 Georgia,serif}
#permutations8 .demo input.ui-field{width:74px;padding:4px}
#permutations8 .demo .question select{border-radius:12px}
#permutations8 .demo .question select:focus-visible{outline:2px solid var(--focus)}
#permutations8 .fraction{display:inline-grid;text-align:center;vertical-align:middle;line-height:1.35}
#permutations8 .fraction span:first-child{border-bottom:1px solid}
#permutations8 .math{font:1.35em Georgia,serif;text-align:center}
#permutations8 .demo select{min-height:44px;color:white;font:inherit;font-size:16px;padding:4px;max-width:100%}
#permutations8 .demo select[aria-invalid=true]{border-color:#ff9a94}
#permutations8 .question{display:flex;align-items:center;text-align:left;gap:8px;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid var(--line);font-size:17px}
#permutations8 .question span{flex:1 1 36%}
#permutations8 .tiles button{width:24%;height:72px;font-size:30px;font-weight:700;background:linear-gradient(#ffcead,#e79f80);color:#32211c;box-shadow:0 4px #99583f}
#permutations8 .tiles button:nth-child(2){background:linear-gradient(#caece6,#91bbb1);box-shadow:0 4px #507970}
#permutations8 .tiles button:last-child{background:linear-gradient(#ccdfff,#99b7dc);box-shadow:0 4px #526b8b}
#permutations8 .tiles button:disabled{background:var(--inset);color:var(--muted);box-shadow:none;border:1px dashed var(--control-line)}
#permutations8 .tiles{margin:12px 0 20px}
#permutations8 .words,#permutations8 .twins{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:12px 0}
#permutations8 .words span,#permutations8 .twins span{padding:5px 9px;border-radius:8px;background:#203930;color:#aff2d5;font:600 1em monospace}
#permutations8 .words .repeat{background:#533429;color:#ffd2af;text-decoration:underline}
#permutations8 .twins{display:grid;grid-template-columns:repeat(3,1fr);text-align:center}
#permutations8 .twins span{padding:8px 0}
#permutations8 .guide{text-align:left}
#permutations8 .guide p{font-size:17px}
#permutations8 .demo output{font-size:16px}
#permutations8 .line:has(.fn) .fn{color:#a6e2fc}
#permutations8 .demo button:focus-visible{outline:3px solid var(--focus)}
@media(max-width:720px){
 #permutations8 .question span{flex-basis:100%}
 #permutations8 .bar b{overflow-wrap:anywhere}
}
`;

const words=(list,highlight=false)=>'<div class="words">'+list.map(w=>
  '<span class="'+(highlight && new Set(w).size<w.length?'repeat':'')+'">'+w+'</span>').join('')+'</div>';
const options=values=>values.map(v=>'<option>'+v+'</option>').join('');
function demo(id,t){
  if(t.rows)return t.rows.map((label,j)=>`<div class="question"><span>${label}</span>
    ${t.options?`<select aria-label="${label} – выбор"><option value="">Выбери</option>${options(t.options)}</select>`:''}
    ${id==='choose'?'':`<input class="ui-field" aria-label="${label}" inputmode="numeric" maxlength="5">`}</div>`).join('');
  switch(id){
    case 'tiles':return '<h2>Карточки на столе</h2><div class="row tiles"><button>А</button><button>Б</button><button>В</button></div><div id="left" aria-live="polite"></div><div class="row tiles"><button></button><button></button><button></button></div><p>С повторами на каждом месте по 3 варианта.</p><div class="big">3 · 3 · 3 = 27 слов</div>';
    case 'factorial':return '<h2>Каждый раз добавляем один множитель</h2><p>3! = 1 · 2 · 3 = 6</p><p>4! = 3! · 4 = 6 · 4 = <b>24</b></p><p>5! = 4! · 5 = 24 · 5 = <b>120</b></p>';
    case 'orders':return '<h2>Выбираем первую букву</h2>'+['КОТ КТО','ОКТ ОТК','ТКО ТОК'].map(pair=>words(pair.split(' '))).join('')+'<div class="big">3! = 6</div>';
    case 'short':return '<h2>По три пары для каждой первой буквы</h2>'+[...'АБВГ'].map(a=>words([...'АБВГ'].filter(b=>a!==b).map(b=>a+b))).join('')+'<div class="big">4! : 2! = 12</div>';
    case 'compare':return '<div class="row"><label>Набор <select>'+options(['АБВ','АБ','КОТ'])+'</select></label><label>Длина <select>'+options([2,3,1])+'</select></label></div><div id="comparison" aria-live="polite"></div>';
    case 'where':return '<div class="row"><button>set до перебора</button><button>set после перебора</button></div><div id="flow" aria-live="polite"></div>';
    case 'guide':return '<div class="guide"><p><code>p[0]</code> и <code>p[-1]</code> – первый и последний элементы. Для числа из строки цифр проверь <code>p[0] != "0"</code>.</p><p><code>p.count("А")</code> считает буквы А. <code>s = "".join(p)</code> собирает строку.</p><p>А и Б не рядом – <code>"АБ" not in s and "БА" not in s</code>.</p><p>Для разных слов из карточек – <code>set(permutations(a, k))</code>. Для нумерации по алфавиту примени sorted к результату.</p></div>';
  }
}

function interactive(box,id,d,save){
  const buttons=[...box.querySelectorAll('button')];
  if(id==='tiles'){
    d.order??='';
    const update=()=>{
      const n=d.order.length;
      buttons.slice(0,3).forEach(b=>b.disabled=d.order.includes(b.textContent));
      buttons.slice(3).forEach((b,j)=>{
        const c=d.order[j];
        b.textContent=c||'–';
        b.disabled=!c;
        b.setAttribute('aria-label',c?'Вернуть '+c:'Свободное место '+(j+1));
      });
      box.querySelector('#left').textContent=n===3?'Получилось '+d.order+'. Нажми на букву, чтобы вернуть её.':'Место '+(n+1)+' из 3. Доступно карточек – '+(3-n);
      save();
    };
    buttons.forEach((b,j)=>b.onclick=()=>{
      d.order=j<3?d.order+b.textContent:d.order.replace(b.textContent,'');
      update();
      buttons.find(x=>!x.disabled)?.focus({preventScroll:true});
    });
    update();
  }
  if(id==='compare'){
    const [set,len]=box.querySelectorAll('select');
    set.value=d.abc||'АБВ';
    len.value=d.length||'2';
    const update=()=>{
      const abc=d.abc=set.value,n=d.length=len.value;
      let list=[''];
      for(let j=0;j<Number(n);j++)list=list.flatMap(w=>[...abc].map(c=>w+c));
      const unique=list.filter(w=>new Set(w).size===w.length);
      box.querySelector('#comparison').innerHTML=`<p><code>product("${abc}", repeat=${n})</code> – ${list.length}</p>${words(list,true)}
        <p><code>permutations("${abc}", ${n})</code> – ${unique.length}</p>${words(unique)}
        <p>${!unique.length?'Карточек меньше, чем мест.':list.length===unique.length?'Для одной позиции наборы совпадают.':'Только у product – '+(list.length-unique.length)+'. В этих словах буква повторяется.'}</p>`;
      save();
    };
    set.onchange=len.onchange=update;
    update();
  }
  if(id==='where'){
    buttons.forEach((b,j)=>b.onclick=()=>{
      buttons.forEach(c=>c.setAttribute('aria-pressed',String(c===b)));
      box.querySelector('#flow').innerHTML=j?
        '<p><code>set(permutations("ААБ"))</code></p>А₁ А₂ Б → 6 порядков → 3 слова'+words(['ААБ','АБА','БАА'])+'Обе А вошли в каждое слово.':
        '<p><code>permutations(set("ААБ"))</code></p>А₁ А₂ Б → А Б → 2 порядка'+words(['АБ','БА'])+'Вторая А потеряна до перебора.';
      d.after=j;save();
    });
    buttons[d.after||0].click();
  }
}

function bindExample(root,t,d,save){
  if(t.id!=='twins')return;
  const b=root.querySelector('#merge');
  const update=()=>{
    b.textContent=d.merged?'Вернуть индексы':'Убрать индексы';
    b.setAttribute('aria-pressed',String(!!d.merged));
    root.querySelector('.twins').innerHTML=(d.merged?['ААБ × 2','АБА × 2','БАА × 2']:['А₁А₂Б','А₁БА₂','БА₁А₂','А₂А₁Б','А₂БА₁','БА₂А₁']).map(v=>'<span>'+v+'</span>').join('');
  };
  b.onclick=()=>{d.merged=!d.merged;update();save();};
  update();
}

export function mount(root){
  return mountCounting(root,{
    cards,css,demo,interactive,bindExample,name:'permutations',title:'Перестановки',
    headings:{0:'Порядок и число вариантов',6:'Перебор в Python',12:'Одинаковые буквы',15:'Отбор слов и чисел',19:'Самостоятельная работа',22:'Домашнее задание',25:'Справка'},
    fit:cards.map(t=>t.id),ends:[21,24,25],transition:'К одинаковым буквам →',
    groups:[['Практика',0,19],['Самостоятельная работа',19,22],['Домашнее задание',22,25]]
  });
}
