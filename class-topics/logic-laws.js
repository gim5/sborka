const lawsLesson = (() => {
  const title='Законы алгебры логики', route='/class/10/lessons/logic-laws';
  const labels=['Равносильность','Импликация и её отрицание','Совпадение и различие','Базовые операции','Константы и повторение','Отрицание на диаграмме','Законы де Моргана','Распределительные законы','Поглощение','Склеивание','Два пути упрощения','Вложенная импликация','Короткий путь','Самостоятельная практика','Домашнее задание'];
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span><svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><circle cx="29" cy="40" r="22"/><circle cx="51" cy="40" r="22"/><path d="M40 21a22 22 0 0 1 0 38 22 22 0 0 1 0-38" fill="currentColor"/></svg></span><strong>${title}</strong>${icon('arrow')}</a>`;
  const math=logicLesson.notation;
  const box=x=>'<div class="formula">'+math(x)+'</div>';
  const pair=(a,b)=>'<div class="pair"><div>'+a+'</div><div>'+b+'</div></div>';
  const list=items=>'<ol>'+items.map(x=>'<li>'+math(x)+'</li>').join('')+'</ol>';
  const rules=[
    ['Импликация','A → B = ~A + B','~(A → B) = A·~B'],
    ['Эквивалентность','A ↔ B = A·B + ~A·~B'],
    ['Исключающее ИЛИ','A ⊕ B = ~A·B + A·~B'],
    ['Константы','A·1 = A　 A·0 = 0','A + 0 = A　 A + 1 = 1'],
    ['Повторение','A·A = A','A + A = A'],
    ['Дополнение','A·~A = 0','A + ~A = 1'],
    ['Двойное отрицание','~~A = A'],
    ['Переместительный','A·B = B·A','A + B = B + A'],
    ['Сочетательный','(A·B)·C = A·(B·C)','(A + B) + C = A + (B + C)'],
    ['Де Моргана','~(A + B) = ~A·~B','~(A·B) = ~A + ~B'],
    ['Распределительный','A·(B + C) = A·B + A·C','A + B·C = (A + B)·(A + C)'],
    ['Поглощение','A + A·B = A','A·(A + B) = A'],
    ['Склеивание','A·B + A·~B = A','(A + B)·(A + ~B) = A']
  ];
  const guide=ids=>ids.map(i=>'<div class="lawRule"><b>'+rules[i][0]+'</b>'+rules[i].slice(1).map(x=>'<div>'+math(x)+'</div>').join('')+'</div>').join('');
  const styles=`
  #logic10 .laws{line-height:1.55}
  #logic10 .laws .formula{font-size:clamp(22px,2.1vw,32px);line-height:1.85;margin:14px 0}
  #logic10 .laws li{margin:12px 0;padding-left:4px}
  #logic10 .laws :is(ol,ul){padding-left:1.45em}
  #logic10 .lawRule{padding:10px 0;border-bottom:1px solid var(--edge);font:1.18em/1.75 Georgia,serif}
  #logic10 .lawRule b{display:block;color:#ffca91;font:600 16px/1.6 system-ui}
  #logic10 .laws th,#logic10 .laws td{padding:7px 3px}
  #logic10 .laws .work{max-width:970px;margin:auto}
  #logic10 .laws .rowPick{width:100%;justify-content:center}
  #logic10 .laws .mathEntry{min-height:64px;display:flex;align-items:center;padding:8px 16px;font:1.3em/1.7 Georgia;border:1px solid #687386;border-radius:12px;overflow-wrap:anywhere;cursor:text}
  #logic10 .laws .mathEntry:focus{border-color:#ffca91}
  #logic10 .laws .keys{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
  #logic10 .laws .keys button{min-width:44px;background:#303846;justify-content:center;border-radius:9px}
  #logic10 .laws .keys button:hover{background:#485367}
  #logic10 .laws .muted{color:#c4cbd7;font-size:.92em}
  #logic10 .laws .venn{display:block;width:100%;max-width:450px;margin:auto}
  #logic10 .laws .venn [role=button]{cursor:pointer}
  #logic10 .laws .venn [role=button]:focus-visible{stroke:#fff;stroke-width:4;outline:none}
  #logic10 .laws .venn text{pointer-events:none;font:600 21px system-ui}
  #logic10 .laws .line{padding:8px 0;border-bottom:1px solid var(--edge);font:1.18em/1.75 Georgia}
  #logic10 .laws .line:last-child{color:#a7f4ce}
  #logic10 .laws .line span.reason{display:block;color:#c3cada;font:15px/1.55 system-ui}
  #logic10 .laws .logicx-bar,#logic10 .expr .logicx-bar{max-width:100%}
  #logic10 .laws [role=status]:empty{display:none}
  #logic10 dialog .lawRule{font-size:18px}
  #logic10 dialog summary{min-height:44px}
  @media(max-width:600px){
    #logic10 .laws .formula{padding:10px;font-size:20px}
    #logic10 .laws .line,#logic10 .laws .lawRule{font-size:18px}
    #logic10 .laws table{font-size:16px}
  }`;
  const page=()=>logicLesson.shell(title,labels,i=>i<4?0:i<7?2:i<10?3:4,'<style>'+styles+'</style><div class="laws"></div>');
  const inputs=['00','01','10','11'];
  function table(cols,values,select=false){
    return '<table><thead><tr>'+['A','B',...cols].map(x=>'<th>'+math(x)+'</th>').join('')+'</tr></thead><tbody>'+inputs.map((r,j)=>
      '<tr>'+[...r,...values.map(v=>v[j])].map((x,k)=>'<td>'+(select&&k===2?`<button class="rowPick" data-pick="${j}" aria-label="Набор ${r}" aria-pressed="false">${x}</button>`:x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  }
  // The four disjoint regions share the same order as the input rows.
  function venn(mask,interactive=false){
    const lens='M200 43.39746 A100 100 0 0 0 200 216.60254 A100 100 0 0 0 200 43.39746Z';
    const paths=['M3 3H397V257H3Z M200 43.39746 A100 100 0 1 0 200 216.60254 A100 100 0 1 0 200 43.39746Z',
      'M200 43.39746 A100 100 0 1 1 200 216.60254 A100 100 0 0 0 200 43.39746Z',
      'M200 43.39746 A100 100 0 1 0 200 216.60254 A100 100 0 0 1 200 43.39746Z',lens];
    return `<svg class="venn" viewBox="0 0 400 260" role="group" aria-label="Области A и B"><rect x="3" y="3" width="394" height="254" rx="8" fill="#222935"/>
      ${paths.map((d,i)=>`<path fill-rule="evenodd" d="${d}" fill="${mask[i]==='1'?'#ffca91':'#242d3b'}" stroke="#90a5bb" stroke-width="2" ${interactive?`role="button" tabindex="0" data-region="${i}" aria-label="Область ${inputs[i]}" aria-pressed="${mask[i]==='1'}"`:''}/>`).join('')}
      ${[30,294,106,200].map((x,i)=>`<text text-anchor="middle" x="${x}" y="${i?138:33}" fill="${mask[i]==='1'?'#302012':'#eef4ff'}">${inputs[i]}</text>`).join('')}
      <text x="89" y="30" fill="#ffc185" stroke="#242d3b" stroke-width="3" paint-order="stroke">A</text><text x="294" y="30" fill="#b9ddff" stroke="#242d3b" stroke-width="3" paint-order="stroke">B</text></svg>`;
  }
  // Parse only constants, A–C and the three basic operations. Each bit is one row.
  function evaluate(s){
    let pos=0;
    function atom(){
      const t=s[pos++];
      if(t==='~')return 255^atom();
      if(t==='('){
        const value=sum();
        if(s[pos++]!==')')throw Error('Закройте скобку.');
        return value;
      }
      if(!['A','B','C','0','1'].includes(t))throw Error('Нужна переменная или константа.');
      return {A:15,B:51,C:85,0:0,1:255}[t];
    }
    function product(){
      let v=atom();
      while(s[pos]==='·'){pos++;v&=atom();}
      return v;
    }
    function sum(){
      let v=product();
      while(s[pos]==='+'){pos++;v|=product();}
      return v;
    }
    const value=sum();
    if(pos!==s.length)throw Error('Проверьте знаки действий и скобки.');
    return value.toString(2).padStart(8,'0');
  }
  const bank={

    '1.1':['A·B·~A·B + B','B','00110011'],
    '1.2':['(A + B)·(~A + ~B)','A·~B + ~A·B','00111100'],
    '1.3':['A + A·B + A·C','A','00001111'],
    '1.4':['A + ~A·B + ~A·C','A + B + C','01111111'],
    '1.5':['A·(A + B + C)','A','00001111'],
    '1.6':['A·B + ~B + ~A·B','1','11111111'],
    '1.7':['(~A + B)·~C·(C + A·~B)','0','00000000'],
    '1.8':['~A·~C + A·B + ~A·C + A·~B','1','11111111'],
    '1.9':['A·(~B·C + B·C) + A·(B·~C + ~B·C)','A·(B + C)','00000111'],
    '2.1':['A·~(~B + C)','A·B·~C','00000010'],
    '2.2':['~(A + ~B) + ~(A + B) + A·B','~A + B','11110011'],
    '2.3':['A + ~(A + B) + ~A·B','1','11111111'],
    '2.4':['~(A + ~B + ~C)','~A·B·C','00010000'],
    '2.5':['~(A + B)·A·~B','0','00000000'],
    '2.6':['A + ~(B·~C) + ~(~A + B + ~C)','A + ~B + C','11011111'],
    '2.7':['(A + B + C)·~(~A·B) + C','A + C','01011111'],
    '2.8':['A·~(C + ~B) + ~(~A + B)·C + A·C','A·(B + C)','00000111'],
    '2.9':['(A + B)·(~A + B)·(~A + ~B)','~A·B','00110000'],
    '3.1':['~(A → C)·C','0','00000000'],
    '3.2':['~(~A → ~B) + ~(~A → B) + A·B','~A + B','11110011'],
    '3.3':['A + ~(~A → B) + ~(A + ~B)','1','11111111'],
    '3.4':['~(~A → (B → ~C))','~A·B·C','00010000'],
    '3.5':['~(~A → B)·~(A → B)','0','00000000'],
    '3.6':['A + ~(B·~C) + ~(A → ~(~B·C))','A + ~B + C','11011111'],
  };
  const read=html=>({html});
  const proof=(expr,lines)=>lines.map((_,i)=>({
    html:'<div class="work">'+box(expr)+lines.slice(0,i+1).map(([v,r])=>'<div class="line">= '+math(v)+'<span class="reason">'+r+'</span></div>').join('')+'</div>',
    action:i<lines.length-1?'Следующий шаг':null
  }));
  function exercise(id,hint='',prompt='Упростите выражение. Запишите преобразования в тетради.'){
    const [formula,answer,vector]=bank[id];
    return {html:'<div class="work"><p>'+prompt+'</p>'+box(formula)+'</div>',formula,answer,vector,hint};
  }
  const drill=(prompt,formula,answer)=>({html:'<p>'+prompt+'</p>'+box(formula),formula,answer,vector:evaluate(answer)});
  const choice=(formula,prompt,options,correct,feedback)=>({
    html:box(formula)+'<p>'+prompt+'</p>'+options.map((v,i)=>`<label><input type="radio" name="law" value="${i}">${math(v)}</label>`).join(''),correct,feedback
  });
  const units=[
    [
      read(pair('<p>Два выражения <b>равносильны</b>, если их значения совпадают на каждом наборе переменных.</p>'+box('A → B = ~A + B')+'<p>Сравните столбцы. Чему равна эквивалентность двух частей во всех четырёх строках?</p>',table(['A → B','~A + B','↔'],['1101','1101','1111']))),
      {pick:true,html:pair('<p>Для опровержения равенства достаточно одного контрпримера.</p>'+box('A → B = A + ~B')+'<p>Выберите строку, в которой значения различаются.</p>',table(['A → B','A + ~B'],['1101','1011'],true))}
    ],
    [
      read(pair('<p>A – команда выиграла. B – тренер угостил всех пиццей.</p><p>«Если команда выиграла, то тренер угостил всех пиццей» ложно только при A = 1 и B = 0.</p>'+guide([0]),table(['A → B','~(A → B)'],['1101','0010']))),
      choice('~(A → B)','Как сформулировать отрицание?', ['Команда проиграла, и тренер купил пиццу.','Команда выиграла, а угощения не было.','Команда проиграла или тренер купил пиццу.'],1,'Найдите единственную строку, где импликация ложна.'),
      drill('Замените импликацию операциями НЕ и ИЛИ.','B → ~C','~B+~C'),
      drill('Замените импликацию и снимите двойное отрицание.','~A → B','A+B')
    ],
    [
      read(pair('<p>Для эквивалентности нужны совпадающие значения. Для исключающего ИЛИ – разные.</p><p>Каждому подходящему набору соответствует произведение. Объединяем произведения операцией ИЛИ.</p>'+guide([1,2]),table(['A ↔ B','A ⊕ B'],['1001','0110']))),
      drill('Выразите через НЕ, И, ИЛИ. Какую операцию вы получили?','A ↔ ~B','A·~B+~A·B')
    ],
    [
      read('<p>При замене операции сначала выделите её аргументы. Сохраните границы каждого из них.</p>'+box('(A → B)·C = (~A + B)·C')+'<p>Без скобок при A = B = C = 0 получилось бы 1 вместо 0.</p>'),
      drill('Начните с внутренней импликации.','A → (B → C)','~A+~B+C'),
      drill('Замените импликацию. Что является её основанием?','(A·B) → C','~(A·B)+C'),
      drill('Запишите через базовые операции.','~A ⊕ B','A·B+~A·~B')
    ],
    [
      {bit:true,html:pair(guide([3,4,5,6]),'<p>Измените A и сравните результаты.</p><div data-live></div>')},
      read('<p>Запишите шесть результатов в одну строку.</p>'+list(['(A + 0)·1','B + B + 0','C·~C + A','(B + ~B)·C','~~(A + B)','(A + B)·~(A + B)'])+'<details><summary>Сверить результаты</summary>'+math('A, B, A, C, A + B, 0')+'</details>'),
      exercise('1.1','Поставьте рядом A и его отрицание.')
    ],
    [
      read(pair('<p>Прямоугольник содержит все четыре набора. В левом круге A = 1, в правом B = 1.</p><p>Закрашена область, где истинно хотя бы одно высказывание.</p>'+box('A + B'),venn('0111'))),
      {mask:'1000',html:'<p>Закрасьте всё, что осталось за пределами объединения. Нажмите на нужные области.</p>'+box('~(A + B)')},
      read(pair(box('~A')+venn('1100'),box('~B')+venn('1010'))+'<p>Найдите область, закрашенную на обоих рисунках. Ей соответствует произведение отрицаний.</p>'),
      read(pair(box('~(A + B)')+venn('1000'),box('~A·~B')+venn('1000'))+'<p>На обеих диаграммах осталась только строка 00. Оба высказывания ложны.</p>'),
      {mask:'1110',html:'<p>Закрасьте все области, где неверно, что A и B истинны одновременно.</p>'+box('~(A·B)')},
      read(pair(box('~(A·B)')+venn('1110'),box('~A + ~B')+venn('1110'))+'<p>Остались все наборы, кроме 11. Достаточно ложности хотя бы одной части.</p>'),
      choice('~(A·B)','Выберите отрицание фразы «Винни-Пух любит мёд, и дверь в дом открыта».',['Винни-Пух не любит мёд, и дверь не открыта.','Винни-Пух любит мёд или дверь открыта.','Винни-Пух не любит мёд или дверь не открыта.'],2,'Проверьте случай, когда мёд он любит, но дверь закрыта.')
    ],
    [
      read(guide([9])+'<p>Меняем И на ИЛИ или ИЛИ на И и отрицаем каждую часть. Отдельно снимаем двойные отрицания.</p>'),
      choice(bank['2.1'][0],'Какой шаг раскрывает общую инверсию?', ['A·(~~B + ~C)','A·~~B·~C','~A·B·~C'],1,'Общая черта относится к сумме в скобках. Внешний множитель A остаётся на месте.'),
      ...proof(bank['2.1'][0],[['A·~~B·~C','Закон де Моргана'],['A·B·~C','Двойное отрицание']]),
      choice(bank['2.1'][0],'Выберите итоговую запись.',['A·~B·~C','A·B·C','A·B·~C','~A·B·C'],2,'Проверьте набор 110.'),
      exercise('2.4','Отрицание относится ко всем трём слагаемым.'),
      exercise('2.5','После раскрытия найдите противоположные множители.'),
      choice('~A + ~B + ~C','Выберите запись с одной общей инверсией.',['~(A·B·C)','~(A + B + C)','A·B·C'],0,'Прочтите закон де Моргана справа налево.')
    ],
    [
      read(pair(guide([7,8]),guide([10])+'<p>Проверьте вторую формулу. При A = 0 обе части дают B·C, при A = 1 обе равны 1.</p>')),
      read('<p>Вынесите общую часть за скобки в тетради.</p>'+list(['(P + Q)·(P + R)','X·Y + Z·X'])+'<details><summary>Сверить</summary>'+list(['P + Q·R','X·(Y + Z)'])+'</details>'),
      choice('A + B·C = (A + B)·C','Какой набор ABC опровергает равенство?',['000','111','100'],2,'Сравните обе части при C = 0.')
    ],
    [
      read(pair('<p><b>Поглощение</b>　Каждый набор, на котором истинно A·B, уже учтён в A.</p>'+guide([11])+box('A + A·B = A·(1 + B) = A')+'<p>Пересечение уже входит в A. Добавление его к A не расширяет область.</p>',venn('0011'))),
      exercise('1.3','Примените поглощение два раза.'),
      exercise('1.5','Считайте сумму B + C одним выражением.'),
      choice(bank['1.4'][0],'Выберите верную группировку.', ['A + A·(B + C)','A + ~A·(B + C)','(A + ~A)·(B + C)'],1,'Общий множитель есть только у двух последних слагаемых.'),
      exercise('1.4','Используйте распределительный закон для суммы и произведения.'),
      ...proof(bank['1.4'][0],[['A + ~A·(B + C)','Общий множитель'],['(A + ~A)·(A + B + C)','Распределительный закон'],['A + B + C','Дополнение и умножение на 1']])
    ],
    [
      read('<p class="logicNote"><b>Склеивание</b>　Если два произведения различаются только знаком одной переменной, эта переменная исчезает. При любом её значении одна из двух частей сработает, когда общие множители равны 1.</p>'+guide([12])+box('M·X·~H + ~M·X·~H = (M + ~M)·X·~H = X·~H')+'<p>Меняется только M. Значение результата от M не зависит.</p>'),
      exercise('1.6','Объедините первое и третье слагаемые.'),
      choice(bank['1.8'][0],'Какие пары получится склеить?',['Первое со вторым, третье с четвёртым','Первое с четвёртым, второе с третьим','Первое с третьим, второе с четвёртым'],2,'Внутри пары должна измениться только одна позиция.'),
      exercise('1.8','Соберите две пары по A и его отрицанию.'),
      read(box('~A·(~C + C) + A·(B + ~B) = ~A + A = 1')+'<p>В каждой скобке переменная встречается вместе со своим отрицанием. Значение любой такой суммы равно 1.</p>'),
      read(box('A·~B + ~A·B = A ⊕ B')+'<p>Здесь изменились обе позиции. Склеивать эти слагаемые нельзя.</p>'+box('~A·B·~C + ~A·B·C = ~A·B')+'<p>Во второй сумме меняется только C. Сопоставьте слагаемые с наборами 010 и 011.</p>'),
      exercise('2.9','Склейте первые две скобки.')
    ],
    [
      choice('(B → A)·~(A + B)·(A → C)','С чего начнём?', ['Заменим обе импликации','Сократим B и A','Уберём отрицание суммы без замены знаков'],0,'Выразите стрелки через НЕ и ИЛИ.'),
      ...proof('(B → A)·~(A + B)·(A → C)',[['(~B + A)·~(A + B)·(~A + C)','Замена импликаций'],['(~B + A)·~A·~B·(~A + C)','Закон де Моргана'],['~B·(~B + A)·~A·(~A + C)','Перестановка множителей'],['~B·~A','Два поглощения']]),
      read('<p>Можно было раскрыть скобки иначе.</p>'+box('(~B + A)·~A = ~B·~A + A·~A = ~B·~A')+'<p>Повторный множитель и последняя скобка сокращаются. В каких строках итог равен 1?</p><details><summary>Сверить наборы</summary>000 и 001. Значение C не влияет на результат.</details>')
    ],
    [
      read('<p class="logicNote"><b>В тетрадь</b>　Сначала выделите основание P и следствие Q. В A → (B → C) всё выражение B → C играет роль Q. Перенос скобок может изменить результат.</p>'+box('~(P → Q) = ~(~P + Q) = P·~Q')+'<p>Сохраняем основание и отрицаем следствие.</p>'),
      exercise('3.1','После замены импликации найдите C и его отрицание.'),
      choice(bank['3.4'][0],'Выделите основание внешней импликации.', ['A','~A','B → ~C'],1,'Посмотрите на левую часть внешней стрелки.'),
      ...proof(bank['3.4'][0],[['~A·~(B → ~C)','Отрицание внешней импликации'],['~A·B·~~C','Отрицание внутренней импликации'],['~A·B·C','Двойное отрицание. Сравните с примером на три слагаемых.']]),
      exercise('3.5','После замены стрелок проверьте, нет ли противоположных множителей.')
    ],
    [
      ...proof(bank['2.2'][0],[['~A·B + ~A·~B + A·B','Де Морган и двойное отрицание'],['~A + A·B','Склеивание первой пары'],['~A + B','Распределение и дополнение']]),
      exercise('3.2','Найдите строку, которая уже встречалась в предыдущем решении.'),
      exercise('1.7','Начните с произведения двух последних множителей.')
    ],
    [
      {...exercise('1.2','','Раскройте скобки и уберите нулевые произведения. Запишите сумму двух произведений и назовите операцию.'),xor:true},
      exercise('2.3'),exercise('3.3'),
      read('<p>В первом примере получилось исключающее ИЛИ. Сравните два последних решения. В какой строке они стали одинаковыми?</p>'+box('A + ~A·~B + ~A·B')+'<p>Что изменится, если убрать последнее слагаемое? Проверьте набор 01.</p>'),
      read('<details><summary>Дополнительная пара</summary><p>Упростите разными способами и сравните результаты.</p>'+list([bank['1.9'][0],bank['2.8'][0]])+'<details><summary>Сверить</summary>'+box('A·(B + C)')+'</details></details><p>Назовите законы, которые позволили сократить выражения, не раскрывая все скобки.</p>')
    ],
    [
      read('<p>Упростите выражения в тетради. Запишите основания ключевых переходов.</p>'+list(['2.6','2.7','3.6'].map(id=>bank[id][0]))+'<p>В первом примере отметьте лишнее слагаемое. Во втором укажите переменную, от которой перестал зависеть результат. Сравните первый и третий ответы.</p>')
    ]
  ];

  function mount(main){
    const root=main.querySelector('#logic10'),get=s=>root.querySelector(s),all=s=>root.querySelectorAll(s);
    const area=get('.laws'),menu=get('dialog'),next=get('.primary'),back=get('#back');
    const storage='sborka.logic.laws.v1';
    let state={index:0,steps:{},attempts:{}};
    try{state=JSON.parse(logicLesson.drafts.getItem(storage))||state;}catch{}
    const save=()=>{try{logicLesson.drafts.setItem(storage,JSON.stringify(state));}catch{}};
    let item,attempt;
    function progress(){
      all('[data-jump]').forEach(b=>{
        const i=+b.dataset.jump;
        b.classList.toggle('visited',i in state.steps);
        b.classList.toggle('solved',units[i].every((u,k)=>state.attempts[i+'-'+k]?.done));
        if(i===state.index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      });
      logicLesson.position(get('.rail'),state.steps[state.index]+1,units[state.index].length);
    }
    function action(){
      const last=state.index===units.length-1;
      next.textContent=last?'К занятиям →':!attempt.done&&interactive()?'Проверить':item.action||'Далее →';
      back.disabled=!state.index&&!state.steps[0];
    }
    function interactive(){return item.pick||item.mask||item.vector||item.correct!==undefined;}
    function changed(){
      attempt.done=false;
      get('[role=status]').textContent='';
      save();action();progress();
    }
    function entry(){
      const value=String(attempt.value||'').replace(/[^ABC01~·+()]/g,'').slice(0,56);
      get('.mathEntry').innerHTML=value?math(value.endsWith('~')?value+'□':value):'<span class="muted">Введите формулу</span>';
    }
    function type(t){
      const value=String(attempt.value||'').replace(/[^ABC01~·+()]/g,'').slice(0,56);
      if(t==='⌫')attempt.value=value.slice(0,-1);
      else if(value.length<56&&'ABC01~·+()'.includes(t))attempt.value=value+t;
      else return;
      entry();changed();
    }
    function bind(){
      if(item.bit){
        const toggle=()=>{
          const a=attempt.bit||0;
          get('[data-live]').innerHTML=`<button data-bit aria-pressed="${!!a}">A = ${a}</button>`+box('A·0 = 0　 A + 0 = '+a)+box('A·1 = '+a+'　 A + 1 = 1');
          get('[data-bit]').onclick=()=>{attempt.bit=1-a;save();toggle();get('[data-bit]').focus();};
        };toggle();
      }
      if(item.pick){
        all('[data-pick]').forEach(b=>{
          b.setAttribute('aria-pressed',String(+b.dataset.pick===attempt.pick));
          const tr=b.closest('tr');
          tr.classList.toggle('active',+b.dataset.pick===attempt.pick);
          tr.style.cursor='pointer';tr.onclick=()=>{attempt.pick=+b.dataset.pick;changed();bind();};
        });
      }
      if(item.mask){
        const draw=()=>{
          attempt.mask=attempt.mask||'0000';
          get('[data-draw]').innerHTML=venn(attempt.mask,true);
          all('[data-region]').forEach(b=>{
            const j=+b.dataset.region;
            b.onclick=()=>{
              const bits=[...attempt.mask];bits[j]=bits[j]==='1'?'0':'1';attempt.mask=bits.join('');
              changed();draw();get('[data-region="'+j+'"]').focus({preventScroll:true});
            };
            b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();b.onclick();}};
          });
        };draw();
      }
      if(item.vector){
        entry();
        all('[data-type]').forEach(b=>b.onclick=()=>type(b.dataset.type));
        get('.mathEntry').onkeydown=e=>{
          const k=e.key.toUpperCase();
          if(e.key==='Enter'){e.preventDefault();next.click();return;}
          if(e.ctrlKey||e.altKey||e.metaKey||e.key==='Tab')return;
          const t=({'*':'·','!':'~','BACKSPACE':'⌫','А':'A','В':'B','С':'C'})[k]||k;
          if(t.length===1){e.preventDefault();type(t);}
        };
      }
      all('input[name=law]').forEach(el=>{
        el.checked=attempt.radio===+el.value;
        el.onchange=()=>{attempt.radio=+el.value;changed();};
      });
    }
    function check(){
      if(item.pick){
        if(attempt.pick==null)return 'Выберите строку в таблице.';
        if(![1,2].includes(attempt.pick))return 'В этой строке обе части равны 1. Найдите различие.';
      }
      if(item.mask){
        const j=[...item.mask].findIndex((v,k)=>v!==attempt.mask[k]);
        if(j>=0)return 'Сравните с набором '+inputs[j]+'. Вы выбрали '+attempt.mask[j]+', выражение даёт '+item.mask[j]+'.';
      }
      if(item.correct!==undefined&&attempt.radio!==item.correct)return attempt.radio==null?'Выберите один вариант.':item.feedback;
      if(item.vector){
        const v=attempt.value||'';
        if(!v)return 'Введите выражение.';
        if([...v].some(t=>'ABC'.includes(t)&&!item.formula.includes(t)))return 'Используйте только переменные из условия.';
        let actual;
        try{actual=evaluate(v);}catch(err){return err.message;}
        const j=[...actual].findIndex((t,k)=>item.vector[k]!==t);
        if(j>=0)return 'На наборе ABC = '+j.toString(2).padStart(3,'0')+' получилось '+actual[j]+' вместо '+item.vector[j]+'. '+(item.hint||'');
        if(item.xor){
          // A sum of two disjoint products. Ignore grouping and order, not the operators.
          const terms=v.replace(/[()]/g,'').split('+').map(part=>part.split('·').sort().join('·')).sort();
          if(terms.join('+')!=='A·~B+B·~A'||/~[(]/.test(v.replace(/~[(]([AB])[)]/g,'~$1')))
            return 'Функция та же. Раскройте скобки и оставьте два произведения с разными знаками у A и B.';
          if(attempt.operation!=='xor')return attempt.operation?'Сравните результаты на 00 и 11.':'Выберите название операции.';
          return '';
        }
        const size=x=>x.replace(/[^ABC]/g,'').length;
        if(size(v)>size(item.answer)||v.includes('~~')||v.replace(/[()]/g,'')===item.formula.replace(/[() ]/g,''))return 'Значение сохранено. Найдите ещё одно сокращение.';
      }
      return '';
    }
    function open(i,k=state.steps[i]||0){
      if(!units[i]?.[k])return;
      if(menu.open)menu.close();
      state.index=i;state.steps[i]=k;
      item=units[i][k];
      attempt=state.attempts[i+'-'+k]??={};
      const keys=['A','B','C','0','1','~','·','+','(',')','⌫'].filter(t=>!/[ABC]/.test(t)||item.formula?.includes(t));
      const pad=item.vector?'<div class="work"><div role="textbox" aria-label="Ответ. Инверсия – восклицательный знак, умножение – звёздочка" tabindex="0" class="mathEntry"></div><div class="keys">'+keys.map(t=>`<button data-type="${t}" aria-label="${t==='~'?'Инверсия':t==='⌫'?'Удалить последний символ':t}">${t==='~'?math('~□'):t}</button>`).join('')+'</div></div>':'';
      const operation=item.xor?'<label>Операция <select class="ui-field" data-operation><option value="">Выберите</option><option value="or">Дизъюнкция</option><option value="eq">Эквивалентность</option><option value="xor">Исключающее ИЛИ</option></select></label>':'';
      const proofEnd=units[i].findIndex((u,j)=>j>k&&u.action!=='Следующий шаг');
      const skip=item.action==='Следующий шаг'&&proofEnd>k+1?'<button data-proof>Все переходы</button>':'';
      area.innerHTML='<h1>'+labels[i]+'</h1>'+item.html+skip+(item.mask?'<div data-draw></div>':'')+pad+operation+'<div role="status" class="ok">'+(attempt.done&&interactive()?'Верно':'')+'</div>';
      if(operation){
        const select=get('[data-operation]');
        select.value=attempt.operation||'';
        select.onchange=()=>{attempt.operation=select.value;changed();};
      }
      if(skip)get('[data-proof]').onclick=()=>open(i,proofEnd);
      bind();progress();action();save();
      root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    back.onclick=()=>{
      const i=state.index,k=state.steps[i];
      if(k)open(i,k-1);else if(i)open(i-1,state.steps[i-1]??0);
    };
    next.onclick=()=>{
      if(interactive()&&!attempt.done){
        const error=check(),status=get('[role=status]');
        status.classList.toggle('ok',!error);
        status.textContent=error||'Верно';
        attempt.done=!error;
        const response=item.vector?attempt.value:item.pick?inputs[attempt.pick]:item.mask?Array.from(attempt.mask||[]).join(''):attempt.radio==null?'':String(attempt.radio+1);
        if(response)window.sborkaStudy?.record('quiz',title+' – '+labels[state.index]+' / '+(state.steps[state.index]+1),response+(item.xor?' '+(attempt.operation||''):''),attempt.done);
        action();progress();save();lessonUI.reveal(status);
        return;
      }
      const i=state.index,k=state.steps[i];
      attempt.done=true;save();
      if(k+1<units[i].length)open(i,k+1);
      else if(i+1<units.length)open(i+1);
      else location.hash='/class/10/lessons/logic';
    };
    get('[data-options]').innerHTML='<details><summary>Справочник законов</summary>'+guide(rules.map((_,i)=>i))+'</details><button data-reset>Начать заново</button>';
    get('[data-reset]').onclick=()=>{state={index:0,steps:{},attempts:{}};open(0);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>state.index,d=>d<0?back.click():next.click());
    open(state.index);
  }
  return {title,route,card,page,mount};
})();
