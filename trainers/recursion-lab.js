import {execute} from './python/runner.js';

const steps = [
  ['Где остановиться?', 'Функция вызывает саму себя. Чтобы вызовы закончились, задаём базовый случай — значение, которое уже известно. Для n = 1 сразу возвращаем 1.', '1','n · F(n − 1)', '    if n == 1:\n        return 1\n    return n * f(n - 1)', 5],
  ['Задай базовый случай', 'Замени многоточие в первой команде return. Для остальных значений аргумента код уже написан.', '3','n · F(n − 1)', '    if n == 1:\n        return ...\n    return n * f(n - 1)', 4, [3,6,18,72,360]],
  ['Как записать вызов?', 'Вместо F(n − 1) пишем f(n - 1). Каждый вызов уменьшает аргумент на единицу. Когда он достигнет единицы, функция вернёт 2. Затем к результату каждого вызова прибавится 3.', '2','F(n − 1) + 3','    if n == 1:\n        return 2\n    return f(n - 1) + 3',4],
  ['Допиши рекурсивный шаг','Замени многоточие выражением из второй строки формулы. Используй вызов f с меньшим аргументом.', '2','F(n − 1) + n','    if n == 1:\n        return 2\n    return ...',5,[2,4,7,11,16,22]],
  ['Как перевести формулу целиком?', 'В Python знак умножения записываем как *, а возведение в степень — как **. Сначала запиши известное значение, затем перенеси вторую строку формулы в return.', '1','2 · F(n − 1) + n²','    if n == 1:\n        return 1\n    return 2 * f(n - 1) + n ** 2',4],
  ['Собери функцию','Напиши обе ветви функции по формуле. Сохрани отступы внутри def и if.', '2','3 · F(n − 1) + n²','    ',5,[2,10,39,133,424,1308]],
  ['Напиши функцию с нуля','Найди F(13). Напиши функцию f(n) с нуля. Тренажёр сам вызовет её и выведет результат. Запиши в тетрадь функцию и полученное число.', '1','2 · F(n − 1) + n²',null,13,[1,6,21,58,141,318,685,1434,2949,5998,12117,24378,48925]]
];
// Each full program prints its own result, as in the exam.
const fraction=(top,bottom)=>`<span class="quotient"><span>${top}</span><span>${bottom}</span></span>`;
const factorial='F(1) = 1<br>F(n) = n · F(n − 1) при n > 1';
const table='f = [1] * 2025\nfor n in range(2, 2025):\n    f[n] = n * f[n - 1]';
function program(title,formula,text,code,answer,hint='',final=false){
  steps.push([title,text,null,null,code,null,answer==null?null:[answer],{formula,hint,final}]);
}
program('От вызовов к списку',
  'F(1) = 1<br>F(n) = n + F(n − 1) при n > 1',
  'При большом n цепочка вызовов может превысить предел глубины рекурсии. Заполним список от меньших аргументов к большим. Для F(6) нужны индексы от 0 до 6. Ячейку 0 не используем. В цикле перед вычислением f[3] уже известно f[2]. Запусти пример и посмотри на список.',
  'f = [0] * 7\nf[1] = 1\nfor n in range(2, 7):\n    f[n] = n + f[n - 1]\nprint(f)\nprint(f[6])');
program('Вычисли два значения',
  'F(1) = 1<br>F(n) = n + F(n − 1) при n > 1<br>Найди F(2024) − F(2021).',
  'Замени многоточия. Для индекса 2024 выдели 2025 ячеек. Правая граница range в цикл не входит. Теперь ты сам пишешь print. Выведи одно число.',
  'f = [0] * 2025\nf[1] = 1\nfor n in range(2, ...):\n    f[n] = n + f[n - 1]\nprint(...)',6069,
  'Вычти из последнего значения значение с индексом 2021.');
program('Если шаг равен двум',
  'F(n) = 1 при n ≤ 5<br>F(n) = n + F(n − 2) при n > 5<br>Найди F(12) − F(8).',
  'Зададим всем ячейкам начальное значение 1. Перезапишем значения начиная с шестого. В цикле идём по всем индексам, а в формуле отступаем на два. В тетради можно короче. F(12) = 12 + 10 + F(8). После вычитания F(8) остаётся 12 + 10.',
  'f = [1] * 13\nfor n in range(6, 13):\n    f[n] = n + f[n - 2]\nprint(f[12] - f[8])');
program('Разность значений',
  'F(n) = 1 при n ≤ 5<br>F(n) = n + F(n − 2) при n > 5<br>Найди F(2126) − F(2122).',
  'Реши задачу из банка № 16. Заполни список и выведи разность. Проверь себя в тетради, раскрыв F(2126) до общего слагаемого.',
  'f = [1] * 2127\n',4250,'Первое вычисляемое значение имеет индекс 6. Последнее — 2126.');
program('Как делить большие числа',
  factorial+'<br>Найди '+fraction('F(2024)','F(2022)')+'.',
  'В списке хранятся целые числа. Выводить огромные значения по отдельности не нужно. Здесь деление точное, поэтому используем //. Проверка на бумаге даёт тот же результат. F(2024) = 2024 · 2023 · F(2022). После сокращения остаётся 2024 · 2023.',
  table+'\nprint(f[2024] // f[2022])');
program('Отношение значений',
  factorial+'<br>Найди '+fraction('F(2023)','F(2020)')+'.',
  'Напиши программу целиком. Проверь результат умножением оставшихся после сокращения множителей.',
  '',8266912626,'В числителе раскрой функцию до F(2020). В Python для точного целого частного используй //.');
program('Сохрани скобки',
  factorial+'<br>Найди '+fraction('F(2024) − F(2023)','F(2022)')+'.',
  'Сначала вычисли числитель. Без скобок Python разделит только второе слагаемое. На бумаге вынеси F(2023) за скобки. Получится (2024 − 1) · F(2023). Замени F(2023) на 2023 · F(2022) и сократи дробь. Осталось (2024 − 1) · 2023.',
  table+'\nprint((f[2024] - f[2023]) // f[2022])');
program('Учти коэффициент',
  factorial+'<br>Найди '+fraction('F(2024) − 2 · F(2023)','F(2022)')+'.',
  'Выведи целую часть значения выражения. Допиши вычисление так, чтобы деление выполнялось последним.',
  table+'\nprint(...)',4090506,'Двойка относится только к F(2023). Сгруппируй весь числитель.');
const independent='Напиши программу с нуля. Выведи только ответ. В тетради запиши выражение, которое осталось после сокращения, и результат.';
program('Задача 1. Разность',
  'F(n) = 7 при n < 7<br>F(n) = n + 1 + F(n − 2) при n ≥ 7<br>Найди F(2024) − F(2020).',
  independent,'',4048,'',true);
program('Задача 2. Отношение',
  'F(n) = 1 при n ≤ 3<br>F(n) = (n + 3) · F(n − 2) при n > 3<br>Найди '+fraction('F(2028)','F(2024)')+'.',
  independent,'',4120899,'',true);
program('Задача 3. Выражение',
  factorial+'<br>Найди '+fraction('2 · F(2024) + F(2023)','F(2022)')+'.',
  independent,'',8191127,'',true);

const icon=path=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const logo=`<svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true"><path fill="#9c523c" d="M4 12 24 2l20 10v24L24 46 4 36Z"/><path fill="#ffb182" d="M4 12 24 2l20 10-20 11Z"/><path fill="#e88057" d="M4 12 24 23v23L4 36Z"/><path d="M14 24a11 11 0 1 1 5 10M13 16v9h9" fill="none" stroke="#43281f" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const kinds=['Теория','Разбор примера','Практика','Самостоятельная работа'];
const tones=['#ffba88','#c5b2ff','#93caff','#ffd379'];
const kind=j=>j<0?(j===-1?0:1):steps[j][7]?.final?3:steps[j][6]?2:[0,2,7].includes(j)?0:1;
function formulaView(task,base,rule){
  if(task?.mutual)return '<div class="mutualRule">'+task.mutual+'</div>';
  const [first,second,question]=task?task.formula.split('<br>'):['F(1) = '+base,'F(n) = '+rule];
  const row=(str,test,name)=>{
    const [value,condition]=str.split(' = ')[1].split(' при ');
    return `<span tabindex="0" data-link="${name}" class="${name}"><span>${value},</span> <span>${condition||test}</span></span>`;
  };
  return `<div class="cases"><i>F(n) =</i><svg width="16" height="70" viewBox="0 0 16 70" preserveAspectRatio="none" aria-hidden="true"><path d="M15 1Q6 1 7 12V25Q7 34 1 35Q7 36 7 45V58Q6 69 15 69" stroke="currentColor" fill="none" stroke-width="2"/></svg><div>${row(first,'n = 1','baseCase')}${row(second,'n > 1','callCase')}</div></div>${question?'<div class="ask">'+question+'</div>':''}`;
}
function prose(text){
  const sentences=text.split(/(?<=\.) (?=[А-ЯЁF])/);
  if(text.length<132||sentences.length<2)return '<p>'+text+'</p>';
  const mid=Math.ceil(sentences.length/2);
  return '<p>'+sentences.slice(0,mid).join(' ')+'</p><p>'+sentences.slice(mid).join(' ')+'</p>';
}
const styles = `

body.recOpen #main{padding-block:0}
#rec16.rLab{max-width:1160px;margin:auto;padding:0 2%;font-size:clamp(17px,1.45vw,22px);line-height:1.55}
#rec16.rLab.wide{position:fixed;inset:0;background:var(--bg);overflow:auto;z-index:9999}
body.recWide{overflow:hidden}
#rec16.rLab:fullscreen,#rec16.rLab.wide{max-width:none;padding:0 5vw}
.rLab .bar,.rLab .foot,.rLab .tools{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.rLab .bar{padding:12px 0;border-bottom:1px solid #41454b;font-size:16px}
.rLab .bar a,.rLab .foot a{color:inherit;text-decoration:none}
#rec16.rLab button,.rLab select{background:transparent;color:#d4d8df;font:inherit;padding:8px 12px;border:0;cursor:pointer;min-height:44px}
#rec16.rLab button:hover,.rLab select:hover{background:#30343b}
#rec16.rLab article{border:0;background:none;box-shadow:none;padding:clamp(24px,6vh,76px) 0 24px}
.rLab small{color:#ffbd83;font-weight:600;letter-spacing:.04em}
#rec16.rLab h1{font-size:clamp(28px,3vw,46px);margin:8px 0 18px;line-height:1.13;letter-spacing:-.03em}
.rLab .pair{display:grid;grid-template-columns:42fr 58fr;gap:4%;align-items:start}
.rLab .pair>*{min-width:0}
.rLab .formula{font:1.16em/1.65 Georgia,serif;margin:16px 0}
.rLab .quotient{display:inline-grid;text-align:center;vertical-align:middle;line-height:1.4;margin:8px 0}
.rLab .quotient span:first-child{border-bottom:1px solid;padding:0 4px}
.rLab .traceButtons{display:flex;gap:8px;flex-wrap:wrap}
.rLab .traceButtons button{background:#293546;color:#edf4ff;border:1px solid #536478;border-radius:10px;padding:10px 12px;font:inherit;cursor:pointer}
.rLab .traceButtons button:disabled{opacity:.45}
.rLab .traceRow{min-height:2em;line-height:2;padding:0 6px;font:clamp(13px,1.3vw,19px)/2 monospace;overflow-wrap:anywhere}
.rLab .traceRow[aria-current],.rLab .recExample mark{background:#22473f;color:#aff5d8;border-radius:5px}
.rLab .recExample .formula,.rLab .mutualRule{font-size:clamp(16px,1.55vw,23px);line-height:1.6;overflow-wrap:anywhere}
.rLab .recIntro strong{color:#fff}
.rLab .recIntro pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#191d25;color:#e3eaff;padding:14px;border:1px solid #ffffff19;border-radius:14px;font:clamp(14px,1.18vw,18px)/1.6 monospace}
.rLab .recIntro pre span{color:#9edabe}
.rLab .pair p{margin:12px 0}
#rec16.rLab article{padding-top:clamp(18px,3vh,36px)}
#rec16.rLab .desk output{font-size:.92em;font-weight:400;max-height:9em;overflow:auto}
.rLab .baseCase{color:#83dec6}
.rLab .callCase{color:#b6baff}
.rLab .desk{border-radius:16px;background:#121417;overflow:hidden}
.rLab .tools{padding:8px 16px;font-size:16px;color:#c6cbd3}
.rLab .tools button,.rLab .foot .primary{margin-left:auto}
#rec16.rLab .primary{background:#ffb46f;color:#281b10;font-weight:700;padding:12px 24px}
.rLab .editor{display:grid;grid-template-columns:2.6em 1fr;position:relative;overflow:hidden}
#rec16.rLab :is(.nums,.paint,textarea){font:clamp(15px,1.42vw,22px)/1.65 Consolas,monospace;white-space:pre;margin:0;padding:0;border:none;background:none;tab-size:4;letter-spacing:normal}
.rLab .nums{text-align:center;color:#878e9b;overflow:hidden}
#rec16.rLab textarea,.rLab .paint{grid-area:1/2;width:100%;min-width:0;height:12em;resize:none;overflow:auto}
.rLab .paint{pointer-events:none;overflow:hidden}
.rLab textarea{color:transparent;caret-color:white;position:relative;outline-offset:-2px}
.rLab textarea::selection{background:#6481aa66;color:inherit}
.rLab output{display:block;border-top:1px solid #33383e;padding:16px 20px;font-size:.92em;white-space:pre-wrap;overflow-wrap:anywhere}
.rLab .foot{margin:0 0 24px}
.rLab .ok{color:#83dec6}
.rLab .error{color:#ffb6a4}
.rLab details{font-size:.9em;margin:12px 0}
.rLab summary{cursor:pointer;color:#c5cbd6}
@media(max-width:800px){
.rLab .pair{display:block}
.rLab .bar{gap:4px;font-size:14px}
.rLab .formula{font-size:1.1em;margin:12px 0}
#rec16.rLab article{border:0;background:none;box-shadow:none;padding:18px 0}
.rLab .foot{gap:4px}
#rec16.rLab .primary{padding:10px 14px}
}
#rec16.rLab{max-width:1320px;padding-inline:1%;--edge:#383d46}
#rec16.rLab.wide{position:fixed;inset:0;background:var(--bg);overflow:auto;z-index:9999}
body.recWide{overflow:hidden}
#rec16.rLab:fullscreen,#rec16.rLab.wide{padding:1vh 4vw;max-width:none}
.rLab .bar{border:0;gap:12px;padding:14px 0 6px}
.rLab .bar b{font-size:23px;letter-spacing:-.04em}
.rLab .tag{font-size:14px;color:#c4c9d1;border:1px solid var(--edge);border-radius:8px;padding:3px 8px}
.rLab .bar a,.rLab .tools,.rLab .terminal,.rLab .menuTitle,#rec16.rLab button{display:flex;align-items:center;gap:8px}
#rec16.rLab button:hover{box-shadow:none}
#rec16.rLab .primary:hover{background:#ffc88f}
#rec16.rLab #contents{margin-left:auto}
.rLab .rail{display:flex;gap:5px}
#rec16.rLab .rail button{display:block;flex:1;padding:9px 0;min-height:26px;border-radius:4px}
.rLab .rail button:before{content:"";display:block;height:6px;border-radius:3px;background:var(--tone);opacity:.28}
.rLab .rail button:is(.solved,:hover,[aria-current]):before{opacity:1}
.rLab .rail button[aria-current]:before{box-shadow:0 0 0 2px var(--bg),0 0 0 3px var(--tone)}
#rec16.rLab article{padding:22px 0 20px}
.rLab .pair{grid-template-columns:45fr 55fr;gap:3.6%;align-items:stretch}
.rLab small{font-size:15px;color:var(--tone);letter-spacing:.02em}
#rec16.rLab h1{font-size:clamp(29px,2.55vw,37px);margin:7px 0 20px}
.rLab .formula{background:linear-gradient(110deg,#262a33aa,#21242a44),radial-gradient(ellipse at 0 0,#51658444,transparent 75%),linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:auto,auto,23px 23px,23px 23px;padding:16px;border:1px solid #ffffff0f;border-radius:15px;font-size:clamp(21px,1.88vw,28px)}
.rLab .cases{display:flex;align-items:center;gap:.22em;white-space:nowrap;justify-content:center}
.rLab .cases>div{display:grid;grid-template-columns:auto auto;gap:0 .55em}
.rLab .cases [data-link]{grid-column:span 2;display:grid;grid-template-columns:subgrid;border-radius:6px;cursor:default}
@supports not (grid-template-columns:subgrid){.rLab .cases [data-link]{display:flex;justify-content:space-between;gap:.5em}}
.rLab .ask{margin-top:12px;border-top:1px solid #ffffff17;padding-top:10px;text-align:center}
.rLab .pair p{color:#d8dce2;font-size:clamp(17px,1.37vw,21px);line-height:1.52}
.rLab .desk{border:1px solid #3b414b;display:flex;flex-direction:column;box-shadow:0 12px 30px #0002;background:#14161b}
.rLab .tools{padding:5px 14px;background:#22262d;border-bottom:1px solid var(--edge)}
#rec16.rLab #run{margin:0;color:#83e5bd;font-weight:600}
.rLab .editor{margin:16px 0;flex:1;align-content:start}
#rec16.rLab :is(.nums,.paint,textarea){font-size:clamp(16px,1.44vw,21px);font-variant-ligatures:none}
#rec16.rLab :is(.nums,.paint,textarea){height:clamp(12em,32vh,23em)}
#rec16.rLab .paint{overflow:hidden}
.rLab .line{display:inline-block;min-width:100%;vertical-align:top}
.rLab .line.current{background:#ffffff09}
.rLab .line.baseCase,.rLab .line.callCase{box-shadow:inset 2px 0 currentColor}
.rLab .line>span{color:#e2e5eb}
.rLab .line .kw{color:#d5a6ff}
.rLab .line .fn{color:#8acbff}
.rLab .line .lit{color:#f4c283}
.rLab .line .comment{color:#94a2ad}
.rLab .line .indent{background:repeating-linear-gradient(90deg,#ffffff28 0 1px,transparent 1px 4ch)}
.rLab .baseCase.linked{background:#60edc320}
.rLab .callCase.linked{background:#a999ff26}
.rLab .terminal{padding:12px 20px 0;border-top:1px solid var(--edge);font-size:14px;color:#a6afbf}
#rec16.rLab .desk output{padding:10px 20px 16px;border:0;min-height:55px}
.rLab .foot{border-top:1px solid var(--edge);padding-top:14px}
.rLab dialog{background:#21242b;border:1px solid #454c58;color:#f4f4f6;padding:18px;border-radius:18px;width:min(470px,94vw);max-height:80vh;overflow:auto}
.rLab dialog::backdrop{background:#08090bc9}
.rLab .menuTitle{justify-content:space-between;margin-bottom:8px}
#rec16.rLab dialog button{text-align:left;font-size:16px;width:100%}
#rec16.rLab dialog #close{width:auto}
.rLab dialog button[aria-current]{background:#373d47!important}
.rLab .index{color:var(--tone);min-width:26px}
@media(max-width:800px){
#rec16.rLab{padding:0}
.rLab .bar{gap:6px}
.rLab .bar b{font-size:19px}
.rLab .bar a svg{width:32px}
.rLab .bar button span{display:none}
#rec16.rLab .bar button{padding:8px}
.rLab .rail{gap:3px}
#rec16.rLab article{padding-top:8px}
.rLab .formula{font-size:clamp(17px,4.7vw,23px);padding:10px 5px}
.rLab .cases{white-space:normal}
.rLab .cases>i,.rLab .cases [data-link]>span:last-child{white-space:nowrap}
.rLab .desk{margin-top:20px}
.rLab .tools{gap:4px;padding:4px 8px;font-size:14px}
#rec16.rLab .tools button{padding:6px}
#rec16.rLab :is(.nums,.paint,textarea){height:12em}
.rLab .editor{grid-template-columns:2em 1fr}
.rLab .tag{font-size:12px}
}
`;

const intro = `<article class="recIntro"><small>Теория</small><h1>ЗАДАНИЕ № 16</h1>
<div class="pair"><div>
<p><strong>Функция</strong> — блок кода, который можно многократно вызывать для выполнения повторяющихся задач. Это улучшает структуру программы и повышает её удобство.</p>
<p><strong>Синтаксис функции:</strong></p>
<pre>def function_name(parameters):
    <span># тело функции</span>
    return result <span># Опционально, возвращает результат</span></pre>
<p><strong>Рекурсивная функция</strong> — это функция, которая в процессе своего выполнения вызывает саму себя. Она решает задачу, разбивая её на более простые подзадачи того же типа, пока не достигнет базового случая, который можно решить напрямую.</p>
</div><div>
<p><strong>Ключевые компоненты</strong></p>
<p><strong>Базовый случай</strong> — условие, при котором функция прекращает рекурсию и возвращает конкретное значение (без этого возникает бесконечная рекурсия).</p>
<p><strong>Рекурсивный шаг</strong> — вызов функции с изменёнными аргументами, приближающимися к базовому случаю.</p>
<pre>def factorial(n):
    if n == 0:   <span># Базовый случай</span>
        return 1
    else:        <span># Рекурсивный шаг</span>
        return n * factorial(n - 1)</pre>
</div></div></article>`;

// Keep the original indices for saved drafts and completed exercises.
const mutual='F(1) = G(1) = 1<br>При n > 1<br>F(n) = F(n − 1) + 3 · G(n − 1)<br>G(n) = F(n − 1) − 2 · G(n − 1)';
const examples={
  [-1]:['Функции и рекурсия'],
  [-2]:['Как возвращается результат?'],
  [-3]:['Взаимная рекурсия',
    'Функции f и g вызывают друг друга. Для G(2) нужны оба начальных значения. Получаем 1 − 2 · 1 = −1. Каждый вызов уменьшает n на единицу, поэтому обе цепочки доходят до 1. Запусти программу, чтобы узнать G(17).',null,null,
`def f(n):
    if n == 1:
        return 1
    return f(n - 1) + 3 * g(n - 1)

def g(n):
    if n == 1:
        return 1
    return f(n - 1) - 2 * g(n - 1)

print(g(17))`,null,null,{mutual}],
  [-4]:['Две функции в двух списках',
    'Найди сумму цифр G(17). В обеих формулах нужны только значения с индексом n − 1. Списки позволяют вычислить каждую пару один раз. Сначала запусти код с print(g[17]). Затем замени последнюю строку на print(sum(map(int, str(g[17])))). Функция str даёт строку, map превращает каждую цифру в число, а sum складывает числа.',null,null,
`f = [0] * 18
g = [0] * 18
f[1] = g[1] = 1
for n in range(2, 18):
    f[n] = f[n - 1] + 3 * g[n - 1]
    g[n] = f[n - 1] - 2 * g[n - 1]
print(g[17])`,null,null,{mutual}],
  [-5]:['Как сократить разность?',
    'F(n) = n + F(n − 1)',
    'Раскроем большее значение до меньшего. Мы уже знаем это правило по примеру со списком.',
    'F(6) = 6 + 5 + 4 + F(3)<br>F(6) − F(3) = 6 + 5 + 4 = 15',
    'Для другого правила F(n) = n + F(n − 2), уменьшаем аргумент на два. Сокращение сработает, если так можно дойти до меньшего аргумента.',
    'F(12) − F(8) = 12 + 10 + F(8) − F(8) = 22'],
  [-6]:['Как сократить дробь?',
    'F(n) = n · F(n − 1)',
    'Раскроем числитель до F(2022). Все значения функции положительны, поэтому на общий множитель можно разделить.',
    'F(2025) = 2025 · 2024 · 2023 · F(2022)',
    'После сокращения остаются три множителя. Само значение F(2022) вычислять не нужно.',
    fraction('F(2025)','F(2022)')+' = 2025 · 2024 · 2023 = 8 291 467 800'],
  [-7]:['Если в числителе разность',
    'F(n) = n · F(n − 1)',
    'Вынесем общий множитель за скобки. Сокращать дробь можно только после того, как этот множитель выделен во всём числителе.',
    'F(8) − 3 · F(7) = (8 − 3) · F(7)',
    'Так как F(7) = 7 · F(6), делим весь числитель на F(6). При сложении действуем так же, сохраняя знак и коэффициенты.',
    fraction('F(8) − 3 · F(7)','F(6)')+' = (8 − 3) · 7 = 35']
};
const order=[-1,-2,0,1,2,3,4,5,6,7,-3,-4,-5,8,9,10,11,-6,12,13,-7,14,15,16,17];
const card=id=>examples[id]??steps[id];
const navigation=render=>order.map((id,index)=>render(card(id)[0],id,index+1)).join('');
function explanation(id){
  const [title,rule,a,x,b,y]=card(id);
  const content=id===-2?`<div class="pair"><div><p>В примере с факториалом вызов factorial(4) ждёт результата factorial(3). Умножение выполняется при возврате из вызова.</p>
<pre id="traceCode"></pre><p>Здесь базовый случай — 0! = 1. В следующем примере отсчёт закончится на 1, потому что так задана функция.</p></div>
<div><div class="formula" id="traceRows"></div><p id="traceInfo" aria-live="polite"></p>
<div class="traceButtons"><button id="prevFrame">Назад на шаг</button><button id="nextFrame">Следующий шаг</button></div></div></div>`:
    `<div class="pair"><div><div class="formula">${rule}</div><p>${a}</p></div><div><div class="formula">${x}</div><p>${b}</p><div class="formula">${y}</div></div></div>`;
  return `<article class="recIntro recExample"><small>${id===-2?'Разбор примера':'Аналитический способ'}</small><h1>${title}</h1>${content}</article>`;
}
function trace(get){
  const lines=['def factorial(n):','    if n == 0:','        return 1','    else:','        return n * factorial(n - 1)'];
  let frame=0;
  function show(){
    const n=Math.abs(4-frame), values=[1,1,2,6,24];
    get('#traceCode').innerHTML=lines.map((s,k)=>k===(n?4:2)?'<mark>'+s+'</mark>':s).join('\n');
    get('#traceRows').innerHTML=values.map((_,j)=>{
      const m=4-j;
      const result=m?m+' · '+(frame+j>=8?values[m-1]+' = '+values[m]:'factorial('+(m-1)+')'):'1';
      return '<div class="traceRow" '+(m===n?'aria-current="true"':'')+'>'+(j<=frame?'factorial('+m+') = '+result:'')+'</div>';
    }).join('');
    get('#traceInfo').textContent=(frame+1)+' / 9 — '+(frame<4?'Вызов с n = '+n+' ждёт factorial('+(n-1)+').':frame===4?'Базовый случай. Возвращаем 1.':frame===8?'Готово. factorial(4) возвращает 24.':'Возвращаем '+values[n]+' в factorial('+(n+1)+').');
    get('#prevFrame').disabled=!frame;
    get('#nextFrame').textContent=frame===8?'Сначала':'Следующий шаг';
  }
  get('#prevFrame').onclick=()=>{frame=Math.max(0,frame-1);show();};
  get('#nextFrame').onclick=()=>{frame=(frame+1)%9;show();};
  show();
}
export function start(root, archive) {
  const key='sborka.recursion.lab.v1';
  const storage=window.sborkaStudy?.storage ?? localStorage;
  let state={i:-1,code:{},done:{}}, stop;
  try {state=JSON.parse(storage.getItem(key)) || state;} catch {}
  const save=()=>{try{storage.setItem(key,JSON.stringify(state));}catch{}};
  const get=s=>root.querySelector(s);
  root.classList.add('rLab');document.body.classList.add('recOpen');
  let fallback;
  function wide(on){
    clearTimeout(fallback);
    root.classList.toggle('wide',on);
    document.body.classList.toggle('recWide',on);
  }
  function draw(i) {
    stop?.();
    const pos=order.indexOf(i);
    state.i=i;
    save();
    const [title,text,base,rule,body,n,answers,task]=card(i);
    const expected=answers?.[task?0:n-1];
    const prompt=task?'Вывод программы':'Вызов для запуска: print(f('+n+'))';
    const success=task?'Верно. Ответ: '+expected+'.':'Все тесты пройдены. F('+n+') = '+expected+'.';
    const help=task?task.hint:steps[i===6?4:Math.max(0,i-1)][1];
    const sample=task?body:body===null?'':'def f(n):\n'+body;
    const passed=()=>state.done[i]===state.code[i] && state.done[i]!=null;
    const menu=navigation((name,j,num)=>`<button data-step="${j}" style="--tone:${tones[kind(j)]}" ${j===i?'aria-current="step"':''}><span class="index">${state.done[j]!=null?'✓':num}</span>${name}</button>`);
    root.style.setProperty('--tone',tones[kind(i)]);
    root.innerHTML=`<style>${styles}</style>
      <div class="bar"><a href="#/class/11/lessons/python" title="К урокам Python" aria-label="К урокам Python">${logo}</a><b>Рекурсия</b><span class="tag">ЕГЭ № 16</span>
      <button id="contents" aria-label="Содержание урока" aria-haspopup="dialog">${icon('M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1')}<span>Содержание</span></button>
      ${'<button id="expand" aria-label="Полноэкранный режим" title="Полноэкранный режим">'+icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')+'</button>'}</div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание урока</b><button id="close" aria-label="Закрыть">${icon('M5 5l14 14M19 5L5 19')}</button></div>${menu}<button id="archive">Другие уроки и задания →</button></dialog>
      <div class="rail" role="navigation" aria-label="Этапы урока">${navigation((name,j,num)=>`<button title="${num}. ${kinds[kind(j)]} — ${name}" aria-label="${num}. ${name}" style="--tone:${tones[kind(j)]}" data-step="${j}" class="${state.done[j]!=null?'solved':''}" ${i===j?'aria-current="step"':''}></button>`)}</div>
      ${i===-1?intro:i<0&&!task?explanation(i):`<article><div class="pair"><div><small>${kinds[kind(i)]}</small><h1>${title}</h1>
      <div class="formula">${formulaView(task,base,rule)}</div>
      ${prose(text)}
      ${answers&&help?'<details><summary>Вспомнить правило</summary>'+help+'</details>':''}</div>
      ${deskView()}</div></article>`}
      <div class="foot">${pos>0?'<button id="back">← Назад</button>':''}<button class="primary"></button></div>`;
    const area=get('textarea'), paint=get('.paint'), nums=get('.nums'), out=get('output'), primary=get('.primary');
    if(pos>0)get('#back').onclick=()=>draw(order[pos-1]);
    const dialog=get('dialog');
    lessonUI.steps(root.querySelector('.rail'));
    get('#contents').onclick=()=>{dialog.showModal();get('dialog [aria-current]').scrollIntoView({block:'center'});};
    get('#close').onclick=()=>dialog.close();
    get('#archive').onclick=()=>{dialog.close();archive();};
    root.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>draw(+btn.dataset.step));
    get('#expand').onclick=()=>{
      if(document.fullscreenElement)return document.exitFullscreen();
      if(root.classList.contains('wide'))return wide(false);
      if(!document.fullscreenEnabled)return wide(true);
      root.requestFullscreen().catch(()=>{if(root.classList.contains('rLab'))wide(true);});
      fallback=setTimeout(()=>{if(!document.fullscreenElement&&root.isConnected&&root.classList.contains('rLab'))wide(true);},450);
    };
    if(i<0&&!task){
      if(i===-2)trace(get);
      primary.textContent='Далее →';
      primary.onclick=()=>draw(order[pos+1]);
      root.scrollTop=0;window.scrollTo(0,0);
      return;
    }
    area.value=state.code[i]??sample;
    area.setSelectionRange(0,0);
    const highlight=bindEditor(root,area,paint,nums,task);
    function refresh(){
      primary.textContent=answers&&!passed()?'Проверить':i===steps.length-1?'Итоги':'Далее →';
      get('dialog [aria-current] .index').textContent=passed()?'✓':pos+1;
      get('.rail [aria-current]').classList.toggle('solved',passed());
    }
    function message(text,cls=''){out.className=cls;out.textContent=text;}
    function cancel(){stop?.();stop=null;primary.disabled=get('#run').disabled=false;}
    area.oninput=()=>{
      cancel();state.code[i]=area.value;delete state.done[i];save();highlight();refresh();
      message(prompt);
    };
    area.onkeydown=e=>{
      if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();get('#run').click();return;}
      if(e.key==='Enter'||e.key==='Tab'&&!e.shiftKey){
        e.preventDefault();
        const line=area.value.slice(0,area.selectionStart).split('\n').pop();
        area.setRangeText(e.key==='Tab'?'    ':'\n'+line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':''),area.selectionStart,area.selectionEnd,'end');
        area.oninput();
      }
    };
    function run(check){
      if(!area.value.trim())return message(task?'Напиши программу и выведи результат через print.':'Напиши функцию def f(n): и её тело.','error');
      if(area.value.includes('...'))return message('Замени многоточие своим выражением.','error');
      primary.disabled=get('#run').disabled=true;
      message('Подготовка Python…');
      const cases=task?['']:check?answers.map((_,j)=>j+1):[n];
      stop=execute(task?area.value:area.value+'\n\nprint(f(int(input())))',cases.map(String),data=>{
        if(data.loading||data.running)return message(data.running?'Выполнение…':'Загрузка Python: '+data.loading);
        cancel();
        if(data.error)return message(data.error,'error');
        for(const [j,r] of data.results.entries()){
          const prefix='f('+cases[j]+')';
          if(r.kind){
            const hint={IndexError:'Индекс выходит за границы списка. Проверь размер списка и правую границу range.',ZeroDivisionError:'Знаменатель равен нулю. Проверь начальные значения и порядок заполнения.',SyntaxError:'Проверь двоеточия, скобки и знак ==.',IndentationError:'Проверь отступы после def и if.',RecursionError:'Вызовы не заканчиваются. Проверь базовый случай и изменение аргумента.',NameError:'Проверь имена переменных и порядок их объявления.',TypeError:'Проверь аргументы и команды return.'};
            return message((r.line<=area.value.split('\n').length?'Строка '+r.line+'. ':'')+(hint[r.kind]||r.kind+': '+r.detail),'error');
          }
          const value=r.output.trim();
          if(!check)return message((task?'':prefix+' → ')+(value.slice(0,500)||'Нет вывода. Добавь print.'));
          if(task&&value!==String(expected))return message(!value?'Нет вывода. Добавь print.':value.includes('\n')?'Выведи только одно число.':task.final?'Ответ не совпал. Проверь формулу и границы цикла.':'Ответ не совпал. '+help,'error');
          if(value!==String(answers[j]))return message(prefix+' → '+value.slice(0,60)+'. '+(value.includes('\n')?'Убери лишний print. Тренажёр сам выводит результат.':value==='None'?'Добавь return в эту ветвь.':j?'Проверь выражение и аргумент вызова.':'Проверь значение базового случая.'),'error');
        }
        state.done[i]=state.code[i]=area.value;save();refresh();
        message(success,'ok');
      });
    }
    primary.onclick=()=>{
      if(answers&&!passed())return run(true);
      if(i<steps.length-1)return draw(order[pos+1]);
      const missing=steps.findIndex((s,j)=>s[6]&&state.done[j]==null);
      if(missing>=0){draw(missing);get('output').textContent='Осталось выполнить это задание.';return;}
      get('article').innerHTML='<small>Рекурсия</small><h1>Урок завершён</h1><p>Решено 11 задач, включая три самостоятельные из банка ЕГЭ № 16. Для больших аргументов заполняй список от известных значений. При вычитании ищи общее слагаемое, при делении — общий множитель.</p>';
      primary.textContent='Банк задач →';
      primary.onclick=()=>{location.hash='/ege/16';};
      get('#back').onclick=()=>draw(i);
    };
    get('#run').onclick=()=>run(false);
    get('#restore').onclick=()=>{
      if(area.value!==sample&&confirm('Вернуть исходный код этого шага? Текущая правка будет потеряна.')){
        area.value=sample;area.oninput();area.focus();
      }
    };
    highlight();refresh();
    message(passed()?success:prompt,passed()?'ok':'');
    root.scrollTop=0;window.scrollTo(0,0);
  }
  function keys(e){
    if(e.key==='Escape'&&!get('dialog').open)wide(false);
    if(e.target.closest('textarea,select,input,button')||e.altKey||e.ctrlKey)return;
    if(e.key==='ArrowLeft')get('#back')?.click();
    if(e.key==='ArrowRight'&&state.i!==order.at(-1))draw(order[order.indexOf(state.i)+1]);
  }
  const screenChanged=()=>wide(false);
  document.addEventListener('fullscreenchange',screenChanged);
  draw(state.i);
  document.addEventListener('keydown',keys);
  return ()=>{document.removeEventListener('fullscreenchange',screenChanged);wide(false);stop?.();root.classList.remove('rLab');document.body.classList.remove('recOpen');document.removeEventListener('keydown',keys);};
}

export {styles, icon, tones, kinds};
export function deskView(){return `<div class="desk"><div class="tools"><svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="#79bdff" d="M6 4Q6 1 12 1t6 3v6H9q-4 0-4 6H2Q0 16 0 11t3-5h9V5H6Z"/><path fill="#ffd476" transform="rotate(180 12 12)" d="M6 4Q6 1 12 1t6 3v6H9q-4 0-4 6H2Q0 16 0 11t3-5h9V5H6Z"/><circle cx="9" cy="3" r="1"/><circle cx="15" cy="21" r="1"/></svg>main.py<button id="restore" title="Восстановить исходный код" aria-label="Восстановить исходный код">${icon('M3 4v6h6M3 10a9 9 0 1 1 2 8')}</button><button id="run" title="Запустить (Ctrl + Enter)">${icon('M6 4l13 8-13 8Z')}Запустить</button></div>
      <div class="editor"><div class="nums" aria-hidden="true"></div><div class="paint" aria-hidden="true"></div><textarea aria-label="Код Python" spellcheck="false" wrap="off" autocapitalize="off" autocomplete="off"></textarea></div>
      <div class="terminal">${icon('M4 5l7 7-7 7M13 18h7')}Терминал</div><output aria-live="polite"></output></div>`;}
export function bindEditor(root,area,paint,nums,task){
    const sync=()=>{paint.scrollTop=nums.scrollTop=area.scrollTop;paint.scrollLeft=area.scrollLeft;};
    function highlight(){
      const lines=area.value.split('\n');
      nums.textContent=lines.map((_,k)=>k+1).join('\n');
      paint.replaceChildren();
      lines.forEach((line,k)=>{
        const span=document.createElement('span');
        const link=task?.mail ? '' : task?(/^\s*f\s*=|^\s*f\[1\]\s*=/.test(line)?'baseCase':/f\[n\]\s*=/.test(line)?'callCase':''):/^\s*if\b/.test(line)||/^\s*return\b/.test(line)&&!line.includes('f(')?'baseCase':line.includes('return')?'callCase':'';
        span.className='line '+link;
        const tokens=line.match(/#.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[a-zA-Z_]\w*|\d+|\s+|./gu)||[' '];
        tokens.forEach((token,j)=>{
          const part=document.createElement('span');
          part.className=!j&&!token.trim()?'indent':token.startsWith('#')?'comment':/^(def|return|if|else|elif|for|in|while|and|or|not|import|from|with|as)$/.test(token)?'kw':/^["'0-9]/.test(token)?'lit':tokens[j+1]==='('?'fn':'';
          part.textContent=token;
          span.append(part);
        });
        paint.append(span,document.createTextNode('\n'));
      });
      cursor();
      sync();
    }
    function cursor(){
      const n=area.value.slice(0,area.selectionStart).split('\n').length-1;
      [...paint.children].forEach((el,j)=>el.classList.toggle('current',j===n));
    }
    function link(name){
      root.querySelectorAll('.baseCase,.callCase').forEach(el=>el.classList.toggle('linked',!!name&&el.classList.contains(name)));
    }
    for(const row of root.querySelectorAll('[data-link]')){
      row.onfocus=row.onmouseenter=()=>link(row.dataset.link);
      row.onblur=row.onmouseleave=()=>link('');
    }
    area.onmousemove=e=>{
      const y=e.clientY-area.getBoundingClientRect().top+area.scrollTop;
      const row=paint.children[Math.floor(y/parseFloat(getComputedStyle(area).lineHeight))];
      link(row?.classList.contains('baseCase')?'baseCase':row?.classList.contains('callCase')?'callCase':'');
    };
    area.onmouseleave=()=>link('');
    area.onkeyup=area.onmouseup=area.onselect=cursor;
    area.onscroll=sync;
    return highlight;
}
