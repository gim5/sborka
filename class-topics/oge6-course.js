// ОГЭ № 6. Уроки 2–4 и отдельная итоговая работа.
const ogeSixCourse = (() => {
  const back = '#/class/9/lessons/algorithms-and-programs';
  const bank = '#/oge/sections/6';
  const runs = [[1,2],[11,2],[1,12],[11,12],[-11,-12],[-11,12],[-12,11],[10,10],[10,5]];
  const yn = value => value ? 'ДА' : 'НЕТ';
  const sign = value => value ? '+' : '−';
  const pairList = values => values.map(([s,t])=>`(${s}; ${t})`).join(', ');
  const disclosure = (title, body) => `<details><summary>${title}</summary>${body}</details>`;
  const btn = (label, action, attrs='') => `<button type="button" data-six="${action}" ${attrs}>${label}</button>`;
  const selected = value => `aria-pressed="${value}"`;
  function program(condition) {
    const vars = condition.includes('A') ? 's, t, A' : 's, t';
    return `<pre>алг
нач
  цел ${vars}
  ввод ${vars}
  если ${safe(condition)}
    то вывод "ДА"
    иначе вывод "НЕТ"
  все
кон</pre>`;
  }

  const theory = (text, choices, answer, hint, reason) => ({text, choices, answer, hint, reason});
  function count(condition, pairs, test, target, hint) {
    const matches = pairs.flatMap(([s,t],i)=>yn(test(s,t))===target ? [i+1] : []);
    return {text:`Сколько раз появится «${target}»?`, condition, pairs, hint,
      answer:matches.length, reason:matches.length ? `Вывод «${target}» в строках ${matches.join(', ')}. Всего – ${matches.length}.` : `Ни одна строка не даёт «${target}».`};
  }
  const parameter = (condition,pairs,text,answer,hint,reason) => ({condition,pairs,text,answer,hint,reason});
  const firstPairs = [[6,3],[5,1],[9,4],[12,-1],[0,4]];
  const logic = [
    theory('Первое условие истинно, второе ложно. Что даст И?', ['Истина','Ложь'],'Ложь','Сколько условий должно выполниться?', 'Для И нужны два плюса.'),
    theory('Оба условия истинны. Что даст ИЛИ?', ['Истина','Ложь'],'Истина','Могут ли подойти сразу оба числа?', 'Для ИЛИ достаточно одного плюса. Два тоже подходят.'),
    count('s > 5 и t < 4',firstPairs,(s,t)=>s>5&&t<4,'ДА','Проверьте строгость обоих сравнений.'),
    count('s > 5 или t < 4',firstPairs,(s,t)=>s>5||t<4,'НЕТ','Ищите две ложные части в одной строке.'),
    count('не (s > 10 или t > 10)',runs,(s,t)=>!(s>10||t>10),'ДА','Проверьте ИЛИ, затем поменяйте результат на противоположный.')
  ];
  const math = [
    theory('Какая функция даёт остаток?', ['abs','div','mod'],'mod','Что остаётся после раздачи поровну?', 'mod даёт остаток, div – целое частное.'),
    theory('Чему равно abs(−6)?', ['−6','0','6'],'6','Расстояние не бывает отрицательным.', 'От −6 до нуля шесть единиц.'),
    count('abs(s - t) < 4',[[2,6],[1,4],[5,5],[0,-5],[-3,-1]],(s,t)=>Math.abs(s-t)<4,'ДА','Вычтите t, затем найдите расстояние до нуля.'),
    count('div(s, 3) = t',[[17,5],[2,0],[12,3],[-4,-2],[-1,0]],(s,t)=>Math.floor(s/3)===t,'ДА','При делении на 3 остаток равен 0, 1 или 2.'),
    count('mod(s, 4) = t',[[9,1],[4,4],[3,3],[12,0],[-1,3]],(s,t)=>(s%4+4)%4===t,'НЕТ','Остаток меньше 4 и неотрицателен.'),
    count('(s > 6 и t < 5) или s + t = 10',[[7,4],[5,5],[6,1],[8,2],[1,7]],(s,t)=>(s>6&&t<5)||s+t===10,'ДА','Сначала проверьте И. Затем сравните сумму с 10.')
  ];
  const small = [[2,0],[5,0],[8,0],[11,0]];
  const param = [
    theory('Сколько разных значений A используют в одной серии запусков?', ['Одно','По одному для каждой пары'],'Одно','Числа в парах меняются. Что остаётся общим?', 'Одно значение A действует на всю серию.'),
    theory('При каком условии сравнение t > A ложно?', ['t < A','t ≤ A','t ≥ A'],'t ≤ A','Проверьте случай равенства.', 'Подходят числа меньше A и само A.'),
    parameter('s > A',small,'Найдите наименьшее целое A для двух ДА.',5,'Отметьте два самых больших числа.','Нужно 5 ≤ A < 8. Первое целое – 5.'),
    parameter('s > 10 или t > A',runs,'Найдите наибольшее целое A для трёх НЕТ.',9,'Исключите пары с s > 10. Упорядочьте оставшиеся t.','Третье число равно 5, четвёртое – 10. Подходит 5 ≤ A < 10. Наибольшее целое – 9.'),
    parameter('s > A и t < 4',[[1,1],[3,5],[6,2],[9,1],[4,4]],'Сколько целых A дают три НЕТ?',5,'Два НЕТ уже есть. Нужно ещё одно среди 1, 6 и 9.','При 1 ≤ A < 6 подходит ровно одно дополнительное НЕТ. Целые A от 1 до 5.'),
    parameter('s > A',[[2,1],[5,2],[5,3],[8,4]],'Сколько целых A дают ровно два ДА?',0,'Обе пятёрки меняют результат одновременно.','При A = 4 получаем три ДА, при A = 5 остаётся одно. Два ДА невозможны.'),
    parameter('s > 3 и t = A',[[1,4],[5,4],[7,2],[9,4],[5,1]],'Найдите целое A для двух ДА.',4,'Среди пар с s > 3 найдите повторяющееся t.','Выписаны 4, 2, 4, 1. Только 4 встречается дважды.'),
    parameter('s < A + 1 и t > 0',[[1,2],[3,1],[6,4],[8,0],[4,-1]],'Сколько целых A дают два ДА?',3,'Для целых чисел s < A + 1 означает s ≤ A.','После отбора остаются 1, 3, 6. Для двух ДА подходят 3, 4 и 5.')
  ];
  const finalPairs = [[4,7],[8,2],[5,5],[7,4],[0,-1],[-3,8],[6,1],[2,3],[11,0]];
  const final = [
    count('s > t',finalPairs,(s,t)=>s>t,'НЕТ','Включите пары с равными числами.'),
    count('s > 4 и t < 5',finalPairs,(s,t)=>s>4&&t<5,'ДА','Для И нужны два верных сравнения.'),
    count('s < 2 или t > 4',finalPairs,(s,t)=>s<2||t>4,'НЕТ','Обе части должны быть ложны.'),
    count('abs(s - 2 * t) < 5',finalPairs,(s,t)=>Math.abs(s-2*t)<5,'ДА','Удвойте t до вычитания. Модуль 5 не подходит.'),
    count('mod(s, 5) = t',[[11,1],[3,3],[5,0],[19,3],[26,1],[15,5],[4,1],[8,3],[9,0]],(s,t)=>s%5===t,'ДА','Вычтите из s ближайшее снизу кратное пяти.'),
    count('div(s, 3) = t',[[9,3],[4,2],[-4,-2],[7,2],[-6,-2],[0,1],[2,0],[13,3],[21,7]],(s,t)=>Math.floor(s/3)===t,'НЕТ','Проверьте, лежит ли s − 3 · t в пределах от 0 до 2.'),
    count('не (s > 5 и t < 2) или s = t',finalPairs,(s,t)=>!(s>5&&t<2)||s===t,'НЕТ','Проверьте скобки, примените НЕ, затем ИЛИ.'),
    parameter('s > 6 или t > A',finalPairs,'Найдите наибольшее целое A для четырёх НЕТ.',6,'Оставьте пары с s ≤ 6. Расположите t по возрастанию.','Остались −1, 1, 3, 5, 7, 8. Для четырёх НЕТ нужно 5 ≤ A < 7. Наибольшее целое – 6.'),
    parameter('s > A и t < 5',finalPairs,'Найдите наименьшее целое A для трёх ДА.',6,'Оставьте пары с t < 5. Справа от A нужны три числа.','Остались 0, 2, 6, 7, 8, 11. Только при A = 6 справа ровно три числа.'),
    parameter('s > 6 или t + 2 > A',finalPairs,'Сколько целых A дают три НЕТ?',2,'Выпишите t + 2 только при s ≤ 6.','Остались 1, 3, 5, 7, 9, 10. Нужно 5 ≤ A < 7. Подходят 5 и 6.')
  ];

  const logicNotes = [
    '<b>И</b> – нужны два плюса. Один минус даёт ложь. <b>ИЛИ</b> – достаточно одного плюса. Два плюса тоже дают истину.',
    '<b>НЕ</b> меняет истину на ложь и наоборот. Ложь для s &gt; 10 означает s ≤ 10. Для НЕТ при ИЛИ нужны два минуса, при И достаточно одного.',
    'Для каждой пары запиши два знака, результат операции и вывод. Одна строка даёт только один ответ. Читай текст после <b>то</b> и <b>иначе</b>.'
  ];
  const mathNotes = [
    '<b>abs(x)</b> – расстояние от x до нуля. Сначала вычисли выражение в скобках. Например, abs(2 − 7) = 5.',
    'При b &gt; 0 <b>div(a, b)</b> – целое частное q, <b>mod(a, b)</b> – остаток r. Проверь равенство a = b · q + r, где 0 ≤ r &lt; b.',
    'При отрицательном делимом остаток тоже неотрицателен. Например, −4 = 3 · (−2) + 2. Поэтому div(−4, 3) = −2, mod(−4, 3) = 2.',
    'Сначала вычисли выражения в скобках и значения функций. Умножение выполняй до сложения и вычитания. Затем сравни числа. Порядок логических операций – НЕ, И, ИЛИ.'
  ];
  const paramNotes = [
    '<b>Параметр A</b> – одно число для всех запусков. При увеличении A условие s &gt; A выполняется реже или столько же раз.',
    'Сначала проверь часть без A. При <b>ИЛИ</b> плюс уже даёт ДА. При <b>И</b> минус уже даёт НЕТ. Учти эти ответы в общем количестве.',
    'Выпиши по порядку значения, которые сравниваются с A. Сохрани повторы. Для t &gt; A слева остаются t ≤ A, справа – t &gt; A. Равные числа переходят вместе.',
    'Найди первое и последнее подходящие целые числа. Для целых чисел подряд <b>количество = максимум − минимум + 1</b>. Проверь соседние числа за границами.',
    'Для <b>t = A</b> считай совпадения. Для <b>s &lt; A + 1</b> при целых числах проверь s ≤ A. Для <b>t + 2 &gt; A</b> упорядочь значения t + 2.'
  ];
  const units = [
    {slug:'logic', title:'И, ИЛИ и НЕ', glyph:'&amp;', tabs:['И и ИЛИ','Отрицание','Запуски','Проверка'], notes:logicNotes, tasks:logic},
    {slug:'math', title:'Вычисления в условиях', glyph:'|x|', tabs:['Модуль','div и mod','Числа со знаком','Порядок действий','Проверка'], notes:mathNotes, tasks:math},
    {slug:'parameter', title:'Параметр A', glyph:'A', tabs:['Один порог','Девять запусков','Сортировка','Границы','Другие условия','Проверка'], notes:paramNotes, tasks:param},
    {slug:'final', title:'Итоговая проверка', glyph:'✓', tabs:[], notes:[], tasks:final}
  ];
  const table = (heads,rows) => `<table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const badge = truth => `<b class="six-${truth?'yes':'no'}">${yn(truth)}</b>`;
  const grid = (left,right) => `<div class="o6-grid"><div>${left}</div><div>${right}</div></div>`;
  const row = body => `<div class="sl-row">${body}</div>`;
  const heading = (mode,q) => `<b class="o6-kind">${mode}</b><h2>${q}</h2>`;
  const choices = (key,items,index) => row(items.map((item,i)=>btn(item,`${key}:${i}`,selected(i===index))).join(''));
  const pick = (name,label,values,current) => `<label>${label}<select data-pick="${name}">${values.map(v=>
    `<option ${v===current?'selected':''}>${v}</option>`).join('')}</select></label>`;
  const discuss = (body,example) => body + disclosure('Разбор примера',example);

  function logicDemo(state, tab) {
    const {s,t,op,revealed} = state;
    const a = s>10, b = t>10;
    const result = op ? a||b : a&&b;
    const condition = `s > 10 ${op?'или':'и'} t > 10`;
    if (tab===0) {
      const values = [5,10,11,15];
      return discuss(heading('Разбираем','Изменится ли вывод, если заменить И на ИЛИ?') +
        grid(program(condition), choices('op',['И','ИЛИ'],op) +
          row(pick('s','s',values,s)+pick('t','t',values,t)+btn('Сначала','reset')) +
          table(['s &gt; 10','t &gt; 10','Вывод'],[[sign(a),sign(b),badge(result)]])+
          '<p>Проверьте пары (11; 5), (11; 11) и (10; 10). Поменяйте только операцию.</p>')+
        disclosure('Сравнить И и ИЛИ',table(['Первое','Второе','И','ИЛИ'],
          [[true,true],[true,false],[false,true],[false,false]].map(([x,y])=>[sign(x),sign(y),sign(x&&y),sign(x||y)]))),
        'Для (11; 5) первое сравнение истинно, второе ложно. И даёт НЕТ, ИЛИ даёт ДА. Для (11; 11) обе операции дают ДА.');
    }
    if (tab===1) {
      return discuss(heading('Вместе','Когда оба сравнения ложны?') +
        grid(program('не (s > 10 или t > 10)'),
          '<p>Предскажите вывод для каждой пары. Откройте ответы по одному.</p>'+
          table(['s','t','ИЛИ','После НЕ'],[[11,11],[11,5],[5,11],[10,10]].map(([x,y],i)=>{
            const or = x>10||y>10;
            return [x,y,sign(or),btn(revealed.has(i)?yn(!or):'Открыть','reveal:'+i)];
          })) + btn('Скрыть всё','hide')),
        'Для (10; 10) получаем два минуса. ИЛИ даёт ложь. НЕ меняет её на истину. Сработает ветвь то.');
    }
    return heading('Вместе','Сколько раз программа выведет ДА?') +
      grid(program(condition)+ '<p>В тетради отведите по строке на пару. Поставьте знаки и запишите вывод.</p>' +
        row(btn('Скрыть всё','hide') + (revealed.size===runs.length ? disclosure('Сверить итог',
          'ДА в строках 2, 3, 4, 6 и 7. Всего 5 раз. В строке 4 два плюса дают один ответ.') : '')),
        table(['s','t','s &gt; 10','t &gt; 10','Вывод'],runs.map(([x,y],i)=>{
          const open = revealed.has(i);
          return [x,y,open?sign(x>10):'?',open?sign(y>10):'?',btn(open?yn(x>10||y>10):'Открыть','reveal:'+i)];
        })));
  }

  function mathDemo(state, tab) {
    const {s,t,step} = state;
    const inputs = (xs,ys) => row(pick('s','s',xs,s)+pick('t','t',ys,t)+btn('Сначала','reset'));
    if (!tab) {
      const d = s-2*t;
      return discuss(heading('Разбираем','Когда расстояние до нуля меньше пяти?') +
        grid(program('abs(s - 2 * t) < 5'), inputs([-2,0,1,2,6,9,11],[0,1,2,3])+
          `<p>${s} − 2 · ${t} = ${d}</p><div class="six-axis" aria-label="Отрезок от ${d} до нуля">
          <i style="left:${50+Math.min(0,d)*4}%;width:${Math.abs(d)*4}%"></i>
          ${[-10,-5,0,5,10].map(v=>`<span style="left:${50+4*v}%">${v}</span>`).join('')}
          <b style="left:${50+4*d}%">${d}</b></div>
          <p>abs(${d}) = ${Math.abs(d)}　${badge(Math.abs(d)<5)}</p>
          <p>Оставьте t = 3. Сравните s = 1 и s = 2.</p>`),
        'Для (1; 3) получаем −5. Модуль равен 5. Строгое сравнение 5 &lt; 5 ложно. Для (2; 3) модуль равен 4.');
    }
    if (tab<3) {
      const q = Math.floor(s/t), r = s-t*q;
      const groups = Array.from({length:Math.max(q,0)},()=>`<span>${'●'.repeat(t)}</span>`).join('');
      return discuss(heading('Разбираем',tab===1?'Сколько полных групп? Сколько останется?':'Почему div(−4, 3) не равен −1?')+
        grid(inputs(tab===1?[0,2,5,12,16,17,18,19]:[-10,-7,-6,-5,-4,-1,0,1],[2,3,4,5])+
          (tab===1?`<p>Распределите ${s} фишек по ${t} в группу.</p><div class="six-dots">${groups}<b>${'●'.repeat(r)}</b></div>`:
            `<p>Найдите соседние числа, кратные ${t}. Возьмите левое.</p><p class="six-big">${q*t} ≤ ${s} &lt; ${(q+1)*t}</p>`),
          `<p class="six-big">${s} = ${t} · ${q<0?'('+q+')':q} + ${r}</p>`+
          table(['Функция','Значение'],[[`div(${s}, ${t})`,q],[`mod(${s}, ${t})`,r]])+
          '<p>Остаток не меньше нуля и меньше делителя.</p>'),
        tab===1?'Если s = 2 и t = 3, полной группы нет. Частное равно 0, остаток равен 2.':
        'При частном −1 остаток получился бы −1. Берём −2, тогда −4 = 3 · (−2) + 2.');
    }
    const checks = [['s > 6',s>6],['t < 5',t<5],['И',s>6&&t<5],[`${s} + ${t} = 10`,s+t===10],['ИЛИ',(s>6&&t<5)||s+t===10]];
    return discuss(heading('Вместе','Может ли сумма изменить результат?')+
      grid(program('(s > 6 и t < 5) или s + t = 10'),
        inputs([1,5,6,7,8],[1,2,4,5,7])+
        table(['Проверка','Результат'],checks.map(([test,ok],i)=>[safe(test),step>i?(i===4?badge(ok):sign(ok)):'?']))+
        row(btn('Шаг','step',step===5?'disabled':'')+btn('Назад','prev',step?'':'disabled'))),
      'Для (5; 5) оба сравнения в скобках ложны. Сумма равна 10, поэтому ИЛИ даёт ДА.');
  }


  // У повтора одна координата на оси, но отдельные запуски в ряду выше.
  function axis(values,A) {
    const pos = n => 4 + (n+13)*92/26;
    const marks = [...new Set(values)].map(n=>
      `<span class="six-${n>A?'yes':'no'}" style="left:${pos(n)}%">${n}</span>`).join('');
    return `<div class="six-threshold" aria-label="Граница A = ${A}">
      <b style="left:${pos(A)}%">A</b>${marks}</div>`;
  }

  function parameterDemo(state, tab) {
    const {A,op,step} = state;
    const min = tab ? -13 : 0, max = 13;
    const slider = `<label class="six-range">A = ${A}<input type="range" min="${min}" max="${max}" value="${A}" aria-label="Общий параметр A"></label>`+
      row(btn('−1','less',A===min?'disabled':'')+btn('+1','more',A===max?'disabled':'')+btn('Сначала','reset'));
    const sortedTiles = values => `<div class="six-sorted">${values.map(x=>`<span class="six-${x>A?'yes':'no'}">${x}<small>${yn(x>A)}</small></span>`).join('')}</div>`;
    if (tab===0) return discuss(heading('Разбираем','Как получить ровно два ДА?')+
      grid(program('s > A'), '<p>Значения s – 2, 5, 8, 11. Измените A сразу для четырёх запусков.</p>'+
        slider+sortedTiles([2,5,8,11])+'<p>Запишите все подходящие целые A.</p>'),
      'При A = 5 остаются 8 и 11. При A = 8 остаётся только 11. Для двух ДА подходят 5, 6 и 7.');
    const fixed = s => op ? s>10 : s<=10;
    const results = runs.map(([s,t])=>fixed(s)?Boolean(op):t>A);
    const yes = results.filter(Boolean).length;
    const condition = `s > 10 ${op?'или':'и'} t > A`;
    const counters = `<p class="six-count"><b class="six-yes">ДА　${yes}</b><b class="six-no">НЕТ　${runs.length-yes}</b></p>`;
    if (tab===1) return heading('Вместе','Какие строки не зависят от A?')+
      grid(program(condition)+slider,
        choices('op',['И','ИЛИ'],op)+table(['s','t','Вывод','Причина'],runs.map(([s,t],i)=>
          [s,t,badge(results[i])+(fixed(s)?' всегда':''),fixed(s)?(op?'s &gt; 10':'s ≤ 10'):`${t} &gt; ${A}`]))+counters);
    if (tab===2) {
      const values = runs.filter(([s])=>!fixed(s)).map(([,t])=>t).sort((a,b)=>a-b);
      return discuss(heading('Вместе',op?'Как получить ровно три НЕТ?':'Как получить ровно одно ДА?')+
        choices('op',['И','ИЛИ'],op)+
        `<p>${safe(condition)}　${op?'Два ДА уже есть.':'Семь НЕТ уже есть.'} Для остальных проверьте t &gt; A.</p>`+
        sortedTiles(values)+axis(values,A)+grid(slider,counters+(op?'<p>Проверьте A = 11 и A = 12. Сколько строк меняется?</p>':'<p>Проверьте A = 1 и A = 2. Сколько строк меняется?</p>')),
        op?'При A = 11 обе строки с t = 12 ещё дают ДА. При A = 12 обе переходят в НЕТ. Промежуточного результата нет.':
        'При И остаются только 2 и 12. Для одного ДА подходит 2 ≤ A < 12.');
    }
    if (tab===4) {
      const variants = [
        ['t = A', t=>t===A, 'При каком A получим два ДА?', 'Два раза встречается только 5. При A = 5 получаем два ДА.'],
        ['s < A + 1', s=>s<A+1, 'При каком A впервые получим три ДА?', 'При A = 5 сравниваем с 6. Подходят 2, 5 и 5.'],
        ['t + 2 > A', t=>t+2>A, 'Какие числа нужно сравнить с A?', 'Прибавьте 2 к каждому числу. Получатся 4, 7, 7 и 10.']
      ];
      const [test,ok,prompt,example] = variants[op];
      const values = [2,5,5,8];
      const rows = values.map(x=>[x, safe([x+' = '+A,x+' < '+(A+1),(x+2)+' > '+A][op]),badge(ok(x))]);
      return discuss(heading('Вместе',prompt)+choices('op',['Равенство','A + 1','t + 2'],op)+
        grid('<p>Условие <b>'+safe(test)+'</b></p>'+slider,
          table([test[0],'Сравнение','Вывод'],rows)+
          '<p class="six-count">Ответов ДА – '+values.filter(ok).length+'</p>'),example);
    }
    const stages = [
      'При ИЛИ запуски с s = 11 всегда дают ДА. Для НЕТ нужно t ≤ A.',
      'Оставшиеся t по возрастанию – −12, 2, 5, 10, 11, 12, 12.',
      'Нужно включить третье число 5 и оставить за границей четвёртое число 10.',
      '5 ≤ A < 10. Минимум 5, максимум 9. Количество равно 9 − 5 + 1 = 5. Проверьте A = 4 и A = 10.'
    ];
    return heading('Вместе','Найдите минимум, максимум и количество целых A.')+
      grid(program(condition)+'<p>Нужно три НЕТ. Используйте те же девять пар.</p>',
        `<p>${pairList(runs)}</p>`+stages.slice(0,step).map(x=>`<p>${safe(x)}</p>`).join('')+
        row(btn('Шаг','step',step===4?'disabled':'')+btn('Назад','prev',step?'':'disabled')+btn('Сначала','reset')));
  }

  function initial(unit,tab) {
    const [s,t] = unit===1 ? [[1,3],[17,3],[-4,3],[5,5]][tab] : [11,5];
    return {s,t,op:(unit===0 && tab===0) || tab===4 ? 0:1,A:tab===4?5:tab?10:4,step:0,revealed:new Set()};
  }

  function quiz(unit,state) {
    const {tasks,notes} = units[unit];
    const {answers,current} = state;
    const q = tasks[current], answer = answers[current];
    const done = answers.every(a=>a.solved);
    const group = (title,first,end) => `<div class="sl-row"><b>${title}</b>${tasks.slice(first,end).map((_,i)=>{
      const n = first+i;
      return btn((i+1)+(answers[n].solved?' ✓':''),'q:'+n,selected(n===current));
    }).join('')}</div>`;
    const nums = unit===3 ? group('Практика',0,tasks.length) :
      group('Теория',0,2)+group('Практика',2,tasks.length);
    const practice = Boolean(q.condition);
    const notebook = notes.length && practice ? `<details class="lesson-notes"><summary>Весь конспект для тетради</summary>${notes.map(n=>`<p>${n}</p>`).join('')}</details>`:'';
    const disabled = answer.solved?'disabled':'';
    const fields = q.choices ? q.choices.map(c=>`<label><input type="radio" name="value" value="${c}" ${disabled} ${answer.value===c?'checked':''}>${c}</label>`).join('') :
      `<label>Ответ <input name="value" type="number" step="1" autocomplete="off" value="${safe(answer.value)}" ${disabled}></label>`;
    const result = done ? `<p>С первой попытки – ${answers.filter(a=>a.tries===1).length} из ${tasks.length}.</p>`+btn('Пройти ещё раз','retry') : btn('Дальше','next');
    const form = `<div>${practice?`<p>Пары (s; t)<br>${pairList(q.pairs)}</p>`:''}
      ${q.condition?.includes('A')?'<p>Значение A одинаково для всех запусков.</p>':''}
      <form novalidate>${row(fields)}<p role="status">${safe(answer.feedback)}</p>
      ${row((answer.solved?'':'<button type="submit">Проверить</button>')+result)}</form></div>`;
    return `<div class="six-numbers">${nums}</div>${notebook}`+
      heading('Самостоятельно',safe(q.text))+
      (practice ? grid(program(q.condition),form) + '<p>Решите в тетради. На сайте введите только целое число.</p>' : form);
  }

  function mount(main,unit) {
    const root = main.querySelector('.six-course'), panel = root.querySelector('section');
    const {tabs,notes,tasks} = units[unit];
    const fresh = () => tasks.map(()=>({value:'',tries:0,solved:false,feedback:''}));
    const state = {current:0, answers:fresh()};
    const labs = notes.map((_,i)=>initial(unit,i));
    let tab = 0;
    function render(focus) {
      root.querySelectorAll('.sl-tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',i===tab));
      if (labs[tab]) {
        const demo = [logicDemo,mathDemo,parameterDemo][unit];
        panel.innerHTML = demo(labs[tab],tab) +
          `<aside><strong>В тетрадь</strong>${notes[tab]}</aside>` + btn(tabs[tab+1]+' →','tab:'+(tab+1));
      } else panel.innerHTML = quiz(unit,state);
      if (focus) panel.querySelector(focus)?.focus({preventScroll:true});
    }
    panel.oninput = e => {
      if (e.target.name==='value') state.answers[state.current].value=e.target.value;
      if (e.target.type==='range') {
        labs[tab].A = Number(e.target.value);
        // Keep the thumb mounted during a drag.
        const holder = document.createElement('div');
        holder.innerHTML = parameterDemo(labs[tab],tab);
        for (const selector of ['table','.six-count','.six-sorted','.six-threshold']) {
          panel.querySelector(selector)?.replaceWith(holder.querySelector(selector));
        }
        panel.querySelector('.six-range').firstChild.data = 'A = '+labs[tab].A;
        for (const action of ['less','more']) {
          const key = `[data-six="${action}"]`;
          panel.querySelector(key).disabled = holder.querySelector(key).disabled;
        }
      }
    };
    panel.onchange = e => {
      const name = e.target.dataset.pick;
      if (!name) return;
      labs[tab][name]=Number(e.target.value);
      labs[tab].step=0;
      render(`[data-pick="${name}"]`);
    };
    panel.onsubmit = e => {
      e.preventDefault();
      const a=state.answers[state.current], q=tasks[state.current];
      if (a.solved) return;
      if (!a.value || (!q.choices && !Number.isInteger(Number(a.value)))) {
        a.feedback=q.choices?'Выберите ответ.':'Введите целое число.';
      } else {
        a.tries++;
        a.solved = q.choices ? a.value===q.answer : Number(a.value)===q.answer;
        a.feedback = a.solved ? 'Верно. '+q.reason : q.hint;
      }
      render(a.solved?'[data-six="next"]':'[name=value]');
    };
    root.onclick = e => {
      const control = e.target.closest('[data-six]');
      if (!control) return;
      const [action,index] = control.dataset.six.split(':');
      const n = Number(index), lab = labs[tab];
      switch(action) {
        case 'tab': tab=n; break;
        case 'reset': labs[tab]=initial(unit,tab); break;
        case 'step': lab.step++; break;
        case 'prev': lab.step--; break;
        case 'more': lab.A++; break;
        case 'less': lab.A--; break;
        case 'op': lab.op=n; break;
        case 'hide': lab.revealed.clear(); break;
        case 'reveal':
          if (lab.revealed.has(n)) lab.revealed.delete(n);
          else lab.revealed.add(n);
          break;
        case 'q': state.current=n; break;
        case 'next':
          for (let i=1;i<=tasks.length;i++) {
            const j=(state.current+i)%tasks.length;
            if (!state.answers[j].solved) {state.current=j; break;}
          }
          break;
        case 'retry': state.current=0; state.answers=fresh(); break;
      }
      render(`[data-six="${control.dataset.six}"]`);
      if (['tab','next','q','retry'].includes(action)) root.scrollIntoView({block:'start'});
    };
    render();
  }

  const nextLink = i => `<a href="#${lessons[i+1].route}">${lessons[i+1].title} →</a>`;
  const lessons = [ogeSix,...units.map(({slug,title,glyph,tabs},i)=>{
    const route = '/class/9/lessons/oge6-'+slug;
    const label = i===3?'ОГЭ № 6':'Урок '+(i+2);
    return {route,title,mount:main=>mount(main,i),
      card:()=>`<a class="sl-card o6-card" href="#${route}">
        <svg class="sl-logo" viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" rx="18" fill="#9ad7ff"/>
        <rect x="10" y="12" width="60" height="54" rx="9" fill="#203c60"/>
        <text x="40" y="50" text-anchor="middle" fill="#ffda91" font-size="32" font-weight="bold">${glyph}</text></svg>
        <strong>${label} – ${title}</strong>${icon('arrow')}</a>`,
      page:()=>crumb([['9 класс','#/class/9'],['Разработка алгоритмов и программ',back],[label]])+
        `<div class="sl o6 six-course" data-lesson><h1>${title}</h1>
        ${tabs.length?`<nav class="sl-tabs" aria-label="Темы урока">${tabs.map((t,j)=>btn(t,'tab:'+j)).join('')}</nav>`:''}
        <section></section><div class="sl-row o6-foot"><a href="${back}">К урокам темы</a>
        <a href="${bank}">Банк № 6</a>${i===3?'':nextLink(i+1)}</div></div>`
    };
  })];
  return {lessons,nextLink};
})();
