const predicatesLesson=(()=>{
  const title='Предикаты, кванторы и множества',route='/class/10/lessons/logic-predicates';
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span><svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M8 57H72L63 48M17 51V63M52 51V63M17 35H52"/><circle cx="17" cy="35" r="6" fill="currentColor"/><circle cx="58" cy="35" r="6"/></svg></span><strong>${title}</strong>${icon('arrow')}</a>`;
  const math=logicLesson.notation;
  const choose=(name,text,choices,correct,hint,why)=>({name,text,choices,correct,hint,why});
  const pick=(name,text,choices,correct,hint,why)=>({...choose(name,text,choices,correct,hint,why),multi:true});
  const task=(name,p,q,formula,rule,goal,length,why)=>({name,p,q,formula,rule,goal,length,why});
  const coversBoth=(p,q,a)=>!(p||q)||a;
  const withinEither=(p,q,a)=>!a||p||q;
  const cards=[
    {name:'От условия к множеству',text:'Пусть x ∈ ℝ. Условие P(x) означает «x > 2 и x ≤ 5». Пустая точка исключена, закрашенная включена. Выберите x.',
      note:'Предикат – условие с переменными, которое при заданных значениях становится истинным или ложным высказыванием.',
      domain:true},
    {name:'Какие числа допустимы',text:'Условие x² = 4 даёт разные множества истинности. Здесь ℕ = {1, 2, 3, …}, без нуля.',
      lines:['В ℝ и ℤ подходят −2 и 2. В ℕ подходит только 2.','Условие x² = 2 в ℝ выполняют −√2 и √2, а в ℤ решений нет.'],
      note:'Множество истинности – все значения из заданной области, при которых предикат истинен.'},
    choose('Чтение промежутка','Какое условие задаёт промежуток (2, 5] на ℝ?',['2 ≤ x ≤ 5','2 < x ≤ 5','2 < x < 5'],1,'Проверьте отдельно 2 и 5.','Число 2 исключено, а 5 включено.'),
    {name:'Для всех и существует',text:'Пусть x ∈ ℤ. Подстановка даёт высказывание о конкретном числе. Квантор связывает переменную и задаёт требование ко всей области.',
      lines:['∀x (x² ≥ 0) – квадрат любого целого числа неотрицателен.','∃x (x² = 9) – есть хотя бы одно такое число. Подходит x = 3.','∀x (x > 0) ложно. Достаточно контрпримера x = 0.'],
      note:'Для доказательства существования достаточно одного примера. Для опровержения всеобщности достаточно одного контрпримера.'},
    choose('Свидетель существования','Выберите одно целое x, подтверждающее ∃x (x² = 16).',['−4','−2','0','2','4'],[0,4],'Возведите выбранное число в квадрат.','Подходит любой из двух корней, −4 или 4.'),
    choose('Контрпример','Опровергните ∀x ∈ ℤ (x² > 1). Выберите один контрпример.',['−3','−1','0','1','2'],[1,2,3],'Нужно число, квадрат которого не превосходит 1.','Значения −1, 0 и 1 нарушают строгое неравенство.'),
    {name:'Свободные и связанные переменные',text:'Пусть x и y – действительные числа. Квантор связывает только указанную переменную в своей области действия.',
      lines:['x + y = 5 – свободны x и y.','∃x (x + y = 5) – x связан, y свободен. Для заданного y подходит x = 5 − y.','∀y ∃x (x + y = 5) – обе переменные связаны. Получили истинное высказывание.']},
    pick('Где осталась свободная переменная','Отметьте все формулы со свободными переменными. Область – ℝ.',['x² + y² < 0','∀y ∃x (x + y = 5)','∃x (x + y = 5)','∀x (x² ≥ 0)'],[0,2],'Проверьте, есть ли у каждой буквы свой квантор.','Даже тождественно ложное условие x² + y² < 0 содержит свободные переменные.'),
    {name:'Отрицание квантора',text:'«Не все» означает, что есть хотя бы одно исключение. «Не существует» означает, что не подходит ни одно значение.',
      note:'~(∀x P(x)) ↔ ∃x ~(P(x))',
      lines:['~(∃x P(x)) ↔ ∀x ~(P(x))','Отрицание ∀x (x² > 1) имеет вид ∃x (x² ≤ 1).','Отрицание ∃x (x + y = 5) имеет вид ∀x (x + y ≠ 5). Переменная y остаётся свободной.']},
    choose('Ни одного решения','Выберите отрицание ∃x (x² = 5) над ℝ.',['∀x (x² ≠ 5)','∃x (x² ≠ 5)','∀x (x² = 5)'],0,'Поменяйте квантор и отрицайте равенство.','Утверждение об отсутствии решений ложно на ℝ и истинно на ℤ.'),
    {name:'Порядок кванторов',text:'Пусть x, y ∈ ℝ. Читайте слева направо. Порядок кванторов определяет, можно ли выбирать y в зависимости от x.',
      lines:['∀x ∃y (x + y = 0) истинно. После выбора x берём y = −x.','∃y ∀x (x + y = 0) ложно. Для x = 0 нужен y = 0, а для x = 1 нужен y = −1.'],
      note:'Во второй записи одно и то же y должно подходить сразу ко всем x.'},
    choose('Один y для всех x','Какой выбор y доказывает ∃y ∀x (x · y = 0) над ℝ?',['y = 1','y = 0','y = −x'],1,'Проверяйте одно фиксированное y, в том числе при x = 1.','При y = 0 произведение равно нулю для любого x.'),
    {name:'Область на плоскости',plane:true,text:'Пара (x, y) – точка плоскости. Заштрихована часть единичного круга над прямой y = x. Обе границы включены.',
      lines:['Круг задаётся условием x² + y² ≤ 1.','Для второй части нужно y ≥ x.','Оба условия должны выполняться одновременно. Выберите точку для проверки.']},
    {name:'Импликация и включение',text:'Обозначим через P(x) условие x ∈ P. Аналогично зададим Q(x).',
      note:'∀x (P(x) → Q(x)) равносильно P ⊆ Q. Контрпример – точка из P ∖ Q.',
      lines:['Для всех действительных x из x > 5 следует x > 2. Обратная импликация ложна при x = 4.','Чтобы найти все нарушения, оставляем истинное основание и ложное следствие.']},
    pick('Все нарушения импликации','Найдите все целые X, при которых (X > 2) → (X > 5) ложно. Отметьте их и объясните, почему других нет.',['1','2','3','4','5','6','7'],[2,3,4],'Основание должно быть истинным, а следствие – ложным.','Получаем 2 < X ≤ 5. Целые решения – 3, 4, 5. Длина промежутка равна 3, а в [2, 5] уже четыре целых числа при той же длине.'),
    {name:'Что обязательно для A',text:'Что обязательно входит в A? За какие границы нельзя выходить? Условие должно выполняться для каждого x из U. Пишем A вместо x ∈ A, B вместо x ∈ B.',
      lines:['A + B = 1 ⇒ ~B ⊆ A. Вне B точка обязана войти в A. Внутри B выбор свободен.','~A + B = 1 ⇒ A ⊆ B. Вне B точка запрещена для A. Внутри B выбор свободен.'],
      note:'Если D ⊆ A и A ⊆ E, то D обязательно, вне E запрещено, а в E ∖ D выбор свободен для произвольного множества. Нужно D ⊆ E.'},
    {name:'Обязательная часть',text:'P = [1, 6], Q = [4, 9]. Требуется (P · Q) → A для всех x ∈ ℝ. Буквы в формуле обозначают принадлежность x соответствующему множеству.',
      p:[1,6],q:[4,9],demo:[4,6],lines:['A обязан содержать P ∩ Q = [4, 6]. Оба конца нужны.','Самый короткий отрезок A = [4, 6]. Его длина 6 − 4 = 2. Более короткий потеряет хотя бы один конец.']},
    task('Вложенная импликация',[37,60],[40,77],'P → ((Q · ~A) → ~P)',(p,q,a)=>!p||(!(q&&!a)||!p),'min',20,'Формула ложна ровно при P = Q = 1 и A = 0. Нужен весь отрезок [40, 60].'),
    {name:'Один отрезок и разрыв',p:[1,4],q:[7,12],demo:[7,12],cover:[1,12],text:'P = [1, 4], Q = [7, 12]. Сравните направления импликации для всех x ∈ ℝ.',
      lines:['A → (P + Q). В разрыве точек A быть не может. Из двух частей выбираем более длинную – [7, 12].','(P + Q) → A. Нужны точки 1 и 12. Один отрезок содержит и всё между ними, поэтому минимум даёт [1, 12].']},
    task('Максимум внутри объединения',[10,20],[25,55],'A → (P + Q)',withinEither,'max',30,'Разрыв разделяет части длиной 10 и 30. Самая длинная допустимая часть – [25, 55].'),
    task('Минимум для объединения',[10,20],[25,55],'(P + Q) → A',coversBoth,'min',45,'Точки 10 и 55 обязательны. Отрезок [10, 55] содержит обе части и промежуток между ними.'),
    task('Два равных участка',[-6,-2],[1,5],'A → (P + Q)',withinEither,'max',4,'Подходит любой из отрезков [−6, −2] и [1, 5]. Пройти через разрыв нельзя.'),
    {name:'Открытая граница',text:'Пусть B = (2, 5]. Ищем непустой замкнутый отрезок A на вещественной прямой.',
      lines:['B ⊆ A. Левый конец A не может быть больше 2, иначе потеряем точки сразу справа от 2. Кратчайший A = [2, 5].','A ⊆ B. Левый конец A строго больше 2. Его всегда можно сдвинуть ближе к 2. Длина стремится к 3, но максимума нет.'],
      limits:true},
    choose('Достижима ли длина','Для всех x ∈ ℝ требуется A → (0 < x < 6). Какова наибольшая длина замкнутого отрезка A?',['Решений нет','Равна 6','Ограничена, но максимума нет','Не ограничена'],2,'Проверьте, допустимы ли концы 0 и 6.','Любой допустимый отрезок можно расширить, оставив оба конца внутри (0, 6).'),
    pick('Вместо отрезка – набор чисел','P = {2, 4, 6, 8, 10, 12}, Q = {4, 8, 12, 16}. Выберите A ⊆ ℕ с наименьшей суммой элементов, если для каждого x ∈ ℕ верно (P · Q) → A.',['2','4','6','8','10','12','16'],[1,3,5],'Нужны все общие элементы. Каждое лишнее натуральное число увеличивает сумму.','Достаточно {4, 8, 12}. Сумма равна 24. Промежутки между числами заполнять не требуется.'),
    pick('Делимость и исключение','U = {1, 2, …, 12}. P – числа, кратные 2, Q – числа, кратные 3. Найдите наибольшее по числу элементов A, если для каждого x ∈ U верно (A → ~P) · (~Q → ~A).',Array.from({length:12},(_,i)=>String(i+1)),[2,8],'Из первого условия следует, что элементы A нечётные. Из второго – что вне Q элементов A нет.','A ⊆ Q ∖ P. Все нечётные числа, кратные 3, можно взять одновременно. Это 3 и 9.'),
    {name:'Домашняя работа',text:'В тетради укажите область определения и обоснуйте ответы.',
      lines:['1) Над ℝ запишите отрицание ∀y ∃x (x + y = 5). Определите истинность обеих формул.',
      '2) Найдите все целые x, для которых (x ≥ −2) → (x > 3) ложно.',
      '3) P = [−3, 2], Q = [4, 11]. Для каждого условия найдите замкнутый отрезок A и его длину. Требуется истинность при всех x ∈ ℝ.',
      'а) A → (P + Q), длина наибольшая.','б) (P + Q) → A, длина наименьшая.']}
  ];
  // Integer thousandths keep endpoints and midpoints exact, including decimal input.
  const scale=1000;
  const parse=s=>/^[+−-]?\d{1,6}([.,]\d{1,3})?$/.test(s.trim())?Math.round(Number(s.trim().replace('−','-').replace(',','.'))*scale):null;
  const fmt=n=>String(n/scale).replace('.',',').replace('-','−');
  const scaled=pair=>pair.map(n=>n*scale);
  const inside=([l,r],x)=>l<=x&&x<=r;
  function verify(c,a){
    const p=scaled(c.p),q=scaled(c.q);
    const ends=[...new Set([...p,...q,...a])].sort((x,y)=>x-y);
    // Membership is constant on each open cell, including the two unbounded ones.
    const probes=[ends[0]-scale,...ends,ends.at(-1)+scale];
    for(let i=1;i<ends.length;i++)probes.push((ends[i-1]+ends[i])/2);
    for(const x of probes){
      const bits=[p,q,a].map(s=>inside(s,x));
      if(!c.rule(...bits))return {x,bits};
    }
    return null;
  }
  const css=`
  #logic10 .pred{font-size:clamp(17px,1.66vw,25px);line-height:1.38;max-width:1080px;margin:auto}
  #logic10 .pred h1{font-size:1.33em;line-height:1.15;margin:0 0 .45em}
  #logic10 .pred p{margin:.5em 0}
  #logic10 .pred .note,#logic10 .pred .line{border-left:3px solid #78dfbb;background:#78dfbb0c;padding:.45em .7em}
  #logic10 .pred .line{border-color:#93caff;background:#93caff0c}
  #logic10 .pred .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:.55em 0}
  #logic10 .pred :is(button,input){font:inherit;min-height:44px;background:#232833;color:#fff;padding:6px 13px;border:1px solid #687483;border-radius:10px;min-width:0}
  #logic10 .pred button{white-space:normal;max-width:100%}
  #logic10 .pred button[aria-pressed=true]{color:#1a1e26;background:#ffca9e}
  #logic10 .pred :focus-visible{outline:3px solid #93caff;outline-offset:2px}
  #logic10 .pred input{width:5.7em;text-align:center;padding:4px}
  #logic10 .pred label{display:flex;gap:6px;align-items:center}
  #logic10 .pred svg{display:block;width:100%;margin:auto;max-height:30vh}
  #logic10 .pred .accent{color:#ffcb9c}
  #logic10 .pred [role=status]{color:#ffd0ad;margin-top:8px}
  #logic10 .pred .correct{color:#8deacf}
  #logic10 .pred .pair{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:3%}
  #logic10 .pred .pair svg{max-height:32vh}
  #logic10 .pred .axes{background:#1b2029;border-radius:14px;padding:4px}
  #logic10 .pred .axes svg{touch-action:pan-y}
  #logic10 .pred [data-handle]{cursor:ew-resize;touch-action:none}
  #logic10 .pred .small-axis{display:none}
  @media(min-width:900px) and (max-height:830px){
    #logic10.deck article:has(.pred){padding:5px 0}
    #logic10 .pred{font-size:19px;line-height:1.28}
    #logic10 .pred p{margin:.35em 0}
    #logic10 .pred .line{padding:.32em .7em}
    #logic10 .pred svg{max-height:25vh}
  }
  @media(max-width:720px){
    #logic10 .pred .pair{display:block}
    #logic10 .pred .axes .large-axis{display:none}
    #logic10 .pred .axes .small-axis{display:block;max-height:none;max-width:460px}
    #logic10 .pred .row{gap:7px}
    #logic10 .pred button{padding-inline:10px}
  }`;
  const page=()=>logicLesson.shell(title,cards.map(c=>c.name),i=>i<6?0:i<13?2:i<17?3:4,'<style>'+css+'</style><section class="pred"></section>');
  const colors=['#8acaff','#c8aeff','#ffbf86'];
  function axis(c,a,wrong,small){
    const w=small?360:940,step=small?63:58,left=44,end=w-32;
    const tracks=[scaled(c.p),scaled(c.q),a];
    const endpoints=tracks.flat().filter(x=>x!=null);
    const lo=Math.min(...endpoints),hi=Math.max(...endpoints);
    const at=n=>left+12+(n-lo)*(end-left-24)/(hi-lo);
    const names=tracks.map((s,i)=>'PQA'[i]+' = '+(s?'['+s.map(fmt).join(', ')+']':'?'));
    const lines=tracks.map((s,i)=>{
      const y=step*i+35,color=colors[i];
      const base=`<text x="15" y="${y+6}" fill="${color}" font-weight="700">${'PQA'[i]}</text><path d="M${left-8} ${y}H${end+15}l-7 -5m7 5l-7 5" stroke="#8995a8" stroke-width="1.5" fill="none"/>`;
      if(!s)return base;
      const [x,z]=s.map(at);
      const close=z-x<(small?54:75)||s.some(n=>fmt(n).length>4);
      const label=close?`<text x="${w/2}" y="${y-13}">[${s.map(fmt).join('; ')}]</text>`:
        s.map(n=>`<text x="${at(n)}" y="${y-13}">${fmt(n)}</text>`).join('');
      return base+`<g fill="${color}">${label}<path d="M${x} ${y}H${z}" stroke="${color}" stroke-width="6"/>`+
        [x,z].map((px,j)=>`<circle cx="${px}" cy="${y}" r="6"/>`+(i===2&&c.goal?`<circle data-handle="${j}" cx="${px}" cy="${y}" r="18" fill="transparent"/>`:'')).join('')+'</g>';
    }).join('');
    const marker=wrong!=null&&wrong>=lo&&wrong<=hi?`<path d="M${at(wrong)} 3V${step*3-3}" stroke="#ff8995" stroke-dasharray="4 4" stroke-width="2"/>`:'';
    return `<svg class="${small?'small':'large'}-axis" viewBox="0 0 ${w} ${step*3}" data-lo="${lo}" data-hi="${hi}" data-end="${end-12}" font-size="${small?17:20}" text-anchor="middle" role="img" aria-label="${names.join('. ')}">${lines}${marker}</svg>`;
  }
  const points=[[0,1],[1,0],[0,0],[-1,1],[-1,0]];
  function plane(i){
    const [x,y]=points[i];
    return `<svg viewBox="0 0 300 260" role="img" aria-label="Единичный круг, выделена часть y ≥ x. Точка (${x}, ${y})">
    <g transform="translate(145 133)" stroke="#93caff" stroke-width="2" fill="none">
      <path d="M-67.175 67.175 A95 95 0 0 1 67.175 -67.175Z" fill="#32614f" stroke="none"/>
      <circle r="95"/><path d="M-112 112L112 -112" stroke="#ffca9e" stroke-width="3"/>
      <path d="M-130 0H130l-8 -5m8 5l-8 5M0 117V-120l-5 8m5 -8l5 8M95 -5V5M-5 -95H5" stroke="#cdd5e0"/>
      <circle cx="${95*x}" cy="${-95*y}" r="7" fill="#fff" stroke="#1b2029"/>
    </g><g fill="#fff" font-size="16"><text x="279" y="152">x</text><text x="155" y="19">y</text><text x="234" y="157">1</text><text x="126" y="44">1</text><text x="127" y="153">0</text></g></svg>`;
  }
  function truth(i){
    const x=i+1,inSet=x>2&&x<=5;
    return `<svg viewBox="0 0 380 90" role="img" aria-label="Интервал от 2 без включения до 5 включительно. Выбрано ${x}">
      <path d="M10 40H370l-8 -6m8 6l-8 6" stroke="#becadb" stroke-width="2" fill="none"/>
      <path d="M110 40H260" stroke="#8be7c2" stroke-width="6"/>
      <g stroke="#8be7c2" stroke-width="3"><circle cx="110" cy="40" r="6" fill="#1b2029"/><circle cx="260" cy="40" r="6" fill="#8be7c2"/></g>
      <path d="M${10+x*50} 29l-7 -11h14Z" fill="#ffca9e"/>
      ${[1,2,3,4,5,6].map(n=>`<text x="${10+n*50}" y="69" fill="#fff" font-size="17" text-anchor="middle">${n}</text>`).join('')}</svg>
      <p class="accent" aria-live="polite">P(${x}) = ${Number(inSet)}. Множество истинности – (2, 5]. На ℤ остаются 3, 4, 5.</p>`;
  }
  function mount(main){
    const root=main.querySelector('#logic10'),get=s=>root.querySelector(s);
    const area=get('.pred'),menu=get('dialog'),next=get('.primary'),back=get('#back');
    const storage='sborka.logic.predicates.v1';
    let state={i:0,drafts:{}},c,d,drag;
    try{state=JSON.parse(logicLesson.drafts.getItem(storage))||state;}catch{}
    const save=()=>{try{logicLesson.drafts.setItem(storage,JSON.stringify(state));}catch{}};
    const checked=()=>c.goal||c.choices;
    const para=(s,cls='')=>s?'<p class="'+cls+'">'+math(s)+'</p>':'';
    const button=(i,s,on)=>`<button data-choice="${i}" aria-pressed="${on}">${on?'✓ ':''}${math(s)}</button>`;
    function options(items){
      return '<div class="row">'+items.map((s,i)=>button(i,s,c.choices?d.list.includes(i):d.option===i)).join('')+'</div>';
    }
    function interval(){
      if(c.demo)return scaled(c.cover&&d.option?c.cover:c.demo);
      const a=d.inputs.map(parse);
      return a.includes(null)||a[0]>a[1]?null:a;
    }
    function diagram(){
      const a=interval();
      return axis(c,a,d.wrong,false)+axis(c,a,d.wrong,true);
    }
    function length(){
      const a=interval();
      return a?'Длина A = '+fmt(a[1]-a[0]):'';
    }
    function work(){
      const lines=(c.lines||[]).map(s=>para(s,'line')).join('');
      if(c.goal)return para('P = ['+c.p.join(', ')+'], Q = ['+c.q.join(', ')+']. Выберите '+(c.goal==='min'?'кратчайший':'самый длинный')+' замкнутый отрезок A, чтобы при каждом x ∈ ℝ выполнялось условие')+
        para(c.formula,'accent')+'<div class="axes">'+diagram()+'</div>'+
        '<div class="row"><label>Левый конец <input data-endpoint="0" autocomplete="off"></label><label>Правый конец <input data-endpoint="1" autocomplete="off"></label><strong class="accent" data-length>'+length()+'</strong></div>'+
        '<small>Можно вводить до трёх знаков после запятой или двигать концы A с шагом 1.</small>';
      if(c.cover)return options(['A → (P + Q)','(P + Q) → A'])+'<div class="axes">'+diagram()+'</div>'+para(c.lines[d.option],'line');
      if(c.demo)return '<div class="axes">'+diagram()+'</div>'+lines;
      if(c.domain)return truth(d.option)+options(['1','2','3','4','5','6']);
      if(c.plane){
        const [x,y]=points[d.option],a=x*x+y*y<=1,b=y>=x;
        return '<div class="pair">'+plane(d.option)+'<div>'+lines+options(points.map(p=>'('+p.join('; ')+')'))+'</div></div>'+
          para('Круг – '+(a?'да':'нет')+'. Условие y ≥ x – '+(b?'да':'нет')+'. Точка '+(a&&b?'входит':'не входит')+' в область.','accent');
      }
      if(c.limits)return lines+'<details><summary>Когда решения нет или длина не ограничена?</summary><p>Если A содержит [1, 4] и лежит в [2, 5], решений нет. Если A лишь содержит [1, 4], его длина не ограничена сверху.</p></details>';
      return lines+(c.choices?options(c.choices):'');
    }
    function check(){
      if(c.goal){
        if(d.inputs.some(x=>!x.trim()))return 'Укажите оба конца отрезка A.';
        const a=interval();
        if(!a)return d.inputs.map(parse).includes(null)?'Введите числа до шести цифр в целой части и до трёх после запятой.':'Левый конец не может быть правее правого.';
        const miss=verify(c,a);
        if(miss){
          d.wrong=miss.x;
          const [p,q,b]=miss.bits.map(Number);
          return 'При x = '+fmt(miss.x)+' получаем P = '+p+', Q = '+q+', A = '+b+'. Условие ложно. Эту точку нужно '+(b?'исключить из A.':'включить в A.');
        }
        if(a[1]-a[0]!==scale*c.length)return 'Условие верно для всех x, но отрезок можно '+(c.goal==='min'?'сократить. Проверьте крайние обязательные точки.':'удлинить. Сравните длины допустимых участков.');
        return '';
      }
      if(!d.list.length)return 'Выберите ответ.';
      const valid=[].concat(c.correct);
      const extra=d.list.find(i=>!valid.includes(i));
      if(extra!=null)return 'Проверьте «'+c.choices[extra]+'». '+c.hint;
      if(c.multi&&valid.some(i=>!d.list.includes(i)))return 'Отмеченная часть верна. Есть ещё подходящие варианты. '+c.hint;
      return '';
    }
    function feedback(){
      get('[role=status]').innerHTML=d.done&&c.why?'<span class="correct">✓ Верно. '+math(c.why)+'</span>':math(d.error||'');
      next.textContent=checked()&&!d.done?'Проверить':state.i===cards.length-1?'К занятиям →':'Далее →';
      save();
    }
    function update(){
      d.done=false;d.error='';d.wrong=null;
      get('.axes').innerHTML=diagram();get('[data-length]').textContent=length();feedback();
    }
    function draw(){
      area.innerHTML='<h1>'+c.name+'</h1>'+para(c.text)+para(c.note,'note')+work()+'<div role="status" aria-live="polite"></div>';
      area.querySelectorAll('input').forEach((el,i)=>{
        el.value=d.inputs[i];
        el.oninput=()=>{d.inputs[i]=el.value;update();};
        el.onkeydown=e=>{if(e.key==='Enter')next.click();};
      });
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
      const btn=e.target.closest('[data-choice]');
      if(!btn)return;
      const i=+btn.dataset.choice;
      if(c.choices)d.list=d.list.includes(i)?d.list.filter(n=>n!==i):c.multi?[...d.list,i]:[i];
      else d.option=i;
      d.error='';d.done=false;draw();
      get('[data-choice="'+i+'"]').focus({preventScroll:true});
    };
    area.onpointerdown=e=>{
      const handle=e.target.closest('[data-handle]');
      if(!handle||e.button!==0)return;
      const svg=handle.ownerSVGElement,{lo,hi,end}=svg.dataset;
      const i=+handle.dataset.handle;
      drag={i,pointer:e.pointerId,x:e.clientX,from:interval()[i],units:(hi-lo)/(end-56)/svg.getScreenCTM().a};
      area.setPointerCapture(e.pointerId);
    };
    area.onpointermove=e=>{
      if(!drag||drag.pointer!==e.pointerId)return;
      const {i,x,from,units}=drag;
      const value=from+Math.round((e.clientX-x)*units/scale)*scale;
      if(Math.abs(value)>=1e9||(i===0?value>interval()[1]:value<interval()[0]))return;
      d.inputs[i]=fmt(value);get('[data-endpoint="'+i+'"]').value=d.inputs[i];update();
    };
    area.onlostpointercapture=()=>{drag=null;};
    function open(i){
      if(!cards[i])return;
      menu.close();state.i=i;c=cards[i];drag=null;
      d=state.drafts[i]??={list:[],option:c.domain?2:0,inputs:['','']};
      draw();root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    back.onclick=()=>open(state.i-1);
    next.onclick=()=>{
      if(checked()&&!d.done){
        d.error=check();d.done=!d.error;
        const response=c.goal?d.inputs.filter(Boolean).join(', '):d.list.map(i=>c.choices[i]).join(', ');
        if(response!=null&&String(response).trim())window.sborkaStudy?.record('quiz',title+' – '+c.name,String(response),d.done);
        draw();
        get('[role=status]').scrollIntoView({block:'nearest'});return;
      }
      d.done=true;save();
      if(state.i===cards.length-1)location.hash='/class/10/lessons/logic';
      else open(state.i+1);
    };
    get('dialog [data-jump="0"]').insertAdjacentHTML('beforebegin','<h3>Предикаты и кванторы</h3>');
    get('dialog [data-jump="13"]').insertAdjacentHTML('beforebegin','<h3>Импликация и множества</h3>');
    get('[data-options]').innerHTML='<button data-reset>Начать заново</button>';
    get('[data-reset]').onclick=()=>{state={i:0,drafts:{}};open(0);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>state.i,delta=>delta<0?back.click():next.click());
    open(state.i);
  }
  return {title,route,card,page,mount};
})();
