const synthesisLesson = (() => {
  const title='Синтез логических выражений', route='/class/10/lessons/logic-synthesis';
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span><svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><rect x="9" y="12" width="42" height="56" rx="6"/><path d="M9 29H51M9 48H40M30 12V68M46 51L55 60L73 37"/></svg></span><strong>${title}</strong>${icon('arrow')}</a>`;

  const labels=['Что задаёт таблица','Одна строка','По единицам','Через отрицание функции','По нулям','Две роли строки','Практика 1.1','Выбор способа','Шесть единиц','Два нуля','Самостоятельная СКНФ','Практика 2.1','Автопилот','Сверка и практика','Домашняя работа'];
  const math=logicLesson.notation;
  const small='1101', big='11110101', pilot='00011111';
  const vars=v=>v.length===4?'AB':'ABC';
  function rows(v){
    const n=vars(v).length;
    if(v.length!==2**n||/[^01]/.test(v))throw Error('Некорректная таблица');
    return [...v].map((_,i)=>i.toString(2).padStart(n,'0'));
  }
  const targets=(v,m)=>rows(v).filter((r,i)=>v[i]===(m==='d'?'1':'0'));
  const op=m=>m==='k'?'·':'+';
  function term(r,m){
    const k=m==='k';
    const body=[...r].map((b,i)=>b==='-'?'':(b===(k?'1':'0')?'~':'')+'ABC'[i]).filter(Boolean).join(k?'+':'·');
    return k?'('+body+')':body;
  }
  const full=(v,m)=>targets(v,m).map(r=>term(r,m)).join(op(m));
  const note=(v,text,m)=>({v,text,m});
  const free=(v,text,m)=>({v,text,m,type:'free'});
  const glue=(v,m,text)=>({v,m,text,type:'glue'});
  function build(v,m,text){
    const set=targets(v,m);
    const step=(type,extra={})=>({v,m,text,type,...extra});
    return [step('pick'),...set.map((r,j)=>step('sign',{r,j})),...(set.length>1?[step('join')]:[]),
      ...(m==='n'?[step('invert')]:[])];
  }
  const units=[
    [note(small,'Раньше по формуле вычисляли X. Теперь восстановим формулу по X. Почему для двух входов достаточно четырёх строк? Как проверить, что наборы не повторяются?'),
     {v:small,omit:'10',text:'Сколько полных таблиц получится, если значение на 10 неизвестно?'},
     note(small,'Для 10 возможны 0 и 1. Полная таблица задаёт одну функцию. Единственна ли её запись? Построим способ для любого заданного столбца.')],
    [...['01','00','10','11','010'].flatMap((r,i)=>[
      {v:r.length===2?small:big,r,m:'d',type:'sign',single:true,text:i?'Запишите в тетради условие только для '+r+'.':'Литерал – переменная или её отрицание. Подберите литералы, которые на 01 оба равны 1. Соедините их операцией И.'},
      ...(!i?[{v:small,type:'probe',text:'Выберите 01, затем 11. Верните 01 и измените только B. Любой другой набор отличается хотя бы в одной позиции.'}]:[])]),
     note(big,'Без C условие ~A·B подходит и для 011. Запишите правило для произведения. Вход 0 даёт отрицание, 1 – саму переменную. По X выбираем только строки.')],
    [...build(small,'d','Соберите X по единицам. Для каждого набора нужны все входы.'),
     note(small,'Подходит любой из трёх отмеченных наборов. Условия 00 и 01 одновременно невыполнимы. Запишите и подчеркните три произведения.|X = ~A·~B + ~A·B + A·B|Элементарная конъюнкция соединяет литералы операцией И. Возможен один литерал. ДНФ – дизъюнкция таких членов. В СДНФ каждый содержит все переменные по одному разу. Повторы убираем.'),
     note(small,'Вынесите общий множитель.|X = ~A·(~B + B) + A·B|= ~A + A·B|Примените закон A + ~A·T = A + T, заменив A на ~A.'),
     note(small,'Запишите короткую форму отдельно.|X = (~A + A)·(~A + B)|= ~A + B = A → B|При A = 0 получаем 1, при A = 1 получаем B. Проверьте все строки.')],
    [...build(small,'n','Найдите единицы ~X. Сохраните правило знаков для произведения.'),
     note(small,'Примените закон де Моргана и двойное отрицание.|~X = A·~B|X = ~(A·~B) = ~A + ~~B = ~A + B|Одно произведение вместо трёх. Какой столбец получился бы без общей инверсии?','n'),
     {v:small,m:'n',extra:true,text:'Без инверсии получаем ~X. Все четыре значения противоположны X.'}],
    [...build(small,'k','Сразу строим X. Чтобы ИЛИ дало 0, каждое слагаемое должно быть равно 0.'),
     note(small,'На 10 получаем 0 + 0. На любом другом наборе появляется единица.|X = (~A + B)|Элементарная дизъюнкция – сумма литералов, возможен один литерал. КНФ – конъюнкция таких сумм. В СКНФ каждая скобка содержит все переменные по одному разу. Здесь достаточно одной скобки.'),
     note('0101','Каждая скобка исключает свой набор. Чтобы исключить оба, соединяем их операцией И.|X = (A + B)·(~A + B)|Почему сумма скобок всегда равна 1?'),
     note('0101','В сумме есть A и ~A. В произведении склеиваем по общей части B.|X = B + A·~A = B|По тем же нулям для ~X пишем произведения, для X – суммы.')],
    ['00','01','10','11','010','101','110'].map((r,i)=>({type:'dual',r,text:(i<2?'Разберите вместе. ':'Запишите в тетради. ')+'Подставьте '+r+' в обе записи.'})),
    [...build('0101','d','Практика 1.1. Постройте СДНФ и вынесите B.'),
     ...build('0101','k','Восстановите СКНФ. Сохраните обе формы в тетради.'),
     {v:'0101',type:'compare',text:'Что определяется однозначно? Изменится ли X при смене A и фиксированном B?'},
     note('0101','Записи разные, функция одна. Столбец A остаётся в таблице, но X от A не зависит.')],
    [...build('1011','d','Практика 1.2. Начните с единиц.'),
     note('1011','Вынесите ~B из первых двух произведений.|X = ~B + A·B = A + ~B'),
     ...build('1011','n','Найдите ту же функцию через ~X.'),
     ...build('1011','k','Постройте СКНФ. Запишите результат одной импликацией.'),
     note('1011','~X = ~A·B|X = (A + ~B) = B → A|На 01 обратная импликация A → B истинна. Для свободной задачи начните с меньшего числа строк. При равенстве ищите удобные пары. Короткое начало не гарантирует кратчайший итог. Заданная форма определяет выбор строк.'),
     ...build('0100','d','Практика 1.3. Постройте выражение по единице. Устно назовите три нулевых набора.')],
    [...build(big,'d','Проверьте порядок ABC. Первый член составьте вместе, остальные – в тетради. Сверьте знаки в парах.'),
     glue(big,'d','Склейте 000 с 001, 010 с 011 и 101 с 111. Какая буква меняется в последней паре?'),
     note(big,'В последней паре меняется B. Подчеркните общий множитель ~A.|X = ~A·~B + ~A·B + A·C|= ~A + A·C = ~A + C|Зависит ли X от B? Сравните 000 и 010, 001 и 011, 100 и 110, 101 и 111. Одной пары недостаточно.')],
    [...build(big,'n','Составьте произведения для ~X. Вынесите общую часть перед инверсией.'),
     note(big,'~X = A·~C·(~B + B) = A·~C|X = ~(A·~C) = ~A + C = A → C|Вместо шести произведений построили два. Проверьте оба нуля при A = 1 и C = 0.','n')],
    [...build(big,'k','Постройте СКНФ функции по таблице. Упростите её. Укажите переменную, от которой результат не зависит.'),
     free(big,'Введите короткую запись. Подставьте 100 в первую скобку.'),
     note(big,'На 100 первая скобка даёт 0 + 0 + 0. Обозначим T = ~A + C.|(T + B)·(T + ~B) = T + B·~B = T|X = ~A + C|B несущественна. Все три способа дают один X. Во втором сравниваем результаты только после возврата от ~X к X.')],
    [{v:'01110010',type:'order',text:'Практика 2.1. Запишите обе совершенные формы. С какой начнёте?'},
     ...['first','second'].flatMap(m=>[{type:'pick',m,v:'01110010',onlyRows:true,text:'Сначала выпишите нужные наборы.'},free('01110010','Сохраните полную форму в тетради.',m),glue('01110010',m,'Выберите две непересекающиеся пары для склеивания. При необходимости снимите выбор.')]),
     free('01110010','Проверьте любую из коротких записей по всем строкам.'),
     note('01110010','Пары единиц 001 и 011, 010 и 110. Пары нулей 000 и 100, 101 и 111.|X = ~A·C + B·~C|X = (B + C)·(~A + ~C)|При C = 0 обе формы дают B, при C = 1 обе дают ~A. Почему при раскрытии скобок можно убрать ~A·B?'),
     note('01110010','Если ~A·B = 1, при C = 0 уже срабатывает B·~C, а при C = 1 срабатывает ~A·C.')],
    [{v:pilot,type:'fill',text:'Автопилот работает тогда и только тогда, когда исправен главный компьютер либо исправны оба вспомогательных. A, B, C означают исправность главного, первого вспомогательного и второго вспомогательного компьютеров. Выход X равен 1, если автопилот работает. Заполните X нажатием на строки.'},
     free(pilot,'Запишите условие работы автопилота непосредственно по тексту.'),
     ...build(pilot,'k','Восстановите СКНФ по нулевым строкам.'),
     note(pilot,'Склейте первые две скобки.|X = (A + B)·(A + ~B + C)|= A + B·(~B + C) = A + B·C|Неисправность описывает другая функция.|~X = ~A·(~B + ~C)'),
     {v:pilot,type:'circuit',text:'Выберите 011 и 101. В обоих случаях автопилот работает. Объясните почему.'}],
    [note(small,'Приведите две записи этой функции. Сколько несовпадающих строк достаточно для опровержения равносильности? Как записать B в произведении и в сумме для 101?'),
     note(small,'Достаточно одной строки.|A → B = ~A + B|Для 101 в произведении берём ~B, в сумме B.'),
     free('10001011','Практика 2.2. Восстановите функцию любым способом.'),
     {v:'10001011',type:'order',text:'Запишите обе полные формы. Какую предъявите первой?'},
     ...['first','second'].map(m=>free('10001011','Запишите полную форму.',m)),
     note('10001011','Склейте 000 с 100 и 110 с 111. Для нулей объедините 001 с 101 и 010 с 011.|X = ~B·~C + A·B|X = (B + ~C)·(A + ~B)|При B = 0 получаем ~C, при B = 1 получаем A.'),
     {type:'constants',text:'Какие функции заданы? Для какой формы в каждой таблице нет строк?'},
     {type:'constants',text:'Для 0 нет единичных строк для построения СДНФ. Для 1 нет нулевых строк для СКНФ. Запишите константы 0 и 1.'}],
    [{type:'home'}]
  ];


  function parse(s,v){
    let i=0;
    function atom(){
      const c=s[i++];
      if(c==='~')return {c,a:atom()};
      if(c==='('){
        const x=sum();
        if(s[i++]!==')')throw Error();
        return {...x,group:true};
      }
      if(!c||!(vars(v)+'01').includes(c))throw Error();
      return {c};
    }
    function chain(c,read){
      let a=read();
      while(s[i]===c){i++;a={c,a,b:read()};}
      return a;
    }
    const sum=()=>chain('+',()=>chain('·',atom));
    const tree=sum();
    if(i!==s.length)throw Error();
    return tree;
  }
  function value({c,a,b},r){
    if(c==='~')return 1-value(a,r);
    if(c==='·')return value(a,r)&value(b,r);
    if(c==='+')return value(a,r)|value(b,r);
    return Number('01'.includes(c)?c:r['ABC'.indexOf(c)]);
  }
  const flatten=(x,c)=>x.c===c?[...flatten(x.a,c),...flatten(x.b,c)]:[x];
  function verify(s,v,m,d={}){
    if(!s)return 'Введите выражение.';
    let tree;
    try{tree=parse(s,v);}catch{return 'Проверьте переменные, операции и скобки.';}
    const inputs=rows(v),actual=inputs.map(r=>value(tree,r)).join('');
    d.actual=actual;
    if(actual!==v){
      let i=inputs.findIndex((r,j)=>actual[j]!==v[j]);
      if(m==='n'&&v===big&&actual==='00001010')i=4;
      d.bad=inputs[i];
      if(v===small&&actual==='0010')return 'Получен столбец 0010. Сравните его со столбцом отрицания.';
      return 'На наборе '+inputs[i]+' получилось '+actual[i]+' вместо '+v[i]+'. '+(m==='k'?'Какую строку должна исключить скобка?':m==='n'?'Сравните заголовки X и ~X.':'Проверьте условие этой строки.');
    }
    if(!['d','k'].includes(m))return '';
    const seen=new Set(),k=m==='k';
    for(const member of flatten(tree,op(m))){
      const literals=flatten(member,k?'+':'·');
      const bits={};
      for(const x of literals){
        const neg=x.c==='~',name=neg?x.a.c:x.c;
        if(!vars(v).includes(name)||name in bits)return 'Функция верна. Каждый вход нужен ровно один раз в каждом члене.';
        bits[name]=Number(neg===k);
      }
      if(literals.length!==vars(v).length)return 'Функция верна. В совершенной форме '+(k?'каждая скобка должна':'каждое произведение должно')+' содержать '+(vars(v)==='AB'?'A и B':'A, B и C')+'.';
      if(k&&!member.group)return 'Заключите каждую сумму в скобки.';
      const r=[...vars(v)].map(c=>bits[c]).join('');
      if(seen.has(r))return 'Одна строка использована дважды. Удалите повтор.';
      seen.add(r);
    }
    return targets(v,m).every(r=>seen.has(r))?'':'Проверьте полноту записи.';
  }
  // The same colours follow each input from the row to its literal.
  function rowLesson(mode,r){
    const zero=mode==='k',inner=zero?' + ':' · ',outer=zero?' · ':' + ';
    const paint=(i,text)=>'<span class="lit'+i+'">'+math(text)+'</span>';
    const part=x=>[...x].map((bit,i)=>paint(i,(Number(bit)===Number(zero)?'~':'')+'AB'[i])).join(inner);
    const group=x=>zero?'('+part(x)+')':part(x);
    const bits=x=>[...x].map((bit,i)=>paint(i,'AB'[i]+' = '+bit)).join('　');
    const other=[...r].map(b=>1-Number(b)).join('');
    const val=zero?0:1;
    return '<h1>'+(zero?'Как исключить строку?':'Как выделить строку?')+'</h1>'+
      '<div class="twins"><div><p>Нужен '+val+' только на выбранной строке.</p>'+
      '<div class="line">'+['00','01','10','11'].map(x=>'<button data-sample="'+x+'" aria-pressed="'+(x===r)+'">'+x+'</button>').join('')+'</div>'+
      '<div class="eq">'+bits(r)+'<br>'+part(r)+' = '+val+inner+val+' = '+val+'</div>'+
      '<p>'+(zero?'Чтобы сумма равнялась 0, каждое слагаемое должно быть нулём. Отрицаем входы со значением 1.':'Чтобы произведение равнялось 1, каждый множитель должен быть единицей. Отрицаем входы со значением 0.')+'</p></div>'+
      '<div><p>А если нужны две строки, '+r+' и '+other+'?</p><div class="eq">'+r+' → '+group(r)+'<br>'+other+' → '+group(other)+'</div>'+
      '<p>'+(zero?'Достаточно, чтобы хотя бы одна скобка стала нулём. Соединяем скобки операцией И.':'Достаточно совпадения с одной из строк. Соединяем произведения операцией ИЛИ.')+'</p>'+
      '<div class="eq">X = '+group(r)+outer+group(other)+'</div></div></div>';
  }
  function normalForm(mode){
    const k=mode==='k';
    return '<h1>'+(k?'Конъюнктивная нормальная форма':'Дизъюнктивная нормальная форма')+'</h1>'+
      '<p><b>Литерал</b> – переменная или её отрицание. Одиночный литерал тоже может быть '+(k?'суммой':'произведением')+'.</p>'+
      '<div class="twins">'+(k?
      '<div><b>КНФ</b> – конъюнкция дизъюнкций. Скобки с ИЛИ соединены через И.<div class="eq">'+math('(A + B) · B')+'</div>Во втором множителе только B. Это допустимо для КНФ.</div>'+
      '<div><b>СКНФ</b> – совершенная КНФ.<div class="eq">'+math('(A + B) · (~A + B)')+'</div>В каждой сумме все заданные переменные встречаются по одному разу.</div>':
      '<div><b>ДНФ</b> – дизъюнкция конъюнкций. Произведения соединены через ИЛИ.<div class="eq">'+math('A·B + B')+'</div>Второе слагаемое состоит из одного B. Это допустимо для ДНФ.</div>'+
      '<div><b>СДНФ</b> – совершенная ДНФ.<div class="eq">'+math('A·B + ~A·B')+'</div>В каждом произведении все заданные переменные встречаются по одному разу.</div>')+
      '</div><details><summary>Почему обе записи дают B?</summary>'+
      '<p>Добавим недостающую переменную A с помощью '+(k?'нуля':'единицы')+'.</p>'+
      '<div class="eq">'+math(k?'B = B + A·~A = (B + A)·(B + ~A)':'B = B·(A + ~A) = A·B + ~A·B')+'</div>'+
      '<p>Подставим вместо отдельного B и уберём повтор '+math(k?'(A + B)':'A·B')+'.</p></details>'+
      '<aside class="logicNote"><b>В тетрадь</b>　'+(k?'СКНФ строим по нулям X. В строке 0 → сама переменная, 1 → её отрицание. Внутри скобки ИЛИ, между скобками И.':'СДНФ строим по единицам X. В строке 1 → сама переменная, 0 → её отрицание. Внутри произведения И, между произведениями ИЛИ.')+' Берём каждую подходящую строку один раз.</aside>';
  }
  units[1].unshift({type:'sample',m:'d'});
  units[2].unshift({type:'definition',m:'d'});
  units[3].unshift(note(small,'Когда нулей меньше, проще сначала найти отрицание функции. Единицы столбца ~X стоят на месте нулей X.|~X = A·~B|Здесь единственный нуль на 10. Для возврата к X отрицаем всё произведение, затем применяем закон де Моргана.','n'));
  units[4].unshift({type:'sample',m:'k'},{type:'definition',m:'k'});
  const stylesExtra=`
  #logic10 .syn .lit0{color:#93caff}
  #logic10 .syn .lit1{color:#ffcb98}
  #logic10 .syn .lit0,#logic10 .syn .lit1{white-space:nowrap}
  #logic10 .syn .line [data-sample]{justify-content:center}
  #logic10 .syn .book{margin:8px 0}
  @media(min-width:850px){#logic10 .syn .homeTables :is(td,th){height:30px;padding:2px}}
  `;
  const styles=`
  #logic10 .syn{font-size:clamp(17px,1.52vw,22px);line-height:1.5}
  .syn .board{display:grid;grid-template-columns:minmax(245px,35%) minmax(0,1fr);gap:clamp(16px,4vw,62px);align-items:start}
  .syn .twins{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
  #logic10 .syn table{width:100%;border-collapse:collapse;font:600 1.07em/1.3 system-ui;text-align:center;background:#20242b;border-radius:14px}
  #logic10 .syn :is(td,th){padding:6px 2px;text-align:center;border:0;border-bottom:1px solid #393e47;height:44px;color:inherit}
  #logic10 .syn th{color:#ffd09f}
  #logic10 .syn .out{border-left:2px solid #858991;color:#ffca91}
  .syn .stripe{background:repeating-linear-gradient(130deg,#ffffff09 0 4px,transparent 4px 9px)}
  .syn [data-row]{cursor:pointer}
  .syn [data-row]:hover{background:#333a46}
  .syn .active{background:#364459;outline:2px solid #93caff;outline-offset:-2px}
  .syn .bad{outline:2px dashed #ff9a94;outline-offset:-2px}
  .syn .line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
  #logic10 .syn button{background:#272c35;border:1px solid #535a65;min-width:44px}
  #logic10 .syn button[aria-pressed=true]{color:#ffcf99;background:#493429;border-color:#ffb46f}
  #logic10 .syn :focus-visible{outline:3px solid #93caff;outline-offset:-3px}
  .syn .eq{font:1.26em/1.85 Georgia,serif;color:#ffcd94;margin:8px 0;overflow-wrap:anywhere}
  .syn .chunk{display:inline-block;white-space:nowrap;margin-right:.22em}
  #logic10 .syn .eq .logicx-bar{white-space:normal}
  .syn .entry{border:1px solid #717a88;border-radius:10px;padding:8px;min-height:60px}
  .syn [role=status]{color:#ffa69e;margin-top:12px}
  .syn [role=status].ok{color:#9ee6bf}
  .syn summary,.syn a{color:#9fceff;cursor:pointer}
  .syn svg{width:100%;max-width:530px}
  .syn u{text-decoration:underline 3px #ffae83;text-underline-offset:4px}
  @media(max-width:720px){
    .syn .board,.syn .twins{grid-template-columns:minmax(0,1fr);gap:16px}
    #logic10 .syn :is(td,th){height:39px;padding:4px 1px}
    #logic10:has(.syn) .foot button{padding:9px 10px;font-size:16px}
    #logic10:has(.syn) .bar b{font-size:15px;line-height:1.15}
  }
  @media(prefers-reduced-motion:reduce){#logic10:has(.syn) *{transition:none!important;animation:none!important}}
  `;
  const page=()=>logicLesson.shell(title,labels,i=>i<3?0:i<6?2: i<11?3:4,'<style>'+styles+stylesExtra+'</style><div class="syn"></div>');
  const eq=s=>'<div class="eq">'+math(s)+'</div>';
  const pieces=(list,join)=>list.map((x,i)=>(i&&i%2===0?'<br>':'')+'<span class="chunk">'+(i?join+' ':'')+math(x)+'</span>').join('');
  const button=(key,label,on=false)=>'<button data-key="'+key+'" '+(key.startsWith('type')?'':'aria-pressed="'+on+'"')+'>'+math(label)+'</button>';
  function table(v,t={},d={}){
    const interactive=['pick','probe','fill','circuit'].includes(t.type);
    const inverse=t.m==='n',trial=!inverse&&d.actual;
    const cell=(x,c='')=>'<td class="'+c+'">'+x+'</td>';
    return '<table><thead><tr>'+[...vars(v),'X',...(inverse?['~X']:trial?['Проба']:[])].map(h=>'<th class="'+(h==='X'?'out':h==='~X'?'stripe':'')+'">'+math(h)+'</th>').join('')+'</tr></thead><tbody>'+
      rows(v).map((r,i)=>{
        if(t.omit===r)return "";
        const on=d.list?.includes(r)||t.r===r||d.row===r;
        const attrs=interactive?' data-row="'+r+'" tabindex="0" role="button" aria-pressed="'+!!on+'"':'';
        const x=t.type==='fill'?d.bits[r]??'□':v[i];
        return '<tr'+attrs+' class="'+(on?'active ':'')+(d.bad===r?'bad':'')+'">'+[...r].map((c,j)=>cell((!j&&on?'✓ ':'')+c)).join('')+
          cell(x,'out')+(inverse?cell(1-v[i],'stripe'):trial?cell(d.actual[i]):'')+'</tr>';
      }).join('')+'</tbody></table>';
  }
  function circuit(r){
    const [a,b,c]=[...r].map(Number),bc=b&c,x=a|bc;
    const wire=(path,on)=>'<path d="'+path+'" stroke="'+(on?'#ffbb77':'#929daf')+'" stroke-width="3" fill="none"/>';
    return '<svg viewBox="0 0 370 180" role="img" aria-label="B и C соединены через И, результат и A через ИЛИ. X равен '+x+'">'+
      wire('M52 32H220',a)+wire('M52 102H95',b)+wire('M52 144H95',c)+wire('M158 123H189V70H220',bc)+wire('M286 51H311',x)+
      '<g fill="#313c4b" stroke="#a3caff"><rect x="95" y="85" width="63" height="76" rx="10"/><rect x="220" y="13" width="66" height="76" rx="10"/></g><g fill="white" font-size="20">'+
      [[0,39,'A '+a],[0,109,'B '+b],[0,151,'C '+c],[117,130,'&amp;'],[164,114,bc],[246,58,'1'],[316,58,'X '+x]].map(([x,y,s])=>'<text x="'+x+'" y="'+y+'">'+s+'</text>').join('')+'</g></svg><a href="#/train/circuits">Конструктор логических схем →</a>';
  }


  function mount(main){
    const root=main.querySelector('#logic10'),get=s=>root.querySelector(s);
    const area=get('.syn'),menu=get('dialog'),next=get('.primary'),back=get('#back');
    const storage='sborka.logic.synthesis.v1';
    const fresh=()=>({i:0,steps:{},drafts:{}});
    let state=fresh(),t,d;
    try{state=JSON.parse(logicLesson.drafts.getItem(storage))||state;}catch{}
    const save=()=>{try{logicLesson.drafts.setItem(storage,JSON.stringify(state));}catch{}};
    const name=m=>m==='d'?'СДНФ':m==='k'?'СКНФ':'';
    const line=html=>'<div class="line">'+html+'</div>';
    const demo=()=>[1,2,3,4,8,9].includes(state.i)&&
      ['pick','sign','join','invert'].includes(t.type)&&
      (state.i!==1||t.r==='01')&&(state.i!==8||t.type==='pick'||t.j===0);
    const checked=()=>['pick','sign','join','invert','dual','free','order','glue','fill'].includes(t.type);
    const symbols=()=>vars(t.v)+'01~·+()';
    const inverseBody=()=>t.v===big?'A·~C':full(t.v,'n');
    const wrap=s=>'~('.repeat(d.count)+s+')'.repeat(d.count);
    function formatted(s){
      let depth=0,part='',html='';
      for(const c of s){
        if(c==='(')depth++;
        if(c===')')depth=Math.max(0,depth-1);
        if(!depth&&(c==='+'||c==='·')&&part.endsWith(')')){
          html+=math(part)+'<wbr>';part='';
        }else if(!depth&&c==='+'){
          html+=math(part)+'<wbr>';part='';
        }
        part+=c;
      }
      return html+math(part);
    }
    function input(){
      const safe=[...d.s].filter(c=>symbols().includes(c)).join('').slice(0,160);
      // Complete unfinished inversions for display only.
      const display=safe.replace(/~+(?![~ABC01(])/g,'$&□');
      return '<div tabindex="0" role="textbox" aria-label="Формула. Восклицательный знак для инверсии" class="entry eq">X = '+formatted(display||'□')+'</div>'+
        line([...symbols()+'⌫'].map(c=>button('type'+c,c==='~'?'~□':c)).join(''));
    }
    function signs(m){
      const k=m==='k',ls=[...'ABC'.slice(0,t.r.length)];
      const controls=ls.map((x,i)=>'<div>'+[x,'~'+x].map((l,j)=>button(m+i+j,l,d.bits[m+i]===j)).join('')+'</div>');
      const formula=ls.map((x,i)=>d.bits[m+i]==null?'□':(d.bits[m+i]?'~':'')+x).join(k?' + ':' · ');
      return line(controls.join(''))+eq(k?'('+formula+')':formula);
    }
    function chosen(m){
      return [...t.r].map((_,i)=>d.bits[m+i]==null?'?':Number(d.bits[m+i]===Number(m==='k'))).join('');
    }
    function pairing(){
      const [a,b]=d.list;
      const diff=b?[...a].map((c,i)=>c!==b[i]?i:-1).filter(i=>i>=0):[];
      const reduced=diff.length===1?term([...a].map((c,i)=>i===diff[0]?'-':c).join(''),t.m):'';
      return {diff,reduced};
    }
    function work(){
      const {v,m,type,r}=t;
      if(type==='sample')return rowLesson(m,d.sample||'01');
      if(type==='definition')return normalForm(m);
      if(type==='home')return '<h1>Домашняя работа</h1><div class="twins homeTables"><div><b>Практика 1.4</b>'+table('0010')+
        'Восстановите функцию по единичным строкам и через отрицание функции. Сравните число членов до упрощения. Запишите короткую формулу.</div><div><b>Практика 2.3</b>'+table('11100010')+
        'Постройте СДНФ и СКНФ. Сохраните обе полные записи. Упростите хотя бы одну из них. Проверьте полученное выражение на всех строках.</div></div><p>По желанию. Для второй таблицы упростите и другую форму. Установите равносильность двух коротких записей, разобрав отдельно B = 0 и B = 1.</p>';
      if(type==='constants')return '<div class="twins">'+table('0000')+table('1111')+'</div>'+t.text;
      if(type==='dual')return eq('Набор '+r)+t.text+'<div class="twins"><div>Истинно только на этом наборе'+signs('d')+'</div><div>Ложно только на этом наборе'+signs('k')+'</div></div>'+
        (d.done?eq('~('+term(r,'d')+') = '+term(r,'k'))+'По закону де Моргана меняются операция и знаки литералов.'+
          (r==='110'?'<table><thead><tr><th>Вход</th><th>Истинно</th><th>Ложно</th></tr></thead><tbody>'+units[5].map(x=>'<tr><td>'+x.r+'</td><td>'+math(term(x.r,'d'))+'</td><td>'+math(term(x.r,'k'))+'</td></tr>').join('')+'</tbody></table>':''):'');
      let body=t.text.split('|').map(s=>/^[~=AX(]/.test(s)&&s.includes('=')?eq(s):'<p>'+math(s)+'</p>').join('');
      if(type==='pick'&&m!=='n')body+='<details class="book"><summary>Правило для '+name(m)+'</summary>'+(m==='k'?'Нули X → суммы. Отрицаем единицы, скобки соединяем знаком ·.':'Единицы X → произведения. Отрицаем нули, члены соединяем знаком +.')+'</details>';
      if(type==='pick'){
        body+='<b>'+math('Отметьте строки, где '+(m==='n'?'~X = 1':m==='k'?'X = 0':'X = 1')+'.')+'</b>';
        if(m!=='n'&&!t.onlyRows)body+='<details '+(d.manual?'open':'')+'><summary>Ввести '+name(m)+' целиком</summary>'+input()+'</details>';
      }
      if(type==='free'&&name(m))body+='<details><summary>Как построить '+name(m)+'?</summary>'+normalForm(m).replace(/h1>/g,'h3>')+'</details>';
      if(type==='free')body+='<b>'+name(m)+'</b>'+input();
      if(t.onlyRows)body+='<b>'+name(m)+'</b><br>';
      if(type==='order')body+=line(['d','k'].map(x=>button('order'+x,name(x),d.order===x)).join(''));
      if(type==='probe'){
        const [a,b]=d.row;
        d.actual='0100';
        body+=eq('~A·B = '+(1-a)+'·'+b+' = '+((1-a)*b));
      }
      if(type==='sign'){
        if(!t.single)body=math(m==='k'?'Составьте сумму, ложную только на этом наборе.':'Составьте произведение, истинное только на этом наборе.')+'<br>';
        const bits=chosen(m);
        if(!bits.includes('?'))d.actual=rows(v).map(x=>Number((x===bits)!==(m==='k'))).join('');
        body+='<b>Набор '+r+'</b>'+signs(m);
        if(t.j)body+='<div class="eq">'+pieces(targets(v,m).slice(0,t.j).map(x=>term(x,m)),' □ ')+' …</div>';
        if(t.single&&d.done&&r==='01')body+=eq('1·1 = 1');
        if(!t.single&&targets(v,m).length===1&&d.done)body+=eq((m==='n'?'~X':'X')+' = '+term(r,m));
      }
      if(type==='join'){
        body='Чем соединить члены?'+line(button('and','И',d.join==='·')+button('or','ИЛИ',d.join==='+'))+
          '<div class="eq">'+math(m==='n'?'~X':'X')+' = '+pieces(targets(v,m).map(x=>term(x,m)),d.join||'□')+'</div>';
        if(d.done&&state.i===2)body+='Достаточно выполнения любого из условий.';
      }
      if(type==='invert'){
        body=eq('~X = '+full(v,m))+(v===big?eq('= A·~C·(~B + B) = A·~C'):'')+
          'Верните X. На какую часть записи действует инверсия?'+eq('X = '+wrap(inverseBody()))+
          line(button('invert','Инвертировать целиком')+button('undo','⌫'));
      }
      if(type==='glue'){
        const {diff,reduced}=pairing();
        body+=line(targets(v,m).map(x=>{
          const active=d.list.includes(x);
          const label=term(x,m).replace(/~?[ABC]/g,l=>active&&diff.includes('ABC'.indexOf(l.at(-1)))?'<u>'+l+'</u>':l);
          return d.pairs.flat().includes(x)?'':button('pair'+x,x+'　'+label,active);
        }).join(''));
        if(reduced)body+=eq('→ '+reduced);
        if(d.pairs.length)body+=eq(d.pairs.map(([x,y])=>term([...x].map((c,i)=>c===y[i]?c:'-').join(''),m)).join(' '+op(m)+' '));
        body+=d.pairs.map((pair,j)=>line(button('remove'+j,pair.join(' и ')+'　×'))).join('');
      }
      if(type==='compare')body+='<div class="twins">'+eq('~A·B + A·B')+eq('(A + B)·(~A + B)')+eq('B·(~A + A) = B')+eq('B + A·~A = B')+'</div>';
      if(t.extra)body+='<details><summary>Если единственный нуль приходится на 010</summary>'+table('11011111',{m:'n'})+eq('~X = ~A·B·~C')+eq('X = A + ~B + C')+'</details>';
      if(type==='circuit')body+=circuit(d.row);
      return '<div class="board">'+table(v,t,d)+'<div>'+body+'</div></div>';
    }
    function check(){
      const {v,m,type,r}=t;
      if(type==='order')return d.order?'':'Выберите форму.';
      if(type==='fill'){
        d.bad=rows(v).find((x,i)=>d.bits[x]!==v[i]);
        if(d.bad)return 'Проверьте выход на '+d.bad+'. Исправен ли главный компьютер? Работают ли оба вспомогательных?';
      }
      if(type==='free'||type==='pick'&&d.manual){
        const error=verify(d.s,v,m,d);
        if(!error&&state.i===10&&d.s.replace(/[^ABC]/g,'').length>2)return 'Функция верна. Склейте скобки и сократите запись.';
        return error;
      }
      if(type==='pick'){
        const set=targets(v,m);
        d.bad=d.list.find(x=>!set.includes(x))||set.find(x=>!d.list.includes(x));
        if(!d.list.length)return 'Выберите строки в таблице.';
        if(d.bad){
          if(!d.list.includes(d.bad)&&!d.misses){
            d.misses=1;d.bad='';
            return m==='d'?'Отмечены не все единицы X.':'Отмечены не все нули X.';
          }
          return (d.list.includes(d.bad)?'Лишняя строка ':'Пропущена строка ')+d.bad+'.';
        }
      }
      if(type==='sign'||type==='dual'){
        for(const mode of type==='dual'?['d','k']:[m]){
          const x=chosen(mode),i=[...x].findIndex((c,j)=>c!==r[j]);
          if(x.includes('?'))return 'Выберите знак для каждого входа.';
          if(i>=0)return 'Получилась строка '+x+'. Требуется '+r+'. При '+'ABC'[i]+' = '+r[i]+(mode==='k'?' слагаемое равно 1. Каждое слагаемое должно быть равно 0.':' множитель равен 0. Произведение должно дать 1.');
        }
      }
      if(type==='join'){
        if(!d.join)return 'Выберите И или ИЛИ.';
        const s=targets(v,m).map(x=>term(x,m)).join(d.join);
        if(d.join!==op(m)){
          d.bad=targets(v,m)[0];
          if(m!=='n')verify(s,v,m,d);
          return 'Проверьте набор '+d.bad+'. Должны ли одновременно выполняться все условия?';
        }
        if(m!=='n')return verify(s,v,m,d);
      }
      if(type==='invert')return verify(wrap(inverseBody()),v,m,d)||(d.count===1?'':'Примените общую инверсию ровно один раз.');
      if(type==='glue'){
        if(d.list.length!==2)return 'Выберите два члена.';
        if(!pairing().reduced)return 'Различаются позиции '+pairing().diff.map(i=>'ABC'[i]).join(', ')+'. Меняться должен один знак.'+
          (d.pairs.length?' Снимите одну из предыдущих пар и перегруппируйте члены.':'');
        d.pairs.push(d.list);d.list=[];
        if(d.pairs.length*2<targets(v,m).length)return null;
      }
      return '';
    }


    function draw(){
      area.innerHTML=work()+'<div role="status" class="'+(d.done||d.error?.startsWith('✓')?'ok':'')+'">'+math(d.error||((d.done&&checked())?(d.shown?'Разобрано вместе':'✓ Верно'):''))+'</div>';
      if(state.i===7&&state.steps[7]===0){
        area.insertAdjacentHTML('beforeend','<details><summary>Как выбрать способ?</summary><p>Если форма не задана, сравните число нулей и единиц. По меньшему числу строк обычно короче начать.</p><button data-short>Начать с нулей</button></details>');
        get('[data-short]').onclick=()=>open(7,units[7].findIndex(x=>x.type==='pick'&&x.m==='k'));
      }
      if(state.i===5&&state.steps[5]===1&&d.done){
        area.insertAdjacentHTML('beforeend','<button data-triple>Перейти к трём переменным</button>');
        get('[data-triple]').onclick=()=>open(5,4);
      }
      if(state.i===13&&state.steps[13]===1){
        area.insertAdjacentHTML('beforeend','<button data-more>Практика 2.2</button>');
        get('[data-more]').onclick=()=>open(13,2);
      }
      get('[data-show]').hidden=!demo()||d.done;
      next.textContent=t.type==='home'?'К занятиям →':checked()&&!d.done?'Проверить':'Далее →';
      back.disabled=!state.i&&!state.steps[0];
      root.querySelectorAll('[data-jump]').forEach(b=>{
        const i=+b.dataset.jump;
        b.classList.toggle('visited',i in state.steps);
        const shown=Object.entries(state.drafts).some(([id,item])=>id.startsWith(i+'-')&&item.shown);
        b.dataset.shown=String(shown);
        if(b.closest('dialog'))b.querySelector('.index').textContent=shown?'↗':i+1;
        b.classList.toggle('solved',!shown&&!!state.drafts[i+'-'+(units[i].length-1)]?.done);
        if(i===state.i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      });
      logicLesson.position(get('.rail'),state.steps[state.i]+1,units[state.i].length);save();
    }
    function open(i,k=state.steps[i]??0){
      if(!units[i]?.[k])return;
      menu.close();state.i=i;state.steps[i]=k;
      t={...units[i][k]};
      let id=i+'-'+k;
      if(['first','second'].includes(t.m)){
        const first=state.drafts[i+'-'+units[i].findIndex(x=>x.type==='order')]?.order||'d';
        t.m=t.m==='first'?first:first==='d'?'k':'d';
        id+=t.m;
      }
      d=state.drafts[id]??={bits:{},list:[],pairs:[],count:0,s:'',row:t.type==='probe'?'01':t.type==='circuit'?'011':null};
      draw();root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    function changed(selector){
      d.done=false;d.error='';d.actual='';d.bad='';
      draw();
      if(selector)get(selector)?.focus({preventScroll:true});
    }
    function typeKey(key){
      const c=({'¬':'~','!':'~','∧':'·','*':'·','∨':'+','Backspace':'⌫'})[key]||key.toUpperCase();
      if(c==='⌫')d.s=d.s.slice(0,-1);
      else if(c.length===1&&symbols().includes(c)&&d.s.length<160)d.s+=c;
      else return false;
      d.manual=true;changed('.entry');return true;
    }
    area.onkeydown=e=>{
      if(e.target.matches('[data-row]')&&[' ','Enter'].includes(e.key)){e.preventDefault();e.target.click();}
      if(e.target.matches('.entry')&&!e.ctrlKey&&!e.metaKey){
        if(e.key==='Enter'){e.preventDefault();next.click();}
        else if(typeKey(e.key))e.preventDefault();
      }
    };
    area.onclick=e=>{
      if(e.target.dataset.sample){d.sample=e.target.dataset.sample;draw();get('[data-sample="'+d.sample+'"]').focus({preventScroll:true});return;}
      const el=e.target.closest('[data-key],[data-row],summary');
      if(!el)return;
      if(el.matches('summary')&&!el.parentElement.querySelector('.entry'))return;
      if(el.matches('summary')){
        e.preventDefault();d.manual=!d.manual;changed(d.manual?'.entry':'summary');return;
      }
      const {key,row}=el.dataset;
      const toggle=x=>{d.list=d.list.includes(x)?d.list.filter(y=>y!==x):[...d.list,x];};
      if(row){
        if(t.type==='fill')d.bits[row]=d.bits[row]==='0'?'1':'0';
        else if(t.type==='pick'){toggle(row);d.manual=false;}
        else d.row=row;
      }else if(key.startsWith('type'))return typeKey(key.slice(4));
      else if(key.startsWith('order'))d.order=key.at(-1);
      else if(key.startsWith('pair')){
        const x=key.slice(4);
        if(d.pairs.flat().includes(x))return;
        if(d.list.length===2&&!d.list.includes(x))d.list=[];
        toggle(x);
      }else if(key.startsWith('remove'))d.pairs.splice(+key.slice(6),1);
      else if(key==='invert')d.count=Math.min(6,d.count+1);
      else if(key==='undo')d.count=Math.max(0,d.count-1);
      else if(key==='and'||key==='or')d.join=key==='and'?'·':'+';
      else d.bits[key.slice(0,2)]=+key.at(-1);
      changed(row?'[data-row="'+row+'"]':'[data-key="'+key+'"]');
    };
    function jump(delta){
      const i=state.i,k=state.steps[i];
      let j=k+delta;
      if(delta>0&&t.type==='pick'&&d.manual){
        while(['sign','join'].includes(units[i][j]?.type))j++;
      }
      if(delta<0){
        let start=j;
        while(['sign','join'].includes(units[i][start]?.type))start--;
        if(start>=0&&units[i][start].type==='pick'&&state.drafts[i+'-'+start]?.manual)j=start;
      }
      if(i===13&&k===1&&delta>0){open(14);return;}
      if(j<0){if(i)open(i-1);}
      else if(j<units[i].length)open(i,j);
      else if(i+1<units.length)open(i+1);
      else location.hash='/class/10/lessons/logic';
    }
    back.onclick=()=>jump(-1);
    next.onclick=()=>{
      if(checked()&&!d.done){
        d.error=check();d.done=d.error==='';
        if(!d.shown&&d.error!==null){
          const response=d.manual?d.s:t.type==='order'?d.order:t.type==='join'?d.join:t.type==='invert'?String(d.count):t.type==='glue'?JSON.stringify(d.pairs):d.list.length?d.list.join(', '):Object.keys(d.bits).length?JSON.stringify(d.bits):'';
          if(response)window.sborkaStudy?.record('quiz',title+' – '+labels[state.i]+' / '+(state.steps[state.i]+1),response,d.done);
        }
        if(d.error===null)d.error='✓ Пара склеена. Выберите следующую.';
        draw();get('[role=status]').scrollIntoView({block:'nearest'});return;
      }
      d.done=true;save();jump(1);
    };
    get('[data-options]').innerHTML='<details><summary>ДНФ и КНФ</summary>'+normalForm('d').replace(/h1>/g,'h3>')+normalForm('k').replace(/h1>/g,'h3>')+'</details><button data-show>Показать текущий шаг</button><button data-reset>Начать заново</button>';
    get('[data-show]').onclick=()=>{
      if(!demo()||d.done)return;
      menu.close();
      if(t.type==='pick'){d.list=targets(t.v,t.m);d.manual=false;}
      if(t.type==='sign')[...t.r].forEach((b,j)=>d.bits[t.m+j]=Number(b===(t.m==='k'?'1':'0')));
      if(t.type==='join')d.join=op(t.m);
      if(t.type==='invert')d.count=1;
      changed();d.shown=true;next.click();
    };
    get('[data-reset]').onclick=()=>{state=fresh();open(0);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>state.i,delta=>delta<0?back.click():next.click());
    open(state.i);
  }
  return {title,route,card,page,mount};
})();
