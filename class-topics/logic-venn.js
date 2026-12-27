const vennLesson=(()=>{
  const title='Множества и диаграммы Венна',route='/class/10/lessons/logic-venn';
  const card=()=>`<a class="sl-card ll-card" href="#${route}"><span><svg viewBox="0 0 80 80" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="3" aria-hidden="true"><circle cx="27" cy="30" r="22"/><circle cx="53" cy="30" r="22"/><circle cx="40" cy="51" r="22"/></svg></span><strong>${title}</strong>${icon('arrow')}</a>`;
  const math=logicLesson.notation;
  // Порядок областей совпадает с рисунком № 1 в practice/logic.js.
  const abc=['000','100','110','010','101','111','011','001'];
  const ab=['00','10','11','01'];
  const operations=[
    ['A ∩ B','A · B','В обоих множествах','3'],
    ['A ∪ B','A + B','Хотя бы в одном, включая общую часть','234'],
    ['~A','~A','Все элементы U вне A','14'],
    ['A ∖ B','A · ~B','В A, но не в B','2'],
    ['A △ B','A ⊕ B','Ровно в одном из двух','24']
  ];
  const paint=(name,text,mask,why,two=false)=>({name,text,mask,why,two,kind:'paint'});
  const read=(name,mask,choices,why)=>({name,mask,choices,why,kind:'read',text:'Выберите все выражения, задающие закрашенную часть.'});
  const number=(name,text,answer,hint,why)=>({name,text,answer,hint,why,kind:'number'});
  const cards=[
    {name:'Элемент и множество',text:'В прошлом занятии мы собирали все решения уравнения. Каждое решение – элемент этого множества.',
      lines:['U = {00, 01, 10, 11} – все наборы AB.','S = {01, 11} – решения B = 1.','01 ∈ S – набор принадлежит S.','{01} ⊆ S – каждый элемент множества {01} входит в S.'],
      note:'Пустое множество ∅ не содержит элементов. Например, у системы B = 0, B = 1 нет решений. ∅ ⊆ S.'},
    {name:'Границы дополнения',text:'Универсальное множество U содержит все рассматриваемые объекты. Пусть A = {2, 4}.',
      note:'Дополнение ~A = U ∖ A состоит из элементов U, которые не принадлежат A.',
      lines:['Если U = {1, 2, 3, 4}, то ~A = {1, 3}.','Если U = {1, 2, 3, 4, 5}, то ~A = {1, 3, 5}.','A ∪ ~A = U,   A ∩ ~A = ∅.']},
    {name:'Два круга и четыре строки',kind:'ops',two:true,text:'Прямоугольник – это U. Бит 1 означает принадлежность кругу. Например, 10 – внутри A и вне B. Выберите операцию и сравните рисунок со строками AB.'},
    paint('За пределами кругов','Закрасьте дополнение объединения ~(A ∪ B).','1','Оба бита равны 0. По закону де Моргана это ~A ∩ ~B.',true),
    paint('Разность множеств','Закрасьте B ∖ A.','4','Нужны B = 1 и A = 0.',true),
    {name:'От строки к области',kind:'map',text:'Три бита дают 2³ = 8 строк. Номер на рисунке – метка области. Например, № 5 соответствует 101. Нажмите на область или строку ABC.'},
    paint('Общее у A и B','Закрасьте A ∩ B. Принадлежность C не ограничена.','36','Строки 110 и 111 различаются только последним битом.'),
    paint('Ровно два множества','Закрасьте элементы, принадлежащие ровно двум из трёх множеств.','357','В строке нужны ровно две единицы. В центре их три.'),
    {name:'Две записи одной области',kind:'example',mask:'34',text:'Области 3 и 4 дают строки 110 и 010. Меняется только A.',
      lines:['A · B · ~C + ~A · B · ~C','(A + ~A) · B · ~C = B · ~C','На языке множеств получаем B ∖ C.']},
    read('Области 2 и 5','25',[['A · ~B','25'],['A · ~C','23'],['~(~A + B)','25'],['A · B','36']],'В обеих строках A = 1, B = 0. Бит C свободен.'),
    read('Области 7 и 8','78',[['B · C','67'],['~A · C','78'],['~(A + ~C)','78'],['A + C','235678']],'В обеих строках A = 0, C = 1. Бит B свободен.'),
    paint('Скобки и дополнение','Закрасьте ~A ∩ (B ∪ ~C).','147','Вне A остаются 1, 4, 7, 8. Условие в скобках исключает 8.'),
    {name:'Язык поисковых запросов',text:'В этих задачах множество – страницы, содержащие заданное слово. На одной странице могут встретиться оба слова.',
      lines:['кошки & собаки – оба слова, пересечение.','кошки | собаки – хотя бы одно слово, объединение.','|A ∩ B| ≤ |A| ≤ |A ∪ B|. Равенство возможно.'],
      note:'В запросе знак | обозначает ИЛИ. В записи |A| две черты обозначают число элементов. Штрих Шеффера здесь не используется.'},
    paint('Страницы с двумя условиями','A – принтеры, B – сканеры, C – продажа. Закрасьте результат запроса (принтеры | сканеры) & продажа.','567','Нужен C и хотя бы один из A, B.'),
    {name:'Почему вычитаем пересечение',kind:'example',two:true,mask:'3',values:['','50','50','150'],
      text:'A – огурцы, B – помидоры. Найдено 100 и 200 страниц соответственно, на 50 есть оба слова.',
      lines:['Только A даёт 100 − 50 = 50.','Только B даёт 200 − 50 = 150.','Вместе 50 + 50 + 150 = 250.'],
      note:'|A ∪ B| = |A| + |B| − |A ∩ B|. Общую часть учли дважды.'},
    {name:'Сколько страниц в каждой части',kind:'parts',two:true,text:'A – собаки (200), B – кошки (300). По запросу кошки | собаки найдено 450 страниц. Заполните три части диаграммы.',
      fields:['Только A','A ∩ B','Только B'],target:[150,50,250],totals:[[0,1,200,'A'],[1,2,300,'B']],
      why:'По запросу кошки & собаки получаем 200 + 300 − 450 = 50 страниц.'},
    number('Объединение результатов','Собаки – 200 страниц, кошки – 250, кошки & собаки – 50. Сколько страниц даст запрос кошки | собаки?',400,'Проверьте, сколько раз учтены страницы с обоими словами.','200 + 250 − 50 = 400.'),
    {name:'Поиск в двух системах',text:'Лабораторная работа позволяет сравнить результаты поиска по словам «яблоки» и «груши» в двух системах.',
      lines:['Сопоставьте число страниц для ИЛИ с расчётом через пересечение.','Объясните, почему оценка поисковика может отличаться от точного подсчёта по множествам.'],lab:true},
    {name:'Три круга и общий центр',kind:'coef',text:'Проследите, сколько раз учтён каждый элемент. Числа на рисунке – коэффициенты учёта.',
      steps:[['Сложить три размера','|A| + |B| + |C|','Центр посчитан трижды.'],
      ['Вычесть три пересечения','− |A ∩ B| − |A ∩ C| − |B ∩ C|','Центр вычли три раза. Теперь его вес равен нулю.'],
      ['Вернуть центр','+ |A ∩ B ∩ C|','Получили |A ∪ B ∪ C|. Каждая внутренняя область учтена один раз.']]},
    {name:'Когда центр пуст',kind:'parts',text:'A – собаки (200), B – кошки (250), C – лемуры (450). Известно |A ∪ B| = 450, |B ∩ C| = 40, |A ∩ C| = 50. Впишите численности по номерам областей.',
      fields:['2','3','4','5','6','7','8','Всего'],target:[150,0,210,50,0,40,360,810],
      totals:[[1,4,0,'A ∩ B'],[3,4,50,'A ∩ C'],[4,5,40,'B ∩ C'],[0,1,3,4,200,'A'],[1,2,4,5,250,'B'],[3,4,5,6,450,'C']],
      why:'200 + 250 = 450, поэтому A и B не пересекаются. Сумма семи частей даёт 810 страниц.'},
    number('Три поисковых слова','Собаки – 250, кошки – 200, лемуры – 500. Собаки & лемуры – 0, собаки & кошки – 20, кошки & лемуры – 10. Сколько страниц даст запрос кошки | собаки | лемуры?',920,'Может ли страница содержать все три слова, если собаки и лемуры не встретились вместе?','Тройное пересечение пусто. Получаем 250 + 200 + 500 − 20 − 10 = 920.'),
    {name:'Хватает ли данных',kind:'ambiguity',text:'В каждом из трёх множеств по 10 элементов, в каждом попарном пересечении по 3. Измените размер центра. Числа на рисунке – размеры частей.',
      note:'Попарные пересечения включают центр. Если его размер неизвестен, принимать его за ноль без доказательства нельзя.'},
    number('Общий результат без размера центра','Собаки – 50, кошки – 60, лемуры – 70. Собаки | кошки – 80, собаки | лемуры – 100, лемуры & (собаки | кошки) – 20. Сколько страниц даст запрос кошки & (собаки | лемуры)?',30,'Сравните лемуры & собаки с лемуры & (собаки | кошки). Первое множество входит во второе.','Лемуры & собаки дают 70 + 50 − 100 = 20. Значит, все страницы с кошками и лемурами уже содержат собак. Достаточно 60 + 50 − 80 = 30.'),
    {name:'Домашняя работа',text:'Выполните в тетради. Нумерация областей – как в «Практике» № 1.',kind:'example',mask:'',
      lines:['1) Для каждой пары областей 4 и 7, 5 и 6, 5 и 8 запишите по два равносильных логических выражения.',
      '2) Собаки – 120, кошки – 270, лемуры – 100. Кошки | собаки – 390, кошки & лемуры – 20, собаки & лемуры – 10. Сколько страниц даст запрос кошки | собаки | лемуры? Обоснуйте размер центра.',
      '3) Из чисел U = {0, 1, 2, 3, 4, 5, 6} отметьте на прямой те, для которых x > 2 и x ≤ 5.']}
  ];
  const css=`
  #logic10 .vl{font-size:clamp(17px,1.64vw,24px);line-height:1.36;max-width:1120px;margin:auto}
  #logic10 .vl h1{font-size:1.32em;line-height:1.2;margin:0 0 .45em}
  #logic10 .vl p{margin:.48em 0}
  #logic10 .vl .record,#logic10 .vl .fact{border-left:3px solid #78dfbb;background:#78dfbb0c;padding:.4em .72em}
  #logic10 .vl .fact{border-color:#93caff;background:#93caff0c}
  #logic10 .vl .pair{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:4%}
  #logic10 .vl .pair>*{min-width:0}
  #logic10 .vl svg{width:100%;display:block;max-height:49vh;margin:auto}
  #logic10 .vl svg text{font:bold 20px system-ui;fill:#fff;text-anchor:middle;pointer-events:none;paint-order:stroke;stroke:#1b202b;stroke-width:4px}
  #logic10 .vl svg[data-edit]{cursor:pointer;touch-action:manipulation}
  #logic10 .vl .options{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}
  #logic10 .vl .rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
  #logic10 .vl :is(button,input){font:inherit;min-height:44px;background:#232833;color:#fff;padding:5px 10px;border:1px solid #606b7b;border-radius:10px;min-width:0}
  #logic10 .vl button[aria-pressed=true]{color:#1a1e26;background:#ffca9e}
  #logic10 .vl :focus-visible{outline:3px solid #93caff;outline-offset:2px}
  #logic10 .vl label{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  #logic10 .vl input{width:4.7em;text-align:center;padding:4px}
  #logic10 .vl .parts{display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:10px}
  #logic10 .vl .parts label{justify-content:space-between}
  #logic10 .vl .parts input{width:3.9em}
  #logic10 .vl a,#logic10 .vl .accent{color:#ffcb9c}
  #logic10 .vl [role=status]{color:#ffccaa;margin-top:8px}
  #logic10 .vl .correct{color:#8deacf}
  @media(min-width:900px) and (max-height:820px){
    #logic10.deck article:has(.vl){padding:6px 0}
    #logic10 .vl{font-size:19px;line-height:1.28}
    #logic10 .vl p{margin:.35em 0}
  }
  @media(max-width:800px){
    #logic10 .vl .pair{display:flex;flex-direction:column;gap:8px;align-items:stretch}
    #logic10 .vl .info{display:contents}
    #logic10 .vl .intro{order:-2}
    #logic10 .vl .picture{order:-1}
    #logic10 .vl svg{max-width:390px;max-height:none}
    #logic10 .vl .rows button{padding-inline:3px;font-size:16px}
  }`;
  // The search lab is a separate activity after the three-set problems.
  const lab=cards.splice(cards.findIndex(c=>c.lab),1)[0];
  cards.splice(cards.length-1,0,lab);
  const page=()=>logicLesson.shell(title,cards.map(c=>c.name),i=>i<5?0:i<12?2:i<18?3:4,'<style>'+css+'</style><section class="vl"></section>');
  const geometry=two=>two?{
    circles:[[135,130],[245,130]],r:100,h:260,labels:[[65,32],[315,32]],points:[[28,222],[99,130],[190,130],[281,130]]
  }:{
    circles:[[130,116],[250,116],[190,216]],r:100,h:330,labels:[[45,36],[335,36],[294,298]],
    points:[[31,284],[92,99],[190,75],[288,99],[126,184],[190,150],[254,184],[190,258]]
  };
  function picture(two,mask,values,edit){
    const {circles,r,h,labels,points}=geometry(two);
    const rows=two?ab:abc;
    // Intersection of one inside/outside clip per bit gives disjoint regions.
    const defs=circles.map(([x,y],j)=>{
      const disk=`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
      return ['0','1'].map(bit=>`<clipPath id="vl${j}${bit}"><path clip-rule="evenodd" d="${bit==='0'?'M0 0H380V'+h+'H0Z':''}${disk}"/></clipPath>`).join('');
    }).join('');
    const fill=rows.map((bits,i)=>mask.includes(String(i+1))?[...bits].reduce((inside,b,j)=>`<g clip-path="url(#vl${j}${b})">${inside}</g>`,'<rect width="380" height="100%" fill="url(#vlStripe)"/>'):'').join('');
    const label=([x,y],s)=>`<text x="${x}" y="${y+7}">${s}</text>`;
    const desc=rows.map((row,i)=>row+' – '+(values?values[i]||'нет данных':'№ '+(i+1))+(mask.includes(String(i+1))?', выделено':'')).join('. ');
    return `<svg viewBox="0 0 380 ${h}" role="img" aria-label="${desc}" ${edit?'data-edit':''}>
      <defs>${defs}<pattern id="vlStripe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="10" height="10" fill="#99512e"/><path d="M0 0V10" stroke="#ffd19e" stroke-width="4"/></pattern></defs>
      <rect width="380" height="${h}" fill="#1b202b"/>${fill}
      <rect x="1" y="1" width="378" height="${h-2}" stroke="#8491a4" stroke-width="2" fill="none"/>
      ${circles.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${['#93caff','#d6bcff','#89ebc3'][i]}" stroke-width="3"/>${label(labels[i],'ABC'[i])}`).join('')}
      ${label([20,19],'U')}${points.map((p,i)=>label(p,values?values[i]:i+1)).join('')}</svg>`;
  }
  function mount(main){
    const root=main.querySelector('#logic10'),get=s=>root.querySelector(s);
    const area=get('.vl'),menu=get('dialog'),next=get('.primary'),back=get('#back');
    const storage='sborka.logic.venn.v1';
    let state={i:0,drafts:{}},c,d;
    try{state=JSON.parse(logicLesson.drafts.getItem(storage))||state;}catch{}
    const save=()=>{try{logicLesson.drafts.setItem(storage,JSON.stringify(state));}catch{}};
    const checked=()=>['read','paint','parts','number'].includes(c.kind);
    const button=(id,label,on)=>`<button data-v="${id}" aria-pressed="${on}">${on?'✓ ':''}${math(label)}</button>`;
    const options=(items,rows=false)=>'<div class="options'+(rows?' rows':'')+'">'+items.join('')+'</div>';
    const para=(s,cls='')=>s?'<p class="'+cls+'">'+math(s)+'</p>':'';
    const rows=()=>c.two?ab:abc;
    const minterm=bits=>[...bits].map((x,i)=>(x==='1'?'':'~')+'ABC'[i]).join(' · ');
    function diagram(){
      let mask=c.mask||'',values=c.values;
      if(c.kind==='paint')mask=d.list.join('');
      if(c.kind==='map')mask=String(d.option+1);
      if(c.kind==='ops')mask=operations[d.option][3];
      if(c.kind==='parts'){
        const nums=d.inputs.map(x=>/^\d{1,4}$/.test(x)?x:'?');
        values=['',...nums.slice(0,rows().length-1)];
      }
      if(c.kind==='coef'){
        values=abc.map(s=>{
          const k=[...s].filter(b=>b==='1').length;
          return String(k-(d.option>0?k*(k-1)/2:0)+(d.option===2&&k===3?1:0));
        });
        mask=values.map((v,i)=>v==='1'?i+1:'').join('');
      }
      if(c.kind==='ambiguity'){
        const x=d.option;
        values=['',4+x,3-x,4+x,3-x,x,3-x,4+x].map(String);
        mask='6';
      }
      return picture(c.two,mask,values,['paint','map'].includes(c.kind));
    }
    const input=i=>`<input data-field="${i}" inputmode="numeric" maxlength="4" autocomplete="off">`;
    function tools(){
      switch(c.kind){
        case 'ops':{
          const [,f,desc,mask]=operations[d.option];
          return options(operations.map(([s],i)=>button(i,s,i===d.option)))+
            para(['Пересечение','Объединение','Дополнение','Разность','Симметрическая разность'][d.option]+'. '+f+' – '+desc,'record')+para('Строки AB: '+ab.filter((x,i)=>mask.includes(String(i+1))).join(', '),'accent');
        }
        case 'map':case 'paint':{
          const map=c.kind==='map';
          return options(rows().map((s,i)=>button(i,'№ '+(i+1)+(map||state.i<7||d.error?' ↔ '+s:''),map?d.option===i:d.list.includes(i+1))),true)+
            (map?para('№ '+(d.option+1)+' – '+minterm(abc[d.option]),'record'):para('Порядок битов – '+(c.two?'AB':'ABC')+'. Повторное нажатие снимает отметку.'));
        }
        case 'read':return options(c.choices.map(([s],i)=>button(i,s,d.list.includes(i))),true);
        case 'coef':return options(c.steps.map(([s],i)=>button(i,s,i===d.option)))+
          para(c.steps.slice(0,d.option+1).map(s=>s[1]).join(' '),'accent')+para(c.steps[d.option][2],'record');
        case 'ambiguity':return options([0,1,2,3].map(i=>button(i,String(i),i===d.option)))+
          para('В объединении 30 − 9 + '+d.option+' = '+(21+d.option)+' элементов.','accent');
        case 'parts':return '<div class="parts">'+c.fields.map((s,i)=>'<label>'+(c.two||s==='Всего'?'':'№ ')+s+input(i)+'</label>').join('')+
          para(c.two?'':'Внешнюю область не учитываем. Сложите семь чисел в тетради.');
        case 'number':return '<label>Страниц '+input(0)+'</label>';
        default:return c.lab?'<a href="#/class/10/lab/1" target="_blank" rel="noopener">Открыть лабораторную в новой вкладке ↗</a>':'';
      }
    }
    function check(){
      if(c.kind==='paint'||c.kind==='read'){
        if(!d.list.length)return c.kind==='paint'?'Отметьте хотя бы одну область.':'Выберите выражение.';
        if(c.kind==='paint'){
          const extra=d.list.find(n=>!c.mask.includes(String(n)));
          if(extra)return 'Лишняя область № '+extra+'. Проверьте строку '+rows()[extra-1]+'.';
          const missing=[...c.mask].find(n=>!d.list.includes(+n));
          if(missing)return 'Есть ещё подходящая область. Проверьте строки с разным числом единиц.';
        }else{
          for(const i of d.list){
            const [f,mask]=c.choices[i];
            const diff=abc.findIndex((s,j)=>mask.includes(String(j+1))!==c.mask.includes(String(j+1)));
            if(diff>=0)return 'Проверьте '+f+' на строке '+abc[diff]+'. Значение не совпадает с рисунком.';
          }
          if(c.choices.some(([,m],i)=>m===c.mask&&!d.list.includes(i)))return 'Есть ещё равносильная запись. Примените закон де Моргана.';
        }
      }else{
        if(d.inputs.every(x=>!x.trim()))return 'Введите численность.';
        if(d.inputs.some(x=>x!==''&&!/^\d+$/.test(x)))return 'Число страниц должно быть целым и неотрицательным.';
        const nums=d.inputs.map(x=>x===''?null:Number(x));
        if(c.kind==='number')return nums[0]===c.answer?'':(nums[0]>c.answer?'Слишком много. ':'Слишком мало. ')+c.hint;
        for(const row of c.totals){
          const ids=row.slice(0,-2),total=row.at(-2),name=row.at(-1);
          const sum=ids.reduce((s,i)=>s+(nums[i]??0),0);
          if(sum>total||sum<total&&ids.every(i=>nums[i]!=null))return 'В '+name+' должно быть '+total+'. Сейчас сумма заполненных частей равна '+sum+'.';
        }
        const i=nums.findIndex((x,j)=>x!=null&&x!==c.target[j]);
        if(c.fields[i]==='Всего')return 'Сложите семь непересекающихся частей. Каждую учитывайте один раз.';
        if(i>=0)return 'Проверьте '+(c.two?c.fields[i]:'область № '+c.fields[i])+'. '+(c.two?'Вычислите общую часть через объединение.':'Сначала сравните |A| + |B| с |A ∪ B|.');
        if(nums.includes(null))return 'Заполните оставшиеся части. Для пустой части укажите 0.';
      }
      return '';
    }
    function feedback(){
      get('[role=status]').innerHTML=d.done&&c.why?'<span class="correct">✓ Верно. '+math(c.why)+'</span>':math(d.error||'');
      next.textContent=checked()&&!d.done?'Проверить':state.i===cards.length-1?'К занятиям →':'Далее →';
      save();
    }
    function draw(){
      const paired=c.kind&&c.kind!=='number';
      const info='<div class="info">'+para(c.text,'intro')+(c.lines||[]).map(x=>para(x,'fact')).join('')+para(c.note,'record')+tools()+'</div>';
      area.innerHTML='<h1>'+c.name+'</h1>'+(paired?'<div class="pair"><div class="picture">'+diagram()+'</div>'+info+'</div>':info)+'<div role="status" aria-live="polite"></div>';
      area.querySelectorAll('input').forEach((el,i)=>{
        el.value=d.inputs[i];
        el.oninput=()=>{
          d.inputs[i]=el.value;d.done=false;d.error='';
          if(paired)get('.picture').innerHTML=diagram();
          feedback();
        };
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
      const btn=e.target.closest('[data-v]'),svg=e.target.closest('[data-edit]');
      if(!btn&&!svg)return;
      let i;
      if(svg){
        const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const {circles,r,h}=geometry(c.two);
        if(x<0||x>380||y<0||y>h)return;
        i=rows().indexOf(circles.map(([a,b])=>Math.hypot(x-a,y-b)<=r?'1':'0').join(''));
      }else i=+btn.dataset.v;
      if(c.kind==='paint'||c.kind==='read'){
        const id=c.kind==='paint'?i+1:i;
        d.list=d.list.includes(id)?d.list.filter(n=>n!==id):[...d.list,id];
      }else d.option=i;
      d.error='';d.done=false;draw();
      if(btn)get('[data-v="'+i+'"]').focus({preventScroll:true});
    };
    function open(i){
      if(!cards[i])return;
      menu.close();state.i=i;c=cards[i];
      d=state.drafts[i]??={list:[],option:c.kind==='map'?4:0,inputs:Array(c.fields?.length||1).fill('')};
      draw();root.scrollTop=0;
      if(root.getBoundingClientRect().top<0)root.scrollIntoView();
    }
    back.onclick=()=>open(state.i-(cards[state.i-1]?.lab?2:1));
    next.onclick=()=>{
      if(checked()&&!d.done){
        d.error=check();d.done=!d.error;
        const response=c.kind==='read'?d.list.map(i=>c.choices[i][0]).join(', '):c.kind==='paint'?d.list.join(', '):d.inputs.filter(Boolean).join(', ');
        if(response!=null&&String(response).trim())window.sborkaStudy?.record('quiz',title+' – '+c.name,String(response),d.done);
        draw();
        get('[role=status]').scrollIntoView({block:'nearest'});return;
      }
      d.done=true;save();
      if(state.i===cards.length-1)location.hash='/class/10/lessons/logic';
      else open(state.i+(cards[state.i+1]?.lab?2:1));
    };
    get('[data-options]').innerHTML='<a href="#/class/10/lab/1" target="_blank" rel="noopener">Лабораторная работа ↗</a><button data-reset>Начать заново</button>';
    get('[data-reset]').onclick=()=>{state={i:0,drafts:{}};open(0);};
    get('#contents').onclick=()=>{menu.showModal();menu.querySelector('[aria-current]').scrollIntoView({block:'center'});};
    logicLesson.controls(root,get,menu,open,()=>state.i,delta=>delta<0?back.click():next.click());
    open(state.i);
  }
  return {title,route,card,page,mount};
})();
