'use strict';

const recursionTrainer = (() => {
  const icon = `<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
    <g stroke="#4c301f" stroke-width="3" stroke-linejoin="round">
    <rect x="12" y="12" width="47" height="43" rx="5" fill="#ed873d"/>
    <rect x="5" y="6" width="47" height="43" rx="5" fill="#fff1ce"/>
    <path d="M5 17h47M11 12h3m4 0h3m4 0h3"/>
    <path d="M39 32a11 11 0 1 0-5 10M39 24v9h-9" fill="none" stroke-width="4"/>
    <rect x="24" y="30" width="5" height="5" fill="#ef8732"/></g></svg>`;
  const page = () => `<section id="rec16"></section>`;
  const key = 'sborka.recursion.v1';
  const frac = (a,b) => `<span class="rfrac"><span>${a}</span><span>${b}</span></span>`;
  const code = s => `<pre>${safe(s)}</pre>`;
  const btn = (label, action, active=false, disabled=false) =>
    `<button type="button" data-do="${action}" class="${active?'on':''}" ${disabled?'disabled':''}>${label}</button>`;
  const q = (prompt,answer,hint) => ({prompt,answer:String(answer),hint});
  const fact = 'F(1) = 1<br>F(n) = n · F(n − 1) при n > 1';
  const first = 'F(1) = 1<br>F(n) = 2 · F(n − 1) + n² при n > 1';
  const reverse = 'F(n) = n при n > 2026<br>F(n) = n · F(n + 1) при n ≤ 2026';
  const fCode = 'def f(n):\n    if n == 1:\n        return 1\n    return 2 * f(n - 1) + n ** 2\n\nprint(f(13))';
  const listCode = 'f = [0] * 14\nf[1] = 1\nfor n in range(2, 14):\n    f[n] = 2 * f[n - 1] + n ** 2\nprint(f[13])';
  const factCode = expr => 'import sys\nsys.setrecursionlimit(3000)\n\ndef f(n):\n    if n == 1:\n        return 1\n    return n * f(n - 1)\n\nprint('+expr+')';
  const factList = expr => 'f = [1] * 2027\nfor n in range(2, 2027):\n    f[n] = n * f[n - 1]\nprint('+expr+')';
  const example = (title,formula,ask,methods,questions=[],demo='') =>
    ({title,formula,ask,methods,questions,demo});
  const lessons = [
    example('Функция и аргумент','F(n) = 2n + 3','Измените аргумент. Как меняется результат?',{},[
      q('Чему равно F(5)?',13,'Умножьте 5 на 2 и прибавьте 3.'),
      q('При каком n функция вернёт 21?',9,'Вычтите 3, затем разделите на 2.'),
      q('Что выведет print(f(2) + f(3))?',16,'Сложите два возвращённых значения.')
    ],'arg'),
    example('Как работает рекурсия',fact,'Проследите вычисление F(5). Сначала функция вызывает себя, затем возвращает значения.',{},[
      q('При каком n вызовы прекратятся?',1,'Найдите строку без вызова F.'),
      q('Что вернёт F(4)?',24,'Умножьте 4 на F(3).'),
      q('Сколько вызовов вместе с первым нужно для F(5)?',5,'Посчитайте строки таблицы.')
    ],'stack'),
    example('От формулы к коду',first,'Найдите F(13). Запишите программу по частям.',{
      Функция:fCode, Список:listCode
    },[q('Заполните пропуск в f(n − □).',1,'Аргумент уменьшается на единицу.'),
      q('Вместо n ** 2 написали n * 2. Какое значение должен дать квадрат при n = 3?',9,'В Python ** означает возведение в степень.'),
      q('Запустите исправленную программу. Чему равно F(13)?',48925,'Поставьте return перед рекурсивным выражением.')]),
    example('Вычисление по таблице',first,'Заполните список от известного значения к искомому. Индекс ячейки равен аргументу функции.',{
      Список:listCode, Функция:fCode
    },[q('Сколько ячеек нужно для индексов от 0 до 13?',14,'Нулевая ячейка тоже занимает место.'),
      q('С какого n начать цикл, если f[1] уже известно?',2,'Начните со следующей ячейки.'),
      q('Что поставить в range(2, □), чтобы включить 13?',14,'Правая граница не входит в диапазон.')],'list'),
    example('Большие аргументы',fact,'Вычислите '+frac('F(2025)','F(2022)')+'. Сколько множителей останется?',{
      Математика:['Раскройте F(2025) до F(2022).',frac('2025 · 2024 · 2023 · F(2022)','F(2022)'),'2025 · 2024 · 2023 = 8 291 467 800'],
      Функция:factCode('f(2025) // f(2022)'),Список:factList('f[2025] // f[2022]')
    },[q('Сколько раз нужно раскрыть F(2025)?',3,'Остановитесь на аргументе 2022.'),
      q('Чему равно отношение?',8291467800,'Перемножьте три оставшихся числа.')],'limit'),
    example('Общая часть суммы','F(1) = 1<br>F(n) = n + F(n − 1) при n > 1','Найдите F(2024) − F(2021).',{
      Математика:['Раскройте только первое слагаемое до F(2021).','2024 + 2023 + 2022 + <s>F(2021)</s> − <s>F(2021)</s>','2024 + 2023 + 2022 = 6069'],
      Список:'f = [0] * 2025\nfor n in range(1, 2025):\n    f[n] = n + f[n - 1]\nprint(f[2024] - f[2021])'
    }),
    example('Общий множитель',fact,'Найдите целую часть значения '+frac('F(2026) : 4 + F(2025)','F(2024)')+'.',{
      Математика:['Вынесите F(2025) из обоих слагаемых.',frac('(2026 : 4 + 1) · 2025 · F(2024)','F(2024)'),frac('(2026 + 4) · 2025','4')+' = 1 027 687,5','Целая часть равна 1 027 687. В пособии указан именно этот результат.'],
      Функция:factCode('(f(2026) // 4 + f(2025)) // f(2024)'),
      Список:factList('(f[2026] // 4 + f[2025]) // f[2024]')
    },[q('Какую целую часть вы получили?',1027687,'Не округляйте результат до ближайшего целого.')],'cancel'),
    example('Шаг больше единицы','F(n) = 1 при n ≤ 3<br>F(n) = (n + 3) · F(n − 2) при n > 3','Найдите '+frac('F(2028)','F(2024)')+'.',{
      Математика:['Аргумент уменьшается на 2. Промежуточное значение – 2026.',frac('2031 · 2029 · F(2024)','F(2024)'),'2031 · 2029 = 4 120 899'],
      Список:'f = [1] * 2029\nfor n in range(4, 2029):\n    f[n] = (n + 3) * f[n - 2]\nprint(f[2028] // f[2024])'
    }),
    example('Обратная рекурсия',reverse,'Найдите '+frac('F(2024)','F(2026)')+'. В каком порядке заполнить список?',{
      Список:'f = [0] * 2028\nf[2027] = 2027\nfor n in range(2026, 2023, -1):\n    f[n] = n * f[n + 1]\nprint(f[2024] // f[2026])',
      Функция:'def f(n):\n    if n > 2026:\n        return n\n    return n * f(n + 1)\nprint(f(2024) // f(2026))',
      Математика:['Раскройте F(2024) до F(2026).',frac('2024 · 2025 · F(2026)','F(2026)'),'2024 · 2025 = 4 098 600']
    },[q('Какой наименьший аргумент попадает в базовый случай?',2027,'Неравенство строгое.')],'reverse'),
    example('Чётные и нечётные аргументы','F(1) = F(2) = 1<br>При n > 2 для чётных n имеем F(n) = F(n − 1) + n, для нечётных F(n) = F(n − 2) + 2n.','Найдите F(23) − F(21).',{
      Математика:['23 – нечётное число. Выберите вторую ветвь.','F(23) = F(21) + 46','F(23) − F(21) = 46'],
      Функция:'def f(n):\n    if n < 3:\n        return 1\n    if n % 2 == 0:\n        return f(n - 1) + n\n    return f(n - 2) + 2 * n\nprint(f(23) - f(21))'
    }),
    example('От F к G','F(n) = G(n − 1)<br>G(n) = 3n при n ≤ 9<br>G(n) = G(n − 2) + 1 при n > 9','Найдите F(47995). Начните с подстановки аргумента в G.',{
      Математика:['F(47995) = G(47994). При шаге 2 чётность сохраняется.','Последний аргумент равен 8. Число шагов равно (47994 − 8) : 2 = 23993.','G(8) + 23993 = 24 + 23993 = 24017'],
      Список:'g = [0] * 47995\nfor n in range(1, 47995):\n    g[n] = 3*n if n <= 9 else g[n-2] + 1\nprint(g[47994])'
    }),
    example('Две связанные функции','F(1) = G(1) = 1<br>При n > 1<br>F(n) = F(n − 1) + 3 · G(n − 1)<br>G(n) = F(n − 1) − 2 · G(n − 1)','Найдите сумму цифр G(17). Обе функции используют предыдущую строку таблицы.',{
      Список:'f = [0] * 18\ng = [0] * 18\nf[1] = g[1] = 1\nfor n in range(2, 18):\n    f[n] = f[n-1] + 3*g[n-1]\n    g[n] = f[n-1] - 2*g[n-1]\nprint(sum(map(int, str(g[17]))))',
      Функция:'from functools import cache\n\n@cache\ndef f(n):\n    if n == 1:\n        return 1\n    return f(n-1) + 3*g(n-1)\n\n@cache\ndef g(n):\n    if n == 1:\n        return 1\n    return f(n-1) - 2*g(n-1)\nprint(sum(map(int, str(g(17)))))'
    },[q('Сумма цифр G(17)',29,'Преобразуйте число в строку, затем каждую цифру в число.')],'cache')
  ];

  // Номера исходных карточек сохраняются при изменении порядка показа.
  const paths = {
    'Урок 1':['l0','l1','l2','l3','a','b','c',19],
    'Урок 2':['l4','l5','l6','l7','l8','l9','l10','l11',28,21,30,5],
    'Практика':[32,39,26,23,18,37,35,12,36,8],
    'ДЗ':[31,27,10,25,34,14],
    'Проверка':[9,24,6,17,11],
    'Доп':[]
  };
  const warm = {
    a:['F(1) = 2<br>F(n) = 2 · F(n − 1) + 1 при n > 1','F(7)',191,'Начните с 2.','Повторите шесть раз умножение на 2 и прибавление 1.','5, 11, 23, 47, 95, 191'],
    b:['F(n) = 3 при n ≤ 2<br>F(n) = F(n − 2) + n при n > 2','F(10)',31,'Шаг равен 2.','Используйте только чётные аргументы.','3 + 4 + 6 + 8 + 10 = 31'],
    c:['F(1) = 1, F(2) = 3<br>F(n) = F(n − 1) + F(n − 2) при n > 2','F(8)',47,'Сохраните оба начальных значения.','Складывайте два последних числа.','1, 3, 4, 7, 11, 18, 29, 47']
  };
  const hints = {
    1:'Вынесите F(42037).|Умножьте (42039 + 3) на 42038.',
    2:'Коэффициент 3 относится только к первому слагаемому.|Вычислите (3 · 32027 − 1) · 32026.',
    3:'Раскройте F(17258) на один шаг.|После сокращения получите (17257 + 3) · 17256.',
    4:'Вынесите F(3237).|Вычислите (3238 : 2 + 1) · 3237.',
    5:'Сначала найдите G(37808).|12596 шагов приводят к G(20) = 22. Прибавьте 12596, умножьте на 3 и прибавьте 7.',
    6:'Вынесите F(247560).|Вычислите (247566 − 477 · 519) · 247563 : 519. Не округляйте промежуточный результат.',
    7:'Между 257487 и 257477 два шага.|Вычислите (257491 · 257486 : 683 + 67) · 257481.',
    8:'Сначала уменьшайте аргумент F, затем увеличивайте аргумент G.|66 шагов дают F(20). Для G(13) сделайте 2050 шагов до 22563.|Вычислите 10 · (22563 : 23 + 33 − 4 · 2050 − 36) + 66 · 1095.',
    9:'Вынесите F(2023).|Вычислите (2024 − 2) · 2023.',
    10:'Вынесите F(2023).|Вычислите (2024 − 5) · 2023.',
    11:'У функций разные направления шага.|164 шага приводят к F(17). Для G(10) сделайте 27560 шагов до 248050.|Сохраните дробную часть при делении на 20. Вычислите 6 · (248050 : 20 + 28 − 4 · 27560 − 36) + 164 · 3580.',
    12:'Найдите G(15545).|7768 шагов приводят к G(9) = 18. Вычислите 2 · (18 + 7768 + 8).',
    13:'При шаге 2 чётность сохраняется.|G(47994) = G(8) + 23993. Подставьте G(8) = 24.',
    14:'Две цепочки заканчиваются разными аргументами.|G(42998) = 18 + 2 · 10748, G(42996) = 24 + 2 · 10747. Сложите.',
    16:'Здесь слагаемые нельзя сократить как множители.|Начните с F(7) = 7. В цикле range(10, 6251, 3) прибавляйте 3*n. Сохраните значения при 6238, 6244 и 6250.|Сложите числитель и примените // к итоговой дроби.',
    17:'Чётная и нечётная цепочки не пересекаются.|Задайте f[2025] = 2025 и f[2026] = 2026. В range(2024, 80, -1) вычисляйте f[n] = 2*n + f[n+2].|Вычтите f[81] из f[82].',
    18:'Шаг равен 7, множитель равен n − 6.|Вычислите (47866 − 290) · 47859.',
    19:'Раскройте F(2126) дважды.|После вычитания F(2122) останется 2126 + 2124.',
    20:'Вынесите F(2023).|Вычислите (2024 : 4 + 1) · 2023.',
    21:'При каждом шаге множитель равен 2n.|Вычислите (2 · 13766 − 9) · 2 · 13762.',
    22:'Множитель на единицу меньше аргумента.|Вычислите (2023 + 2) · 2022.',
    23:'Вынесите F(2023).|Вычислите (2023 : 7 − 1) · 2022.',
    24:'Множитель на единицу больше аргумента.|Вычислите (2025 − 3) · 2024.',
    25:'Учитывайте множитель 2 на каждом шаге.|Вычислите (2 · 2024 : 16 − 1) · 2 · 2023.',
    26:'Вынесите F(2023).|Вычислите (2 · 2024 + 1) · 2023.',
    27:'Сделайте два шага по 2.|Вычислите 3 · 2026 · 3 · 2024.',
    28:'Вынесите F(2023).|Вычислите (2024 − 1) · 2023.',
    29:'Аргументы идут с шагом 2.|Раскройте F(2028) и F(2026). Останется 2031 · 2029.',
    30:'Двигайтесь к большему аргументу.|F(2022) = 2022 · 2023 · F(2024). Сократите F(2024).',
    31:'Аргумент уменьшается на 2.|Сложите 2 · 3027 + 5 и 2 · 3025 + 5.',
    32:'Раскройте F(2024) и F(2022).|Останется 2025 + 2023.',
    33:'Остановитесь на F(2021).|Сложите 2024, 2023 и 2022.',
    34:'Цепочки разной чётности.|F(2022) = 2022 + 2024 + 2026. Вычтите 2023 + 2025.',
    35:'Для каждого остатка при делении на 3 своя цепочка.|Задайте f[n] = n для 2025, 2026, 2027. В range(2024, 20, -1) вычисляйте f[n] = n + 3 + f[n+3].|Найдите f[23] − f[21].',
    36:'Начните с двух двоек.|В range(3, 30) проверяйте n % 2. Для чётных берите f[n-2] − f[n-1] + 2, для нечётных f[n-1] − f[n-2] − 2.|Проверьте f[3] = −2, f[4] = 6. Продолжите до f[29].',
    37:'Используйте нечётную ветвь.|F(21) = F(19) + 2 · 21. Вычтите F(19).',
    38:'23 – нечётное число.|F(23) = F(21) + 2 · 23. Вычтите F(21).',
    39:'Раскройте три множителя.|После сокращения останется 2023 · 2022 · 2021.'
  };
  hints[15] = hints[12];

  function mount(main) {
    const root = main.querySelector('#rec16');
    let disposed = false, cleanup;
    function openLesson() {
      cleanup?.();
      root.textContent = 'Загрузка занятия…';
      import('./recursion-lab.js').then(({start}) => {
        if (!disposed) cleanup = start(root, () => {
          cleanup();
          cleanup = archive(main, openLesson);
        });
      }).catch(() => {
        if (!disposed) cleanup = archive(main, openLesson);
      });
    }
    openLesson();
    return () => { disposed = true; cleanup?.(); };
  }
  function archive(main, openLesson) {
    const root = main.querySelector('#rec16');
    const bank = topicExercises(16);
    paths['Доп'] = bank.map((_,i)=>recursionOrder[i] ?? i+1);
    const tabs = Object.keys(paths);
    let state, timer, step, method, line, feedback, revealed;
    try { state = JSON.parse((window.sborkaStudy?.storage ?? localStorage).getItem(key)); } catch {}
    if (!paths[state?.tab]?.[state.pos]) state = {tab:tabs[0],pos:0,done:{}};
    const save = () => { try { (window.sborkaStudy?.storage ?? localStorage).setItem(key,JSON.stringify(state)); } catch {} };
    const path = () => paths[state.tab];
    const current = () => path()[state.pos];
    const lesson = () => String(current()).startsWith('l')
      ? lessons[current().slice(1)] : null;
    const token = () => state.tab + '-' + current();
    function mark(id){
      const answers=state.done[state.tab+'-'+id];
      if(!answers)return '';
      if(check()&&!finished())return ' ✓';
      const qs=String(id).startsWith('l')?lessons[id.slice(1)].questions:[exercise(id)];
      return qs.every((v,i)=>answers[i]===String(v.answer))?' ✓':' – повторить';
    }
    const done = () => state.done[token()] ?? {};
    const stop = () => {clearInterval(timer);timer=null;};
    function select(tab,pos) {
      stop();
      state.tab=tab;
      state.pos=pos;
      save();
      step=0;
      line=1;
      feedback='';
      revealed=false;
      method=Object.keys(lesson()?.methods || {})[0];
      draw();
    }
    function controls(max) {
      return `<div class="rrow">${btn('Назад','back',false,!step)}${btn('Шаг','step',true,step===max)}
        ${btn(timer?'Пауза':'Авто','auto',false,step===max)}${btn('Сброс','zero')}</div>`;
    }
    const cells = (start,end,fn) => Array.from({length:end-start+1},(_,i)=>fn(i+start)).join('');
    function showDemo(kind) {
      if(kind==='arg') return code('def f(n):\n    return 2 * n + 3\nprint(f(5))')+
        '<output>F(5) = 13</output><label><input aria-label="Аргумент" type="range" min="0" max="12" value="5"></label><p>def задаёт функцию, return возвращает результат вызова.</p>';
      if(kind==='stack') {
        const active=step===4?2:3;
        return '<p>Рекурсивная функция вызывает саму себя. Базовый случай даёт готовое значение. Рекурсивный шаг приближает аргумент к нему.</p>'+
          '<pre>'+['def f(n):','    if n == 1:','        return 1','    return n * f(n - 1)'].map((s,i)=>i===active?'<mark>'+s+'</mark>':s).join('\n')+'</pre>'+
          '<div class="rstack">'+cells(0,4,i=>`<div class="${i===Math.min(step,8-step)?'now':''}">F(${5-i}) <span>${step<i?'':i===4?'1':(5-i)+' × F('+(4-i)+')'}</span><b>${step>=8-i?[120,24,6,2,1][i]:' '}</b></div>`)+'</div>'+controls(8);
      }
      if(kind==='list'||kind==='reverse'){
        const rev=kind==='reverse', start=rev?2024:0, end=rev?2027:13;
        const a={0:0,1:1,2027:2027};
        for(let i=2;i<=13;i++) a[i]=2*a[i-1]+i*i;
        for(let i=2026;i>=2024;i--) a[i]=i*a[i+1];
        const n=rev?end-step:1+step;
        return (rev?'<p>Выберите направление цикла.</p><div class="rrow">'+btn('По возрастанию','up')+btn('По убыванию','down')+'</div><p role="status">'+feedback+'</p>':'')+
          '<div class="rcells">'+cells(start,end,i=>`<div class="${i===n?'now':step&&i===n+(rev?1:-1)?'used':''}"><small>f[${i}]</small><b>${(rev?i>=n:i<=n)?a[i]:'?'}</b></div>`)+'</div>'+
          `<p>${step?rev?'f['+n+'] = '+n+' × f['+(n+1)+']':'f['+n+'] = 2 × f['+(n-1)+'] + '+n+'²':'Начните с f['+n+'] = '+a[n]}</p>`+controls(rev?3:12);
      }
      if(kind==='limit') return '<p>При большой глубине вызовов Python может выдать <code>RecursionError</code>. Для этого примера достаточно лимита 3000. Для длинных цепочек используйте цикл или сокращение.</p><p>Оператор / возвращает дробный результат в формате float, // округляет вниз. Сначала проверьте, делится ли числитель нацело.</p>';
      if(kind==='cancel') return '<p>Что раскрыть первым?</p><div class="rrow">'+btn('F(2026)','expand')+btn('F(2024)','wrong')+'</div>'+
        (step?'<p>Числитель равен (2026 : 4 + 1) · 2025 · F(2024). Что сократится со знаменателем?</p><div class="rrow">'+btn('2025','wrong')+btn('F(2024)','cancel')+'</div>':'')+'<p role="status">'+feedback+'</p>';
      if(kind==='cache') return '<details><summary>Доп – повторные вызовы и @cache</summary><p>Обе ветви снова вычисляют F(2) и G(2). Декоратор @cache сохраняет результат каждого вызова для уже встречавшегося аргумента.</p><div class="rtree">G(4)<div>'+['F','G'].map(x=>'<span>'+x+'(3)<div><b>F(2)</b><b>G(2)</b></div></span>').join('')+'</div></div></details>';
      return '';
    }
    function solution(l) {
      if(!method)return '';
      const content=l.methods[method], math=Array.isArray(content);
      const lines=math?content:content.split('\n');
      const text=lines.slice(0,line).map(s=>{
        if(math)return '<p>'+s+'</p>';
        const type=l.formula===first?(/return 1|f\[1\] = 1|if n == 1/.test(s)?'base':s.includes('**')?'rule':''):'';
        return '<span class="'+type+'">'+safe(s)+'</span>';
      }).join(math?'':'\n');
      return '<div class="rrow">'+Object.keys(l.methods).map(m=>btn(m,'method-'+m,m===method)).join('')+'</div>'+
        (math?'<div class="rmath">'+text+'</div>':'<pre>'+text+'</pre>')+
        '<div class="rrow">'+btn('Назад','less',false,line===1)+btn('Далее','more',true,line>=lines.length)+btn('Показать всё','all',false,line>=lines.length)+'</div>';
    }
    function exercise(id) {
      if(warm[id]){
        const [formula,ask,answer,...steps]=warm[id];
        return {body:'<div class="rformula">'+formula+'</div><p>Найдите '+ask+'.</p>',answer,steps};
      }
      const item=bank[id-1];
      return {body:item.body,answer:item.answer,steps:hints[id]?.split('|')||[]};
    }
    const check = () => state.tab==='Проверка';
    const finished = () => path().every(id=>state.done[state.tab+'-'+id]?.[0]!=null);
    function questions() {
      if(lesson())return lesson().questions;
      const ex=exercise(current());
      return [q('Ответ',ex.answer,ex.steps[0])];
    }
    function forms(){
      return questions().map((v,i)=>{
        const answer=done()[i], locked=check()&&answer!=null;
        const result=answer==null?'':locked&&!finished()?'Записано':answer===v.answer?'Верно':'Проверьте ответ';
        return `<form data-i="${i}"><label>${v.prompt}<span class="rrow"><input aria-label="Ответ ${i+1}" inputmode="numeric" autocomplete="off" value="${safe(answer)}" ${locked?'readonly':''}><button class="on" ${locked?'disabled':''}>${check()?'Записать':'Проверить'}</button></span></label>
          <strong role="status" class="${result==='Верно'?'good':'notice'}">${result}</strong>
          ${!check()&&v.hint?'<details><summary>Подсказка</summary>'+v.hint+'</details>':''}</form>`;
      }).join('');
    }
    function draw(){
      const l=lesson(), id=current(), ex=l?null:exercise(id);
      const result=check()&&finished();
      const score=result?path().filter(i=>state.done[state.tab+'-'+i][0]===String(exercise(i).answer)).length:0;
      const formula=l?.formula===first?first.split('<br>').map((s,i)=>'<span class="'+(i?'rule':'base')+'">'+s+'</span>').join('<br>'):l?.formula;
      root.innerHTML=`<div class="rrow">${btn('← К занятию','lab')}<h1>Материалы № 16</h1>
        <a href="#/ege/16">Банк задач</a>
        <button data-do="reset" title="Сбросить прогресс" aria-label="Сбросить прогресс">↻</button>
        ${document.fullscreenEnabled?btn(document.fullscreenElement?'Свернуть':'На весь экран','full'):''}</div>
        <div class="rrow">${tabs.map(t=>btn(t,'tab-'+t,t===state.tab)).join('')}</div>
        <div class="rrow rnav">${btn('←','prev',false,!state.pos)}
        <select aria-label="Выбор карточки">${path().map((x,i)=>`<option value="${i}" ${i===state.pos?'selected':''}>${i+1} из ${path().length} – ${String(x).startsWith('l')?lessons[x.slice(1)].title:'Задача '+(i+1)}${mark(x)}</option>`).join('')}</select>
        ${btn('→','next',false,state.pos===path().length-1&&state.tab==='Доп')}</div>
        ${result?'<p><b>Результат – '+score+' из 5.</b> Переключайте задачи для разбора. '+btn('Ещё раз','retry')+'</p>':''}
        <div class="rgrid"><article><h2>${l?l.title:'Задача '+(state.pos+1)}</h2>
        ${l?'<div class="rformula">'+formula+'</div><p>'+l.ask+'</p>':'<div class="exercise-content">'+ex.body+'</div>'}
        ${l?'<div id="rdemo">'+showDemo(l.demo)+'</div>':''}
        ${!l?forms():''}</article>
        <aside>${l?'<div id="rsolution">'+solution(l)+'</div>'+forms():
          (check()&&!result?'<h2>Самопроверка</h2><p>Запишите ответы на пять задач. После последней откроются результат и разборы.</p>':
          '<h2>Решение</h2><p>Выберите способ и решите задачу в тетради или в Python.</p>'+
          (done()[0]!=null?btn(revealed?'Скрыть разбор':'Разбор по шагам','reveal')+(revealed?'<ol>'+ex.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol><b>Ответ: '+safe(ex.answer)+'</b>':''):'<p>Разбор откроется после первой попытки.</p>'))}
        </aside></div>`;
    }
    function demo(){
      root.querySelector('#rdemo').innerHTML=showDemo(lesson().demo);
    }
    function advance(){
      const max={stack:8,list:12,reverse:3}[lesson().demo];
      step=Math.min(step+1,max);
      if(step===max)stop();
      demo();
    }
    root.oninput=e=>{
      if(e.target.type!=='range')return;
      const n=Number(e.target.value);
      root.querySelector('output').textContent='F('+n+') = '+(2*n+3);
      root.querySelector('pre').textContent='def f(n):\n    return 2 * n + 3\nprint(f('+n+'))';
    };
    root.onchange=e=>{
      if(e.target.tagName==='SELECT')select(state.tab,Number(e.target.value));
    };
    root.onsubmit=e=>{
      e.preventDefault();
      const form=e.target, input=form.querySelector('input'), answer=input.value.trim();
      const i=form.dataset.i;
      const status=form.querySelector('strong');
      if(!/^-?\d+$/.test(answer)){
        status.textContent='Введите целое число';
        status.className='notice';
        return;
      }
      if(check()&&done()[i]!=null)return;
      const normalized=String(BigInt(answer));
      window.sborkaStudy?.record('recursion',token()+':'+(i+1),normalized,normalized===String(questions()[i].answer));
      state.done[token()]={...done(),[i]:normalized};
      save();
      if(!lesson())draw();
      else {
        const option=root.querySelector('select').selectedOptions[0];
        option.textContent=(state.pos+1)+' из '+path().length+' – '+lesson().title+mark(current());
        const ok=normalized===questions()[i].answer;
        status.textContent=ok?'Верно':'Проверьте ответ';
        status.className=ok?'good':'notice';
      }
    };
    root.onclick=e=>{
      const a=e.target.closest('[data-do]')?.dataset.do;
      if(!a)return;
      if(a==='lab')return openLesson();
      if(a.startsWith('tab-'))return select(a.slice(4),0);
      if(a==='prev')return select(state.tab,state.pos-1);
      if(a==='next')return state.pos+1<path().length?select(state.tab,state.pos+1):select(tabs[tabs.indexOf(state.tab)+1],0);
      if(a==='full')return document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();
      if(a==='reset'){
        if(confirm('Удалить все ответы тренажёра № 16 на этом устройстве?')){
          state.done={};
          select(tabs[0],0);
        }
        return;
      }
      if(a==='retry'){
        path().forEach(id=>delete state.done[state.tab+'-'+id]);
        return select(state.tab,0);
      }
      if(a==='reveal'){revealed=!revealed;return draw();}
      if(a.startsWith('method-')||['all','less','more'].includes(a)){
        if(a.startsWith('method-')){method=a.slice(7);line=1;}
        else if(a==='all'){
          const content=lesson().methods[method];
          line=Array.isArray(content)?content.length:content.split('\n').length;
        }
        else {
          const content=lesson().methods[method];
          const size=Array.isArray(content)?content.length:content.split('\n').length;
          line=Math.min(size,line)+(a==='more'?1:-1);
          if(!Array.isArray(content)&&!content.split('\n')[line-1])line+=a==='more'?1:-1;
        }
        root.querySelector('#rsolution').innerHTML=solution(lesson());
        return;
      }
      if(a==='auto'){
        if(timer)stop();else timer=setInterval(advance,900);
        return demo();
      }
      stop();
      if(a==='step')return advance();
      if(a==='back')step--;
      if(a==='zero')step=0;
      if(a==='up')feedback='При n = 2024 ячейка f[2025] ещё не заполнена.';
      if(a==='down')feedback='Верно. Начните с f[2027] и уменьшайте n.';
      if(a==='expand'){step=1;feedback='';}
      if(a==='wrong')feedback='Найдите общий множитель числителя и знаменателя.';
      if(a==='cancel')feedback='Верно. Остаётся (2026 : 4 + 1) · 2025.';
      demo();
    };
    const screen=()=>{
      const button=root.querySelector('[data-do="full"]');
      if(button)button.textContent=document.fullscreenElement?'Свернуть':'На весь экран';
    };
    document.addEventListener('fullscreenchange',screen);
    select(state.tab,state.pos);
    return ()=>{stop();root.onclick=root.onchange=root.onsubmit=null;document.removeEventListener('fullscreenchange',screen);};
  }
  return {page,mount,icon};
})();
