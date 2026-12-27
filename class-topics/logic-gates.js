const gatesLesson=(()=>{
  const title='Логические элементы компьютера',route='/class/10/lessons/logic-gates';
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span><svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><path d="M22 15H57V65H22Z M5 27H22 M5 53H22 M67 40H78"/><circle cx="62" cy="40" r="5"/><text x="39" y="46" font-size="24" text-anchor="middle" fill="currentColor" stroke="none">&amp;</text></svg></span><strong>${title}</strong>${icon('arrow')}</a>`;
  const math=logicLesson.notation;
  const ops=[
    ['И','&amp;','A · B',(a,b)=>a&b,'Единица нужна на обоих входах.'],
    ['ИЛИ','1','A + B',(a,b)=>a|b,'Достаточно хотя бы одной единицы.'],
    ['НЕ','1','~A',a=>1-a,'Один вход. Кружок на выходе меняет 0 на 1 и 1 на 0.',true],
    ['И–НЕ','&amp;','~(A · B)',(a,b)=>1-(a&b),'Только две единицы дают ноль.',true],
    ['ИЛИ–НЕ','1','~(A + B)',(a,b)=>1-(a|b),'Единица получается только при двух нулях.',true],
    ['Исключающее ИЛИ','=1','A ⊕ B',(a,b)=>a^b,'Из двух входов ровно один равен 1.']
  ];
  const majority=(a,b,c)=>(a&b)|(b&c)|(a&c);
  const judges=(a,b,c)=>c&(a|b);
  const half=(a,b)=>[a^b,a&b];
  function full(a,b,c){
    const [u,v]=half(a,b),[s,w]=half(u,c);
    return [s,v|w];
  }
  const lab=(name,text,level,target)=>({name,text,level,target});
  const quiz=(name,text,choices,answer,hint,why)=>({name,text,choices,answer,hint,why});
  const cards=[
    {name:'От формулы к сигналу',kind:'gate',text:'Логический элемент преобразует входные сигналы в выходной. Входы слева, выход справа. В прямоугольнике &amp; означает И, 1 – ИЛИ, =1 – ровно одну единицу. Кружок на выходе меняет бит на противоположный.'},
    {name:'Соединение проводников',kind:'junction',text:'В узле с точкой один сигнал идёт по двум ветвям. На пересечении без точки проводники независимы.'},
    {name:'Один тип элементов',kind:'nand',text:'Соединим оба входа И–НЕ с A. Тогда ~(A · A) = ~A. Если подать на первый элемент A и B, а на второй дважды его выход, получится И.'},
    {name:'Чтение схемы',kind:'read',text:'Читайте слева направо. Назовите промежуточный сигнал U и подставьте его в формулу выхода F.'},
    {...quiz('Что приходит на выход','Выберите выражение для F. Сверьте его со всеми наборами входов.',['A · (B + C)','(A + B) · ~C','~(A + B) · C'],1,'Проследите, где стоит кружок инверсии. Затем определите последний элемент.','U = A + B, V = ~C. Последним работает И, поэтому F = U · V.'),kind:'trace'},
    {name:'Общий сигнал',kind:'shared',text:'Пусть U = A · B. Один выход U можно подать на несколько входов. Сравните F = U · C + U · ~C с F = U.'},
    {name:'От последней операции к входам',kind:'build',text:'Построим F = ~A · B. Начните справа с последней операции И. Один вход получит B напрямую, второй – сигнал после инверсии A.'},
    lab('Блокировка','A включает свет, B блокирует его. Соединяйте выход справа со входом слева. Подключите лампу.',3,(a,b)=>a&(1-b)),
    {name:'Датчики и судьи',kind:'compare',text:'У датчиков 1 означает неисправность. Тревога нужна при любых двух или трёх отказах. У судей 1 означает голос «за». Нужно хотя бы два голоса, включая голос старшего C.'},
    lab('Вес взят','A и B – судьи, C – старший. Соберите устройство, которое принимает решение минимум по двум голосам «за» с обязательным голосом старшего.',5,judges),
    lab('Свет на лестнице','Вначале оба выключателя в положении 0, свет погашен. Переключение любого меняет состояние света. Соберите схему только из И, ИЛИ и НЕ.',4,(a,b)=>a^b),
    {name:'Два выхода полусумматора',kind:'half',text:'При сложении двух битов S – цифра суммы в текущем разряде, P – перенос в следующий. Двоичный результат читаем в порядке PS.'},
    {name:'Перенос на входе',kind:'full',text:'Полный сумматор учитывает перенос C из младшего разряда. Первый полусумматор складывает A и B, второй прибавляет C к промежуточной сумме U. Переносы объединяет ИЛИ.'},
    {name:'Три разряда',kind:'ripple',text:'Сложите 110₂ и 011₂. Начинаем с младшего разряда. На схеме он слева, в записи числа – справа. Выход переноса поступает в следующий разряд.'},
    quiz('Сумма и перенос','На входах полного сумматора A = 1, B = 0, C = 1. Выберите выходы.',['S = 0, P = 1','S = 1, P = 0','S = 1, P = 1'],0,'Проверьте равенство 2 · P + S = A + B + C.','Две единицы дают 10₂. В этом разряде пишем 0 и переносим 1.'),
    {name:'Память на один бит',kind:'rs',text:'Асинхронный RS-триггер на двух ИЛИ–НЕ. Входы активны при 1. S устанавливает Q = 1, R сбрасывает Q в 0. Обратная связь сохраняет бит при S = R = 0.'},
    {name:'Последовательность состояний',kind:'sequence',why:'Все пять состояний верны.',text:'Начните с Q = 0. Для триггера на ИЛИ–НЕ укажите Q после каждой пары входов S, R. Используйте состояние предыдущего шага.'},
    {name:'От пластины до корпуса',kind:'chip',text:'Микросхема объединяет электронные элементы и соединения на одном кристалле. Проследите путь одного кристалла от пластины до готового устройства.'},
    lab('Схема по выражению','Соберите X = A · B + ~B · ~C. В тетради подпишите выходы промежуточных элементов. Проверьте схему на всех восьми наборах.',5,(a,b,c)=>(a&b)|((1-b)&(1-c))),
    lab('Сигнал тревоги','В каждом из трёх баков датчик выдаёт 1, если топливо закончилось. Составьте формулу и таблицу в тетради. Соберите схему тревоги для двух или трёх пустых баков.',5,majority),
    {name:'Домашняя работа',lines:['1) Постройте схему X = ~A · C + B · ~C. Подпишите промежуточные сигналы и составьте таблицу истинности.',
      '2) Три кнопки отвечают за трёх кандидатов. Лампа загорается, если нажата ровно одна кнопка. Запишите формулу и постройте схему. Проверьте наборы 000, 010, 110 и 111.',
      '3) Для RS-триггера на ИЛИ–НЕ начальное Q = 1. Запишите состояния после пар SR в порядке 00, 01, 00, 10, 00. Объясните, почему одинаковые входы 00 дают разные результаты.']}
  ];
  const chip=cards.splice(cards.findIndex(c=>c.kind==='chip'),1)[0];
  cards.splice(cards.length-1,0,chip);
  const hot='#ffbb75',cold='#8ccaff',ink='#19212c',mint='#8ae4bd';
  const tone=v=>v==null?'#aab4c3':v?hot:cold;
  const text=(x,y,s,color='#f2f5fc',size=19,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="650" fill="${color}">${s}</text>`;
  const wire=(path,v)=>`<path d="${path}" fill="none" stroke="${tone(v)}" stroke-width="3" stroke-linejoin="round"/>`;
  const dot=(x,y,v)=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${tone(v)}"/>`;
  const signal=(x,y,id,v)=>text(x,y+6,id+'='+ (v??'?'),tone(v),18);
  const gate=(x,y,op,w=56,h=70)=>`<rect x="${x}" y="${y-h/2}" width="${w}" height="${h}" fill="#273446" stroke="#dee6f2" stroke-width="2.4"/>${text(x+w/2,y+7,ops[op][1],'#fff',23)}${ops[op][5]?`<circle cx="${x+w+6}" cy="${y}" r="6" fill="${ink}" stroke="#dee6f2" stroke-width="2.4"/>`:''}`;
  function svg(w,h,body,label){
    return `<svg class="drawing" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  }
  function single(op,a,b){
    const v=ops[op][3](a,b),one=op===2;
    return svg(360,148,signal(37,one?74:54,'A',a)+wire('M65 '+(one?74:54)+'H143',a)+
      (one?'':signal(37,94,'B',b)+wire('M65 94H143',b))+wire('M215 74H291',v)+
      gate(143,74,op,72,one?58:94)+signal(320,74,'F',v),ops[op][0]+', выход '+v);
  }
  function junction(a,b){
    return svg(460,196,
      signal(31,83,'A',a)+wire('M60 83H164M106 83V37H164',a)+dot(106,83,a)+signal(194,37,'X',a)+signal(194,83,'Y',a)+
      signal(267,83,'A',a)+wire('M295 83H398',a)+signal(427,83,'X',a)+signal(346,20,'B',b)+wire('M346 32V120',b)+signal(346,137,'Y',b)+
      text(112,177,'Разветвление',mint)+text(345,177,'Пересечение',mint),'Слева X и Y повторяют A. Справа X повторяет A, Y повторяет B.');
  }
  function nand(a,b,tied){
    const u=1-(a&b);
    if(tied)return svg(360,150,signal(34,75,'A',a)+wire('M62 75H104V54H150M104 75V96H150',a)+dot(104,75,a)+gate(150,75,3)+wire('M218 75H292',1-a)+signal(322,75,'F',1-a),'Оба входа И–НЕ соединены с A');
    return svg(440,150,signal(32,55,'A',a)+signal(32,95,'B',b)+wire('M61 55H96',a)+wire('M61 95H96',b)+
      gate(96,75,3)+wire('M164 75H238V55H280M238 75V95H280',u)+dot(238,75,u)+signal(201,56,'U',u)+gate(280,75,3)+wire('M348 75H379',1-u)+signal(410,75,'F',1-u),'Два элемента И–НЕ дают операцию И');
  }
  function read(a,b,c,trace){
    const u=a|b,v=trace?1-c:c,f=u&v;
    return svg(462,204,signal(30,40,'A',a)+signal(30,80,'B',b)+signal(30,155,'C',c)+
      wire('M58 40H104',a)+wire('M58 80H104',b)+gate(104,60,1)+wire('M160 60H243V85H296',u)+signal(199,40,'U',u)+
      (trace?wire('M58 155H104',c)+gate(104,155,2,56,48)+signal(205,136,'V',v):'')+
      wire('M'+(trace?172:58)+' 155H243V125H296',v)+gate(296,105,0)+wire('M352 105H403',f)+signal(432,105,'F',f),'A и B поступают на ИЛИ. Второй вход И получает '+(trace?'инверсию C':'C'));
  }
  function shared(a,b,c,simple){
    const u=a&b;
    const left=signal(30,64,'A',a)+signal(30,104,'B',b)+wire('M59 64H84',a)+wire('M59 104H84',b)+gate(84,84,0);
    if(simple)return svg(380,170,left+wire('M140 84H320',u)+signal(350,84,'F',u),'После упрощения остаётся один элемент И');
    return svg(534,278,left+wire('M140 84H192V42H284M192 84V147H284',u)+dot(192,84,u)+signal(163,64,'U',u)+
      signal(30,237,'C',c)+wire('M59 237H188M165 237V196H224V82H284',c)+dot(165,237,c)+gate(188,237,2,48,44)+
      wire('M248 237H264V187H284',1-c)+gate(284,62,0)+gate(284,167,0)+
      wire('M340 62H380V94H404',u&c)+wire('M340 167H380V134H404',u&(1-c))+
      text(359,52,u&c,tone(u&c))+text(359,190,u&(1-c),tone(u&(1-c)))+
      gate(404,114,1)+wire('M460 114H481',u)+signal(507,114,'F',u),'Общий сигнал U идёт на два элемента И');
  }
  function build(a,b,k){
    const f=(1-a)&b;
    return svg(424,180,gate(248,90,0)+wire('M304 90H360',k===2?f:null)+signal(391,90,'F',k===2?f:null)+
      (k>0?signal(32,127,'B',b)+wire('M60 127H212V110H248',b):'')+
      (k===2?signal(32,52,'A',a)+wire('M60 52H100',a)+gate(100,52,2,52,44)+wire('M164 52H212V70H248',1-a)+text(185,40,1-a,tone(1-a)):''),
      'Построение схемы от последней операции И');
  }
  function adder(a,b,c,complete){
    const [u,v]=half(a,b),[s,w]=half(u,c);
    if(!complete)return svg(390,218,
      signal(31,46,'A',a)+signal(31,84,'B',b)+wire('M59 46H176M91 46V134H176',a)+dot(91,46,a)+
      wire('M59 84H176M132 84V174H176',b)+dot(132,84,b)+gate(176,65,5)+gate(176,154,0)+
      wire('M232 65H321',u)+wire('M232 154H321',v)+signal(352,65,'S',u)+signal(352,154,'P',v),'Полусумматор. Сумма '+u+', перенос '+v);
    const block=(x,y)=>`<rect x="${x}" y="${y-42}" width="62" height="84" fill="#273446" stroke="#dee6f2" stroke-width="2"/>`+text(x+31,y+7,'Σ','#fff',24);
    return svg(492,240,
      signal(31,40,'A',a)+signal(31,80,'B',b)+wire('M60 40H93',a)+wire('M60 80H93',b)+block(93,60)+
      wire('M155 40H244',u)+signal(198,24,'U',u)+wire('M155 80H180V198H350',v)+text(254,187,v,tone(v))+
      signal(31,133,'C',c)+wire('M60 133H215V80H244',c)+block(244,60)+wire('M306 40H430',s)+signal(461,40,'S',s)+
      wire('M306 80H324V158H350',w)+text(338,120,w,tone(w))+
      gate(350,178,1)+wire('M406 178H430',v|w)+signal(461,178,'P',v|w),'Два полусумматора и ИЛИ. Сумма '+s+', перенос '+(v|w));
  }
  function ripple(k){
    let carry=0,body='',sum='';
    for(let i=0;i<3;i++){
      const x=66+i*176,a=[0,1,1][i],b=[1,1,0][i],active=i<=k;
      const [s,p]=full(a,b,carry);
      body+=wire('M'+(x-50)+' 132h50',active?carry:null)+text(x-26,120,active?carry:'?',tone(active?carry:null))+
        wire('M'+(x-23)+' 62h23',a)+wire('M'+(x-23)+' 94h23',b)+text(x-35,68,a,tone(a))+text(x-35,100,b,tone(b))+
        `<rect x="${x}" y="36" width="72" height="122" fill="#273446" stroke="${i===k?mint:'#b3c3d6'}" stroke-width="2.5"/>`+
        text(x+36,23,'Вес '+(2**i),'#e1e9fa',17)+text(x+36,97,'Σ','#fff',25)+
        wire('M'+(x+72)+' 62h24',active?s:null)+text(x+106,68,active?s:'?',tone(active?s:null))+
        wire('M'+(x+72)+' 132h'+(i===2?24:54),active?p:null);
      if(i===2)body+=text(x+106,138,active?p:'?',tone(active?p:null));
      carry=p;sum=(active?s:'?')+sum;
    }
    return svg(554,211,body+text(277,195,'110₂ + 011₂ = '+(k===2?carry:'?')+sum+'₂',mint,22),'Три сумматора, перенос идёт слева направо');
  }
  function transition(q,s,r){
    if(s&&r)return null;
    return s?1:r?0:q;
  }
  function latch(d){
    const last=d.log.at(-1),q=last?last.after:0,s=last?.s||0,r=last?.r||0;
    const bad=s&&r,upper=bad?0:q,lower=bad?0:q==null?null:1-q;
    const mode=bad?'Запрещено':s?'Установка':r?'Сброс':q==null?'Неопределённость':'Хранение';
    const body=signal(34,37,'R',r)+wire('M64 37H168',r)+gate(168,57,4)+
      signal(34,209,'S',s)+wire('M64 209H168',s)+gate(168,189,4)+
      wire('M236 57H363M299 57V99L122 147V169H168',upper)+dot(299,57,upper)+
      wire('M236 189H363M299 189V147L122 99V77H168',lower)+dot(299,189,lower)+
      signal(396,57,'Q',upper)+signal(396,189,'Y',lower);
    return svg(430,246,body,'RS-триггер на ИЛИ–НЕ. '+mode)+
      '<p class="gl-result">'+mode+'　Q: '+(last?last.before??'?':0)+' → '+(q??'?')+'</p>'+
      '<p>'+(bad?'Оба выхода равны 0. Бит не определён. После одновременного снятия сигналов задайте установку или сброс.':q==null?'После запрещённого режима значение Q заранее неизвестно. Задайте 10 или 01.':'Y – вспомогательный выход. В допустимом устойчивом состоянии Y = '+math('~Q')+'.')+'</p>';
  }
  const stages=[
    ['Пластина','Из монокристалла кремния нарезают и полируют пластины. На одной пластине формируют множество одинаковых кристаллов.'],
    ['Фотолитография','На защитный слой наносят фоторезист. Свет переносит рисунок маски. После проявления в слое остаются окна.'],
    ['Соединения','Повторяя обработку слоёв, формируют транзисторы. Металлические дорожки соединяют их в логические элементы.'],
    ['Корпус','Кристаллы проверяют и разделяют. Годный кристалл устанавливают в корпус, соединяют с контактами и обеспечивают отвод тепла.']
  ];
  function fabrication(k){
    let body='';
    const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
    if(k===0){
      body='<defs><linearGradient id="wafer8" x2="1" y2="1"><stop stop-color="#65c7d9"/><stop offset=".46" stop-color="#8f78ce"/><stop offset=".65" stop-color="#efac81"/><stop offset="1" stop-color="#76d4b8"/></linearGradient><clipPath id="disk8"><circle cx="139" cy="111" r="95"/></clipPath></defs><circle cx="139" cy="117" r="95" fill="#596b91"/><circle cx="139" cy="111" r="95" fill="url(#wafer8)"/><g clip-path="url(#disk8)" stroke="#19212c" stroke-width="1.5">';
      for(let i=-5;i<=5;i++)body+=`<path d="M${139+i*20} 10V210M38 ${111+i*20}H240"/>`;
      body+='</g>'+rect(160,92,18,18,'#fff')+wire('M179 101H261L284 75',1)+text(355,70,'Кристалл')+text(351,156,'Пластина')+wire('M221 151H290',0);
    }else if(k===1){
      body=rect(38,147,244,51,'#ab7169')+rect(38,126,244,21,'#c7dfef')+text(358,180,'Кремний')+text(356,143,'Оксид')+text(358,112,'Фоторезист','#ffc0aa',17)+text(356,59,'Маска')+text(160,19,'Свет',hot);
      for(const x of [38,134,230])body+=rect(x,47,52,15,'#869bb8')+rect(x,96,52,30,'#f7988a');
      for(const x of [100,113,126,196,209,222])body+=wire('M'+x+' 27v61l-4 -6m4 6l4 -6',1);
    }else if(k===2){
      body=rect(36,126,245,65,'#955f59')+rect(36,107,245,19,'#c7dfef')+text(356,162,'Кремний')+text(352,74,'Металл',hot);
      for(const x of [56,126,228])body+=rect(x,126,32,31,'#70b3ce')+rect(x+10,65,12,65,hot);
      body+=rect(66,60,182,12,hot)+text(156,33,'Дорожка соединяет контакты',mint,16);
    }else{
      body=rect(65,32,162,162,'#477b73')+rect(78,45,136,136,'#213d43')+rect(104,71,84,84,'#8196b9')+rect(110,77,72,72,'#3a526f');
      for(let i=0;i<10;i++){
        const p=85+i*13;
        body+=rect(p,18,7,18,hot)+rect(p,190,7,18,hot)+rect(51,p-33,18,7,hot)+rect(223,p-33,18,7,hot);
        body+=`<path d="M${p+3} 36L${114+i*7} 71M${p+3} 190L${114+i*7} 155" stroke="#ffcf91" fill="none"/>`;
      }
      body+=wire('M168 102H271L296 77',0)+text(355,67,'Кристалл')+wire('M240 156H292',1)+text(352,162,'Выводы');
    }
    return svg(430,222,body,stages[k][0]);
  }
  const css=`
  #logic10 .gl{font-size:clamp(17px,1.6vw,24px);line-height:1.35;max-width:1180px;margin:auto}
  #logic10 .gl h1{font-size:1.32em;line-height:1.16;margin:0 0 .45em}
  #logic10 .gl p{margin:.48em 0}
  #logic10 .gl .gl-result{color:#ffcb98;font-weight:650}
  #logic10 .gl .gl-note{border-left:3px solid #8ae4bd;background:#8ae4bd0c;padding:.42em .7em}
  #logic10 .gl .gl-pair{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(255px,1fr);align-items:center;gap:3%}
  #logic10 .gl .drawing{display:block;width:100%;margin:auto;max-height:37vh;background:radial-gradient(#34404e 1px,transparent 1px) 0 0/19px 19px,#19212c;border:1px solid #415065;border-radius:15px}
  #logic10 .gl .gl-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:.6em 0}
  #logic10 .gl button{font:inherit;padding:6px 12px;min-height:44px;background:#222933;border:1px solid #606d80;color:#f8fbff;white-space:normal}
  #logic10 .gl button[aria-pressed=true]{color:#1e242c;background:#ffc58c}
  #logic10 .gl button[data-bit8]{min-width:76px;font-weight:bold;color:#a9d8ff}
  #logic10 .gl button[data-bit8][aria-pressed=true]{color:#181d23}
  #logic10 .gl :focus-visible{outline:3px solid #94cdff;outline-offset:2px}
  #logic10 .gl table{font-variant-numeric:tabular-nums;font-size:1em;width:100%;border-collapse:collapse}
  #logic10 .gl :is(td,th){padding:4px;text-align:center;border-bottom:1px solid #384451}
  #logic10 .gl tr[data-set]{cursor:pointer}
  #logic10 .gl tr[data-set]:hover{background:#293647}
  #logic10 .gl tr[aria-current=true]{background:#21483f;box-shadow:inset 4px 0 #8ae4bd}
  #logic10 .gl .gl-key{color:#91ebc4;font-weight:700}
  #logic10 .gl [role=status]{color:#ffc59e}
  #logic10 .gl .gl-history{display:flex;gap:8px;flex-wrap:wrap;font-size:.88em}
  #logic10 .gl .gl-history span{background:#293343;padding:5px 10px;border-radius:8px}
  #logic10 .gl .gl-pick{display:flex;justify-content:center;gap:8px}
  #logic10 .gl .gl-pick button{min-width:44px}
  #logic10 .gl .gl-host{display:block;min-width:0}
  @media(min-width:901px) and (max-height:840px){
    #logic10.deck article:has(.gl){padding:4px 0}
    #logic10 .gl{font-size:18px;line-height:1.27}
    #logic10 .gl p{margin:.32em 0}
    #logic10 .gl .gl-row{margin:.4em 0}
    #logic10 .gl .drawing{max-height:29vh}
    #logic10 .gl :is(td,th){padding:4px}
    #logic10 .gl:has(.gl-host) h1{font-size:21px;margin-bottom:4px}
  }
  @media(max-width:800px){
    #logic10 .gl .gl-pair{display:block}
    #logic10 .gl .drawing{cursor:zoom-in}
    #logic10 .gl .zoom8{overflow:auto}
    #logic10 .gl .zoom8 .drawing{min-width:540px;cursor:zoom-out}
    #logic10 .gl .drawing{max-height:none;max-width:530px}
    #logic10 .gl button{padding-inline:9px}
    #logic10 .gl .gl-row{gap:6px}
    #logic10 .gl :is(td,th){padding-block:7px}
  }`;
  const labCss=`
    *{box-sizing:border-box}
    .circuit-lab{font-size:15px;color:#f4f6fb}
    .cx .cx-view{overflow:auto;min-width:0;max-width:100%;max-height:max(250px,38vh)}
    .cx .ui-card{padding:10px;gap:8px}
    @media(max-width:850px){
      .circuit-lab.cx .ui-row:has([data-a="layout"]){flex-wrap:wrap;overflow:visible;gap:5px}
      .circuit-lab.cx .ui-row button{font-size:14px;min-height:44px;padding:5px 8px}
    }
  `;
  const page=()=>logicLesson.shell(title,cards.map(c=>c.name),i=>i<4?0:i<11?2:i<15?3:4,'<style>'+css+'</style><section class="gl"></section>');
  const sequence=[[1,0],[0,0],[0,1],[0,0],[1,0]];
  const key='sborka.logic.gates.v1';
  function mount(main){
    const root=main.querySelector('#logic10'),get=s=>root.querySelector(s);
    const area=get('.gl'),menu=get('dialog'),next=get('.primary'),back=get('#back');
    let state={i:0,drafts:{}},c,d,checkBoard;
    const hub=window.sborkaStudy;
    const store=logicLesson.drafts;
    const slot=key;
    try{state=JSON.parse(store.getItem(slot))||state;}catch{}
    if(!state.chipLast){
      const ids=[18,19,17],prior={...state.drafts};
      ids.forEach((old,j)=>{if(prior[old])state.drafts[17+j]=prior[old];else delete state.drafts[17+j];});
      if(ids.includes(state.i))state.i=17+ids.indexOf(state.i);
      state.chipLast=true;
    }
    const save=()=>{state.chipLast=true;try{store.setItem(slot,JSON.stringify(state));}catch{}};
    const checked=()=>c.level||c.choices||c.kind==='sequence';
    const p=(s,cls='')=>s?'<p class="'+cls+'">'+math(s)+'</p>':'';
    const btn=(name,id,s,on)=>`<button data-${name}="${id}" ${on==null?'':'aria-pressed="'+on+'"'}>${s}</button>`;
    const row=s=>'<div class="gl-row">'+s+'</div>';
    const modes=labels=>row(labels.map((label,i)=>btn('mode',i,label,d.mode===i)).join(''));
    const controls=n=>row(d.bits.slice(0,n).map((v,i)=>btn('bit8',i,'ABC'[i]+' = '+v,!!v)).join(''));
    const pair=(a,b)=>'<div class="gl-pair"><div>'+a+'</div><div>'+b+'</div></div>';
    function table(n,outputs,compute){
      const heads=[...'ABC'.slice(0,n),...outputs];
      const rows=Array.from({length:2**n},(_,i)=>{
        const id=i.toString(2).padStart(n,'0'),bits=[...id].map(Number);
        return `<tr tabindex="0" data-set="${id}" aria-current="${d.bits.slice(0,n).join('')===id}">${[...bits,...compute(...bits)].map((v,j)=>'<td class="'+(j>=n?'gl-key':'')+'">'+v+'</td>').join('')}</tr>`;
      });
      return '<table aria-label="Таблица истинности"><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table>';
    }
    function work(){
      const [a,b,z]=d.bits,k=d.mode;
      switch(c.kind){
        case 'gate':{
          const [, ,formula,fn,desc]=ops[k],n=k===2?1:2;
          return modes(ops.map(o=>o[0]))+pair(single(k,a,b)+controls(n),p('F = '+formula,'gl-result')+p(desc)+table(n,['F'],(...xs)=>[fn(...xs)]));
        }
        case 'junction':return pair(junction(a,b)+controls(2),p('Слева X = Y = A. Справа X = A, Y = B.','gl-note')+p('Переключите B. Изменится только нижний выход справа.'));
        case 'nand':return pair(nand(a,b,k===0)+controls(k?2:1),modes(['Инверсия','Конъюнкция'])+p(k?'U = ~(A · B), F = ~U = A · B':'F = ~(A · A) = ~A','gl-result')+p('На одних И–НЕ можно собрать любую логическую функцию.'));
        case 'read':return pair(read(a,b,z,false)+controls(3),p('U = A + B','gl-result')+p('F = U · C = (A + B) · C','gl-note')+p('При C = 0 выход равен нулю независимо от U. При C = 1 выход повторяет U.'));
        case 'trace':return pair(read(a,b,z,true)+controls(3),table(3,['F'],(x,y,t)=>[(x|y)&(1-t)]));
        case 'shared':return pair(shared(a,b,z,k)+controls(3),modes(['Пять элементов','Один элемент'])+p('U · (C + ~C) = U','gl-note')+p('C + ~C всегда равно 1. В обеих схемах F = '+(a&b)+'. В первой схеме сигнал U вычисляется один раз.'));
        case 'build':return pair(build(a,b,k)+(k===2?controls(2):''),modes(['Выход F','Вход B','Инверсия A'])+p(['Справа помещаем И. Пока оба входа свободны.','Соединяем B с нижним входом И.','Кружок на выходе НЕ означает инверсию. Теперь проверьте все четыре набора.'][k],'gl-note'));
        case 'compare':return pair(read(a,b,z,false)+controls(3)+p('Схема судей. Старший судья – C.'),table(3,['Тревога','Вес взят'],(x,y,t)=>[majority(x,y,t),judges(x,y,t)])+p('При 110 датчики дают тревогу, но без старшего судьи вес не засчитан.'));
        case 'half':case 'full':{
          const complete=c.kind==='full',n=complete?3:2,fn=complete?full:half;
          const [s,carry]=fn(a,b,z);
          return pair(adder(a,b,z,complete)+controls(n)+p(complete?'U = A ⊕ B,  S = U ⊕ C,  P = A · B + U · C':'S = A ⊕ B,  P = A · B','gl-result'),
            table(n,['P','S'],(...xs)=>fn(...xs).reverse())+p(d.bits.slice(0,n).join(' + ')+' = '+(2*carry+s)+' = '+carry+s+'₂','gl-note'));
        }
        case 'ripple':return pair(ripple(k),modes(['Единицы','Двойки','Четвёрки'])+p(['0 + 1 + 0 = 1. Перенос равен 0.','1 + 1 + 0 = 10₂. В следующий разряд передаём 1.','1 + 0 + 1 = 10₂. Последний перенос становится старшим битом. Получаем 1001₂.'][k],'gl-note')+p('Два верхних входа – биты чисел, нижний – перенос. Справа вверху сумма, внизу перенос.'));
        case 'rs':return pair(latch(d),p('Первый бит – S (нижний вход), второй – R (верхний). При 00 сохраняется предыдущее значение Q.')+
          row(['10','00','01','11'].map(x=>btn('sr',x,x)).join(''))+
          '<div class="gl-history">'+d.log.slice(-5).map(x=>'<span>'+x.s+x.r+' → '+(x.after??'?')+'</span>').join('')+'</div>'+
          row(btn('undo8',0,'Отменить шаг')+btn('clear8',0,'Сначала'))+
          p('У этой реализации 11 запрещено. У RS-триггера на И–НЕ входы активны при 0 и запрещено 00.','gl-note'));
        case 'sequence':return '<table><thead><tr><th>Шаг</th><th>S</th><th>R</th><th>Q после шага</th></tr></thead><tbody>'+
          sequence.map(([s,r],i)=>'<tr><td>'+(i+1)+'</td><td>'+s+'</td><td>'+r+'</td><td><div class="gl-pick">'+[0,1].map(v=>btn('answer8',i+'-'+v,v,d.answers[i]===v)).join('')+'</div></td></tr>').join('')+'</tbody></table>';
        case 'chip':return pair(fabrication(k),modes(stages.map(x=>x[0]))+p(stages[k][1],'gl-note'));
        default:return c.level?'<div class="gl-host"></div>':(c.lines||[]).map(x=>p(x,'gl-note')).join('');
      }
    }
    function feedback(){
      get('[role=status]').innerHTML=d.done&&c.why?'<span class="gl-key">✓ '+math(c.why)+'</span>':math(d.error||'');
      next.textContent=checked()&&!d.done?(c.level?'Проверить схему':'Проверить'):state.i===cards.length-1?'К занятиям →':'Далее →';
      save();
    }
    function check(){
      if(c.kind==='sequence'){
        let q=0;
        for(const [i,[s,r]] of sequence.entries()){
          q=transition(q,s,r);
          if(d.answers[i]==null)return 'Укажите Q на шаге '+(i+1)+'.';
          if(d.answers[i]!==q)return 'Шаг '+(i+1)+'. '+(s?'Вход S активен.':r?'Вход R активен.':'При 00 сохраняется предыдущее значение Q.');
        }
      }else if(d.choice!==c.answer)return d.choice==null?'Выберите ответ.':c.hint;
      return '';
    }
    function draw(){
      area.innerHTML='<h1>'+c.name+'</h1>'+p(c.text)+work()+
        (c.choices?row(c.choices.map((s,i)=>btn('choice8',i,math(s),d.choice===i)).join('')):'')+
        '<div role="status" aria-live="polite"></div>';
      area.querySelectorAll('.drawing').forEach(pic=>{
        const box=document.createElement('div');
        pic.replaceWith(box);box.append(pic);
        const zoom=document.createElement('button');
        zoom.className='zoomToggle';
        zoom.textContent='Увеличить схему';
        zoom.setAttribute('aria-expanded','false');
        box.after(zoom);
        pic.onclick=zoom.onclick=()=>{
          const large=box.classList.toggle('zoom8');
          zoom.textContent=large?'Уменьшить схему':'Увеличить схему';
          zoom.setAttribute('aria-expanded',String(large));
        };
      });
      if(c.level){
        const shadow=get('.gl-host').attachShadow({mode:'open'});
        shadow.innerHTML='<link rel="stylesheet" href="trainers/circuits.css?v=3"><style>'+labCss+'</style><section class="circuit-lab"></section>';
        checkBoard=circuitLab.mount(shadow.querySelector('section'),{
          level:c.level,target:c.target,board:d.board,
          save(board){d.board=board;d.done=board.done;feedback();}
        });
      }
      back.disabled=!state.i;
      root.querySelectorAll('[data-jump]').forEach(b=>{
        const i=+b.dataset.jump;
        b.classList.toggle('visited',i in state.drafts);
        b.classList.toggle('solved',!!state.drafts[i]?.done);
        if(i===state.i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      });
      logicLesson.position(get('.rail'));feedback();
    }
    area.onclick=e=>{
      const el=e.target.closest('button,[data-set]');
      if(!el||el.classList.contains('zoomToggle'))return;
      const t=el.dataset;
      if('bit8' in t)d.bits[t.bit8]^=1;
      if('set' in t)[...t.set].forEach((x,i)=>d.bits[i]=Number(x));
      if('mode' in t)d.mode=+t.mode;
      if('choice8' in t)d.choice=+t.choice8;
      if('answer8' in t){
        const [i,v]=t.answer8.split('-').map(Number);
        d.answers[i]=v;
      }
      if('sr' in t){
        const [s,r]=[...t.sr].map(Number),before=d.log.length?d.log.at(-1).after:0;
        d.log.push({s,r,before,after:transition(before,s,r)});
      }
      if('undo8' in t)d.log.pop();
      if('clear8' in t)d.log=[];
      if(!('set' in t||'bit8' in t)){d.done=false;d.error='';}
      const attr=el.getAttributeNames().find(x=>x.startsWith('data-'));
      draw();get('['+attr+'="'+el.getAttribute(attr)+'"]')?.focus({preventScroll:true});
    };
    area.onkeydown=e=>{
      if(e.target.matches('[data-set]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click();}
    };
    function open(i){
      if(!cards[i])return;
      menu.close();state.i=i;c=cards[i];
      d=state.drafts[i]??={mode:0,bits:c.kind==='compare'?[1,1,0]:['full','half'].includes(c.kind)?[1,1,1]:[1,0,1],answers:[],log:[]};
      draw();root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    back.onclick=()=>open(state.i-1);
    next.onclick=()=>{
      if(checked()&&!d.done){
        if(c.level){const ok=checkBoard();hub?.record('circuits','Урок 8 – '+c.name,ok?'Схема верна':'Проверка не пройдена',ok);return;}
        d.error=check();d.done=!d.error;
        const response=c.kind==='sequence'?d.answers.join(''):c.choices?.[d.choice];
        if(response!=null&&String(response).trim())window.sborkaStudy?.record('quiz',title+' – '+c.name,String(response),d.done);
        draw();
        get('[role=status]').scrollIntoView({block:'nearest'});return;
      }
      d.done=true;save();
      if(state.i===cards.length-1)location.hash='/class/10/lessons/logic';
      else open(state.i+1);
    };
    get('dialog [data-jump="0"]').insertAdjacentHTML('beforebegin','<h3>Чтение и сборка схем</h3>');
    get('dialog [data-jump="11"]').insertAdjacentHTML('beforebegin','<h3>Сумматоры и память</h3>');
    get('[data-options]').innerHTML='<button data-reset>Начать заново</button>';
    get('[data-reset]').onclick=()=>{state={i:0,drafts:{}};open(0);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>state.i,delta=>delta<0?back.click():next.click());
    open(state.i);
  }
  return {title,route,card,page,mount};
})();
