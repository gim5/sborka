import {mountCounting} from './programming-lesson.js';
export {mountCounting} from './programming-lesson.js';
import {cards} from './product-data.js';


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
