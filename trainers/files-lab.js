import {execute} from './python/runner.js';
import {styles, icon, tones, kinds, deskView, bindEditor} from './recursion-lab.js';
import {mount as archive} from './files.js';

const controls = {
  20: [[1, 17, 5, 33, 6, 9, 1], "5 39"],
  24: [[2, 57, 4, 112, 5, 6, 2], "5 8"],
  3: [[-100, -100, 1, -1, 3, 100, -101], "5 2"],
  23: [[-32, -32, 1, -1, 3, 32, -33], "5 2"],
  4: [[-33, 33, 33, 66, 2, 35], "3 99"],
  12: [[-35, 35, 35, 70, 2, 37], "3 105"],
  11: [[10, 20, 110, 99, 1, 100, 10], "3 130"],
  33: [[11, 20, 120, 99, 198, 100, 98], "2 297"],
  37: [[912, 12, 100, 112, 800, 1, 12], "3 212"],
  36: [[999, -9, 10, 19, 29, 100, -9], "4 181"],
  32: [[1015, 5, 1, 1000, 9, 6, 9999, 10000, 1], "5 20005"],
  29: [[9913, -100, 999, 1, 100, 200, 300, 9], "4 1100"],
  1: [[9003, -1003, 2003, 9999, 1003, 9993, 2], "4 20995"],
  2: [[9009, -1009, 2009, 99, 1009, 9999, 2], "2 3117"],
  8: [[128, -100, 1, 100, 283, 1, 0, 100], "4 284"],
  18: [[-50, -10, -20, -2, 1, -3], "4 4"],
  19: [[90043, -10043, 10, 100, 12043, 1, 2], "4 100871949"],
  16: [[-115, -300, -200, -400, 50, 400, 700, 600], "4 34500"],
};
const openFile = "f = open('17.txt')";
const read = `${openFile}
a = [int(s) for s in f]
f.close()`;
const pairLoop = 'for i in range(len(a) - 1):';
const pairs = `sum_par = []
${pairLoop}`;
const end = `        sum_par.append(a[i] + a[i+1])
print(len(sum_par), max(sum_par))`;
const tripleLoop = 'for i in range(len(a) - 2):';
const triples = `sum_troek = []
${tripleLoop}
    troika = [a[i], a[i+1], a[i+2]]`;
const tripleEnd = `        sum_troek.append(a[i] + a[i+1] + a[i+2])
print(len(sum_troek), max(sum_troek))`;
const data = [4,-7,8,2,5];
const steps = [
  {id:'read',kind:0,title:'Заполняем список циклом',text:'В файле 17.txt каждое число записано на отдельной строке. Открываем файл и создаём пустой список a. Цикл читает по одной строке s. Команда int(s) превращает её в число, а append добавляет это число в список. После чтения закрываем файл. Запусти программу.',code:`${openFile}
a = []
for s in f:
    a.append(int(s))
f.close()
print(a)`},
  {id:'generator',kind:1,title:'Тот же список в одну строку',text:'Вместо пустого списка, цикла и append запишем генератор списка. В квадратных скобках сначала укажем, что добавить — int(s). Затем укажем, откуда брать строки — for s in f. Запусти код и сравни список с предыдущим. Дальше будем читать числа этим способом.',code:read+'\nprint(a)'},
  {id:'sum',kind:2,title:'Проверь чтение',text:'Замени многоточие и выведи два числа через пробел — количество элементов списка и их сумму. Используй len и sum.',code:read+'\nprint(...)',answer:'5 12',test:[[-2,3,1],'3 2']},
  {id:'neighbors',kind:1,title:'Почему len(a) − 1?',text:'Берём a[i] и его правого соседа a[i+1]. Сначала это 4 и −7, затем −7 и 8. Последняя пара — 2 и 5. Число 5 входит в неё вторым, а начать новую пару не может. Справа чисел уже нет. Поэтому из пяти чисел получаем четыре пары. range(len(a) - 1) даёт индексы 0, 1, 2, 3.',code:read+'\n'+pairLoop+'\n    print(a[i], a[i+1])'},
  {id:'collect',kind:1,title:'Куда записывать суммы?',text:'До цикла создаём пустой список sum_par. Для каждой пары сразу добавляем в него сумму двух соседей. Пары 4 и −7, −7 и 8 дадут первые две суммы −3 и 1. После цикла len(sum_par) покажет количество пар, а max(sum_par) — наибольшую сумму. Запусти код.',code:read+'\n'+pairs+'\n    sum_par.append(a[i] + a[i+1])\nprint(sum_par)\nprint(len(sum_par), max(sum_par))'},
  {id:'fix',kind:2,title:'Верни пропущенную пару',text:'В границе цикла ошибка. Исправь её, чтобы в sum_par попали суммы всех соседних пар. Выведи количество пар и максимальную сумму через пробел. Одинаковые суммы учитывай каждый раз.',code:read+'\n'+pairs.replace('- 1','- 2')+'\n    sum_par.append(a[i] + a[i+1])\nprint(...)',answer:'4 10',test:[[-8,-2,-1],'2 -3']},
  {id:'filter',kind:1,title:'Сохраняем только подходящие суммы',data:[4,-7,3,8,2],text:'Оставим пары, где хотя бы одно число чётное. Теперь append стоит внутри if. Пара −7 и 3 не подходит, её сумма в sum_par не попадёт. Пара 8 и 2 подходит сразу по двум признакам, но её сумму запишем один раз. Убери # перед print и посмотри, какие пары проверяет программа.',code:read+'\n'+pairs+'\n    # print(a[i], a[i+1])\n    if a[i] % 2 == 0 or a[i+1] % 2 == 0:\n'+end}
];
const examples = [
  [3,19,35,10,7], [-100,4,-3,100,2], [33,66,33,33,1],
  [10,100,20,11,9], [912,12,100,112,800], [1015,5,1,1000,9,6],
  [9003,-1003,2003,9999,1003], [128,-100,1,100,283]
];
const variants = [
  'Если нужен максимум среди кратных 19, отбери их до цикла через max([x for x in a if x % 19 == 0]). Сравнение x > m и проверка кратности x % m == 0 решают разные задачи.',
  'Сумму кратных даёт sum([x for x in a if x % 100 == 0]). Здесь требуется их количество. Сравни эти две записи на числах 100, 200 и 7.',
  'Для пары 33 и 33 разность равна нулю. Убери a[i] != a[i+1], запусти код и сравни количество пар. Затем восстанови пример.',
  'Если делитель должен ещё и оканчиваться на 7, добавь это условие при поиске m. Для самих чисел пары проверяй только признаки из условия пары.',
  'Для −19 последняя цифра равна 9, хотя −19 % 10 в Python даёт 1. Применяй abs до взятия остатка.',
  'Когда k — число подходящих элементов, «ни одного» означает k == 0, «не более двух» означает k <= 2, а «хотя бы один» означает k >= 1.',
  'Иногда в тройке ищут любое число с окончанием 3, а порог выбирают только из пятизначных с окончанием 3. Для разных требований нужны разные проверки.',
  'Сумму отрицательных чисел всего файла даёт sum([x for x in a if x < 0]). Минимум и максимум тройки пересчитывай внутри цикла.'
];
const goals = [
  'У одного или обоих чисел остаток при делении на 16 равен минимуму файла.',
  'Хотя бы одно число отрицательно, а сумма меньше количества кратных 100 в файле.',
  'Числа различны, модуль разности кратен наименьшему положительному кратному 33 в файле.',
  'Ровно одно число двузначное, сумма кратна наименьшему двузначному числу файла.',
  'Ровно одно число оканчивается на 12. Квадрат суммы меньше квадрата наибольшего числа файла с таким окончанием.',
  'Ровно одно число четырёхзначное. Сумма не меньше наибольшего числа файла с окончанием 15.',
  'Ровно два числа четырёхзначные с окончанием 3. Сумма больше максимального такого числа в файле.',
  'Есть трёхзначное число. Среднее положительно и меньше наибольшего числа файла с окончанием 28.'
];
function block(group,title,text,code,practice,solo){
  steps.push({id:'guide'+group,kind:1,group,title,text,code:read+'\n'+code,data:examples[group-1],example:true});
  steps.push({id:'bank'+practice,kind:2,group,title:'Практика. '+title,bank:practice,code:read+'\n'+(group===1?'mina = min(a)\n':'')+(group<=2?pairs+'\n    if ...:\n'+end:group<=4?pairs+'\n':'')});
  steps.push({id:'bank'+solo,kind:3,group,title:'Самостоятельно. '+title,bank:solo,code:''});
}
block(1,'Остаток от деления','До цикла пишем mina = min(a). Поиск минимума требует просмотра всего списка. Если вызывать min(a) внутри if, Python будет просматривать список заново для каждой пары. С переменной mina этот поиск выполняется всего один раз. В паре 19 и 35 оба остатка равны 3. В sum_par добавим одну сумму — 54.',
`mina = min(a)
${pairs}
    if a[i] % 16 == mina or a[i+1] % 16 == mina:
${end}`,20,24);
block(2,'Знак и ограничение суммы','Сначала собираем все кратные 100. Длина этого списка — нужное количество k. В цикле проверяем, отрицательно ли хотя бы одно число пары. Скобки объединяют две проверки знака. Ограничение суммы относится к обоим случаям.',
`k = len([x for x in a if x % 100 == 0])
${pairs}
    if (a[i] < 0 or a[i+1] < 0) and a[i] + a[i+1] < k:
${end}`,3,23);
steps.push({id:'threshold',kind:1,title:'Как найти делитель до цикла?',data:[-35,0,70,12,35,105],text:'Нужен минимум среди положительных чисел, кратных 35. Сначала собери их обычным циклом и посмотри на список. Затем замени первые четыре строки после f.close() одной строкой из комментария. В обоих случаях минимум ищем только один раз.',code:read+`
numbers = []
for x in a:
    if x > 0 and x % 35 == 0:
        numbers.append(x)
# numbers = [x for x in a if x > 0 and x % 35 == 0]
print(numbers)
m = min(numbers)
print(m)`});
block(3,'Кратность разности','Теперь отбираем положительные кратные 33. Список можно сразу передать в min. Модуль разности даёт abs. Ноль делится на любой ненулевой делитель, поэтому равные числа исключаем отдельно.',
`m = min([x for x in a if x > 0 and x % 33 == 0])
${pairs}
    if a[i] != a[i+1] and abs(a[i] - a[i+1]) % m == 0:
${end}`,4,12);
block(4,'Ровно одно двузначное','Для натуральных чисел границы от 10 до 99 включительно. Сравни два логических значения через !=. Они различаются, только когда условие верно для одного числа. Кратность проверяем у суммы.',
`m = min([x for x in a if 10 <= x <= 99])
${pairs}
    one = (10 <= a[i] <= 99) != (10 <= a[i+1] <= 99)
    if one and (a[i] + a[i+1]) % m == 0:
${end}`,11,33);
block(5,'Два вида квадратов','Для 3 и 4 квадрат суммы равен 49, а сумма квадратов равна 25. В первом случае пишем (a[i] + a[i+1])**2, во втором — a[i]**2 + a[i+1]**2. В этом примере квадрат нужен только для проверки. В sum_par добавляем саму сумму.',
`m = max([x for x in a if abs(x) % 100 == 12])
${pairs}
    one = (a[i] % 100 == 12) != (a[i+1] % 100 == 12)
    if one and (a[i] + a[i+1])**2 < m**2:
${end}`,37,36);
steps.push({id:'three',kind:1,title:'Почему теперь len(a) − 2?',text:'Для тройки нужны два соседа справа. Последняя тройка — 8, 2, 5. Начать с 2 уже нельзя, справа осталась только 5. У самой 5 справа чисел нет. Поэтому исключаем две последние позиции как начало тройки. Из пяти чисел получаем три тройки с начальными индексами 0, 1, 2.',code:read+'\n'+tripleLoop+'\n    print(a[i], a[i+1], a[i+2])'});
steps.push({id:'threeSum',kind:2,title:'От пар к тройкам',text:'Переделай программу для пар. Исправь границу цикла и добавь третье число к сумме. Сохрани суммы всех соседних троек в sum_troek. Выведи количество троек и самую большую сумму.',code:read+'\nsum_troek = []\n'+pairLoop+'\n    sum_troek.append(a[i] + a[i+1])\nprint(len(sum_troek), max(sum_troek))',answer:'3 15',test:[[-8,2,-1],'1 -7']});
block(6,'Тройки и число цифр','На каждом шаге составляем список troika из трёх соседних чисел. Из него выбираем четырёхзначные и считаем их через len. В тройке 5, 1, 1000 такое число одно. Если сумма не меньше m, добавляем её в sum_troek.',
`m = max([x for x in a if x % 100 == 15])
${triples}
    k = len([x for x in troika if 1000 <= abs(x) <= 9999])
    if k == 1 and a[i] + a[i+1] + a[i+2] >= m:
${tripleEnd}`,32,29);
block(7,'Два признака у одного числа','Число −1023 четырёхзначное и оканчивается на 3. Проверяем оба признака у одного числа. Функция ok возвращает True или False. Используем её для всего списка и для каждой тройки. При поиске максимума сохраняем знак числа.',
`def ok(x):
    return 1000 <= abs(x) <= 9999 and abs(x) % 10 == 3
m = max([x for x in a if ok(x)])
${triples}
    k = len([x for x in troika if ok(x)])
    if k == 2 and a[i] + a[i+1] + a[i+2] > m:
${tripleEnd}`,1,2);
block(8,'Среднее и произведение','Среднее трёх чисел получаем делением суммы на 3. Для произведения крайних по величине чисел вычисли min(troika) * max(troika). Если нужен модуль максимума, бери abs(max(sum_troek)). Для сумм −8 и −2 это 2.',
`m = max([x for x in a if abs(x) % 100 == 28])
${triples}
    k = len([x for x in troika if 100 <= abs(x) <= 999])
    if k >= 1 and 0 < (a[i] + a[i+1] + a[i+2]) / 3 < m:
${tripleEnd}`,8,18);
steps.push({id:'metrics',group:8,kind:1,title:'Что записать в ответ?',text:'У одной тройки есть несколько характеристик. Для −2, −3, −4 сумма квадратов равна 29, произведение минимума и максимума равно 8. У всех чисел один знак, если минимум положителен или максимум отрицателен. Сравни вывод для каждой тройки.',code:read+`\n${tripleLoop}
    troika = [a[i], a[i+1], a[i+2]]
    q = sum([x**2 for x in troika])
    p = min(troika) * max(troika)
    same = min(troika) > 0 or max(troika) < 0
    print(troika, q, p, same)`,data:[-2,-3,-4,1,2,3]});
for(const bank of [19,16])steps.push({id:'bank'+bank,group:8,kind:3,title:'Итоговая задача '+(bank===19?1:2),bank,code:''});

const logo = '<svg width="40" height="42" viewBox="0 0 40 42" aria-hidden="true"><path fill="#438ac0" d="M5 6h21l10 10v24H5z"/><path fill="#a4d9ff" d="M5 2h21l10 10v24H5z"/><path fill="#fff" d="M26 2v11h10"/><path stroke="#265881" stroke-width="3" d="M11 16h10M11 22h19M11 28h13"/></svg>';
const css = styles.replaceAll('#rec16','#file17')+`
#file17.rLab .foot .primary{border-radius:12px}
#file17 .rail button.started:before{opacity:.65;border-bottom:2px dashed var(--tone)}
#file17 .fileInfo{font-size:16px;color:#b9c9de;overflow-wrap:anywhere}
#file17 .fileInfo a,#file17 article a{color:#9ed4ff}
#file17 .pair>div{min-width:0}
#file17 .pair p{overflow-wrap:anywhere}
#file17 .rail button{min-width:0}
#file17 .bar b{font-size:clamp(16px,3vw,23px)}
@media(max-width:600px){#file17 .rail{display:grid;grid-template-columns:repeat(19,1fr);gap:0 4px}#file17 .bar{gap:4px}#file17 .tag{display:none}}
`;
const order=steps.map(t=>t.id);
export function mount(root,bank,groups){
  const key='sborka.files.lab.v1';
  let cleanup;
  function showArchive(){
    cleanup();
    root.innerHTML='<button id="resume17">← К уроку ЕГЭ № 17</button><div id="filelab"></div>';
    const unmount=archive(root.querySelector('#filelab'));
    root.querySelector('#resume17').onclick=()=>{unmount();cleanup=mount(root,bank,groups);};
    cleanup=unmount;
  }

  const storage=window.sborkaStudy?.storage ?? localStorage;
  let state={i:order[0],code:{},done:{}}, stop;
  try {state=JSON.parse(storage.getItem(key)) || state;} catch {}
  // Replace only untouched starter code from the first edition.
  if(!state.indexedEdition){
    const original = {
    "read": "with open('17.txt') as f:\n    a = []\n    for line in f:\n        a.append(int(line))\nprint(a)",
    "sum": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nprint(...)",
    "neighbors": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    print(x, y, s)",
    "fix": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 2):\n    x, y = a[i], a[i+1]\n    s = x + y\n    r.append(s)\nprint(...)",
    "filter": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    if x % 2 == 0 or y % 2 == 0:\n        r.append(s)\nprint(len(r), max(r))",
    "guide1": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nm = min(a)\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    if x % 16 == m or y % 16 == m:\n        r.append(s)\nprint(len(r), max(r))",
    "bank20": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    if ...:\n        r.append(s)\nprint(len(r), max(r))",
    "guide2": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nk = sum(v % 100 == 0 for v in a)\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    if min(x, y) < 0 and s < k:\n        r.append(s)\nprint(len(r), max(r))",
    "bank3": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    if ...:\n        r.append(s)\nprint(len(r), max(r))",
    "guide3": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nm = min(v for v in a if v > 0 and v % 33 == 0)\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    if x != y and abs(x-y) % m == 0:\n        r.append(s)\nprint(len(r), max(r))",
    "bank4": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n",
    "guide4": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nm = min(v for v in a if 10 <= v <= 99)\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    one = (10 <= x <= 99) != (10 <= y <= 99)\n    if one and s % m == 0:\n        r.append(s)\nprint(len(r), max(r))",
    "bank11": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n",
    "guide5": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nm = max(v for v in a if abs(v) % 100 == 12)\nr = []\nfor i in range(len(a) - 1):\n    x, y = a[i], a[i+1]\n    s = x + y\n    one = (x % 100 == 12) != (y % 100 == 12)\n    if one and s**2 < m**2:\n        r.append(s)\nprint(len(r), max(r))",
    "bank37": "with open('17.txt') as f:\n    a = [int(line) for line in f]\n",
    "guide6": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nm = max(v for v in a if v % 100 == 15)\nr = []\nfor i in range(len(a) - 2):\n    w = a[i:i+3]\n    s = sum(w)\n    k = sum(1000 <= abs(v) <= 9999 for v in w)\n    if k == 1 and s >= m:\n        r.append(s)\nprint(len(r), max(r))",
    "bank32": "with open('17.txt') as f:\n    a = [int(line) for line in f]\n",
    "guide7": "with open('17.txt') as f:\n    a = [int(line) for line in f]\ndef ok(v):\n    return 1000 <= abs(v) <= 9999 and abs(v) % 10 == 3\nm = max(v for v in a if ok(v))\nr = []\nfor i in range(len(a) - 2):\n    w = a[i:i+3]\n    s = sum(w)\n    if sum(ok(v) for v in w) == 2 and s > m:\n        r.append(s)\nprint(len(r), max(r))",
    "bank1": "with open('17.txt') as f:\n    a = [int(line) for line in f]\n",
    "guide8": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nm = max(v for v in a if abs(v) % 100 == 28)\nr = []\nfor i in range(len(a) - 2):\n    w = a[i:i+3]\n    s = sum(w)\n    k = sum(100 <= abs(v) <= 999 for v in w)\n    if k >= 1 and 0 < s / 3 < m:\n        r.append(s)\nprint(len(r), max(r))",
    "bank8": "with open('17.txt') as f:\n    a = [int(line) for line in f]\n",
    "metrics": "with open('17.txt') as f:\n    a = [int(line) for line in f]\nr = []\nfor i in range(len(a) - 2):\n    w = a[i:i+3]\n    s = sum(w)\n    q = sum(v**2 for v in w)\n    p = min(w) * max(w)\n    same = min(w) > 0 or max(w) < 0\n    print(w, q, p, same)"
};
    for(const step of steps){
      if(state.done[step.id]==null && state.code[step.id]===original[step.id]){
        if(original[step.id]!=null)delete state.code[step.id];
      }
    }
    state.indexedEdition=true;
  }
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
    const task=steps[pos], item=bank[task.bank-1];
    const sample=task.code;
    const graded=task.kind>=2;
    const prompt='Вывод программы';
    const success='Верно. Оба теста пройдены.';
    const passed=()=>state.done[i]!=null;
    const navigation=render=>steps.map((t,j)=>render((t.group?t.group+'. ':'')+t.title,t.id,j+1)).join('');
    const kind=id=>steps[order.indexOf(id)].kind;
    const status=id=>state.done[id]!=null?'Решено':state.code[id]!=null?'Начато':'';
    if(state.code[i]==null)state.code[i]=sample;
    save();

    const menu=navigation((name,j,num)=>`<button data-step="${j}" style="--tone:${tones[kind(j)]}" ${j===i?'aria-current="step"':''}><span class="index">${state.done[j]!=null?'✓':num}</span>${name} <small>${status(j)}</small></button>`);
    root.style.setProperty('--tone',tones[kind(i)]);
    root.innerHTML=`<style>${css}</style>
      <div class="bar"><a href="#/train" title="К тренажёрам" aria-label="К тренажёрам">${logo}</a><b>Файлы в Python</b><span class="tag">ЕГЭ № 17</span>
      <button id="contents" aria-label="Содержание урока" aria-haspopup="dialog">${icon('M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1')}<span>Содержание</span></button>
      ${'<button id="expand" aria-label="Полноэкранный режим" title="Полноэкранный режим">'+icon('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6')+'</button>'}</div>
      <dialog aria-label="Содержание урока"><div class="menuTitle"><b>Содержание урока</b><button id="close" aria-label="Закрыть">${icon('M5 5l14 14M19 5L5 19')}</button></div>${menu}<button id="results17">Итоги</button><button id="archive">Дополнительно. Методы чтения файла →</button></dialog>
      <div class="rail" role="navigation" aria-label="Этапы урока">${navigation((name,j,num)=>`<button title="${num}. ${kinds[kind(j)]} — ${name}" aria-label="${num}. ${name} ${status(j)}" style="--tone:${tones[kind(j)]}" data-step="${j}" class="${state.done[j]!=null?'solved':state.code[j]!=null?'started':''}" ${i===j?'aria-current="step"':''}></button>`)}</div>

      <article><div class="pair"><div><small>${task.group?'Прототип '+task.group+' из 8 / ':''}${kinds[task.kind]}</small>
      <h1>${task.title}</h1>
      <div class="fileInfo">${item?'<a download="17.txt" href="'+item.files[0].path+'">17.txt ↓</a> &nbsp; '+item.source:'17.txt &nbsp; '+(task.data||data).join(', ')+' (по одному числу в строке)'}</div>
      ${task.text?'<p>'+task.text+'</p>':''}
      ${task.example?'<p><b>Учебный пример.</b> '+goals[task.group-1]+' Найди количество подходящих '+(task.group<6?'пар':'троек')+' и наибольшую сумму.</p><details><summary>Как меняется условие</summary><p>'+variants[task.group-1]+'</p></details>':item?.body||''}
      ${graded&&item?'<p class="fileInfo">Файл уже подключён. Выведи оба числа через пробел. Проверка запустит код и на другом файле.</p>':''}
      </div>${deskView()}</div></article>
      <div class="foot">${pos>0?'<button id="back">← Назад</button>':''}<button class="primary"></button></div>`;
    const area=get('textarea'), paint=get('.paint'), nums=get('.nums'), out=get('output'), primary=get('.primary');
    if(pos>0)get('#back').onclick=()=>draw(order[pos-1]);
    const dialog=get('dialog');
    get('#contents').onclick=()=>{dialog.showModal();get('dialog [aria-current]').scrollIntoView({block:'center'});};
    get('#close').onclick=()=>dialog.close();
    get('#results17').onclick=()=>{dialog.close();totals();};
    get('#archive').onclick=()=>{dialog.close();showArchive();};
    root.querySelectorAll('[data-step]').forEach(btn=>btn.onclick=()=>draw(btn.dataset.step));
    get('#expand').onclick=()=>{
      if(document.fullscreenElement)return document.exitFullscreen();
      if(root.classList.contains('wide'))return wide(false);
      if(!document.fullscreenEnabled)return wide(true);
      root.requestFullscreen().catch(()=>{if(root.classList.contains('rLab'))wide(true);});
      fallback=setTimeout(()=>{if(!document.fullscreenElement&&root.isConnected&&root.classList.contains('rLab'))wide(true);},450);
    };

    area.value=state.code[i]??sample;
    area.setSelectionRange(0,0);
    const highlight=bindEditor(root,area,paint,nums,{mail:true});
    function refresh(){
      primary.textContent=graded&&!passed()?'Проверить':pos===steps.length-1?'Итоги':'Далее →';
      get('dialog [aria-current] .index').textContent=passed()?'✓':pos+1;
      get('dialog [aria-current] small').textContent=status(i);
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


    async function run(check){
      const code=area.value;
      if(!code.trim())return message('Напиши программу и выведи результат через print.','error');
      if(/(^|[^.])\.\.\./m.test(code))return message('Замени многоточие своим кодом.','error');
      primary.disabled=get('#run').disabled=true;
      const request=new AbortController();
      stop=()=>request.abort();
      message('Подготовка файла…');
      const pack=a=>a.join('\n')+'\n';
      let input=pack(task.data||data);
      if(item){
        try{
          const res=await fetch(item.files[0].path,{signal:request.signal});
          if(!res.ok)throw Error();
          input=await res.text();
          if(!/^[\s\d+-]+$/.test(input))throw Error();
        }catch{
          if(request.signal.aborted)return;
          cancel();return message('Не удалось загрузить 17.txt. Повтори запуск.','error');
        }
      }
      if(request.signal.aborted)return;
      const cases=[input], answers=[item?.answer||task.answer];
      if(check){
        const [values,answer]=task.test||controls[task.bank];
        cases.push(pack(values));answers.push(answer);
      }
      const setup="with open('17.txt', 'w') as _file:\n    _file.write(__import__('sys').stdin.read())\n";
      const record=ok=>window.sborkaStudy?.record('files',i,code,ok);
      stop=execute(setup+code,cases,result=>{
        if(result.loading||result.running)return message(result.running?'Выполнение…':'Загрузка Python…');
        cancel();
        if(result.error)return message(result.error,'error');
        const hints={IndexError:'Проверь, существует ли последний сосед.',SyntaxError:'Проверь скобки и двоеточия.',NameError:'Проверь имена переменных.',FileNotFoundError:'Используй имя 17.txt.',IndentationError:'Проверь отступы.',ValueError:'Проверь преобразование строк и пустые списки.',TypeError:'Проверь типы данных.',Limit:'Слишком много вывода.'};
        for(const [j,r] of result.results.entries()){
          const prefix=j?'Дополнительный файл. ':'';
          if(r.kind){
            if(check)record(false);
            return message(prefix+'Строка '+Math.max(1,r.line-2)+'. '+(hints[r.kind]||r.kind+': '+r.detail),'error');
          }
          const value=r.output.trim();
          if(!check)return message(value.slice(0,600)||'Нет вывода. Добавь print.');
          if(value.replace(/\s+/g,' ')!==answers[j]){
            record(false);
            return message(prefix+(!value?'Нет вывода. Добавь print.':'Получено '+value.slice(0,60)+'. Проверь условие и порядок двух чисел.'),'error');
          }
        }
        state.done[i]=code;save();refresh();message(success,'ok');record(true);
      });
    }
    primary.onclick=()=>{
      if(graded&&!passed())return run(true);
      if(pos<steps.length-1)return draw(order[pos+1]);
      totals();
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

  function totals(){
    stop?.();
    const tasks=steps.filter(t=>t.kind>=2);
    const count=list=>list.filter(t=>state.done[t.id]!=null).length+' из '+list.length;
    get('article').innerHTML='<h1>Итоги</h1><p>Решено '+count(tasks)+'. Самостоятельно — '+count(tasks.filter(t=>t.kind===3))+'.</p>'+Array.from({length:8},(_,j)=>{
      const list=tasks.filter(t=>t.group===j+1);
      const next=list.find(t=>state.done[t.id]==null);
      return '<button data-next="'+(next||list[0]).id+'">'+(j+1)+'. '+steps.find(t=>t.group===j+1).title+' — '+count(list)+'</button>';
    }).join('');
    root.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>draw(b.dataset.next));
    const more=groups.map((group,j)=>{
      const links=group.ids.filter(n=>!controls[n]).map(n=>
        '<a href="#/ege/17/'+n+'">Задача '+n+'</a>');
      return links.length?'<p>Прототип '+(j+1)+' — '+links.join(', ')+'</p>':'';
    });
    get('article').insertAdjacentHTML('beforeend','<details><summary>Остальные задачи банка</summary>'+more.join('')+'</details>');
    get('.primary').disabled=false;
    get('.primary').textContent='Банк № 17 →';
    get('.primary').onclick=()=>location.hash='/ege/17';
    if(!get('#back'))get('.foot').insertAdjacentHTML('afterbegin','<button id="back">← Назад</button>');
    get('#back').onclick=()=>draw(state.i);
    root.scrollTop=0;window.scrollTo(0,0);
  }
  function keys(e){
    if(e.key==='Escape'&&!get('dialog').open)wide(false);
    if(get('dialog').open)return;
    if(e.target.closest('textarea,select,input,button')||e.altKey||e.ctrlKey)return;
    if(e.key==='ArrowLeft')get('#back')?.click();
    if(e.key==='ArrowRight'&&state.i!==order.at(-1))draw(order[order.indexOf(state.i)+1]);
  }
  const screenChanged=()=>wide(false);
  document.addEventListener('fullscreenchange',screenChanged);
  draw(order.includes(state.i)?state.i:order[0]);
  document.addEventListener('keydown',keys);
  cleanup=()=>{document.removeEventListener('fullscreenchange',screenChanged);wide(false);stop?.();root.classList.remove('rLab');document.body.classList.remove('recOpen');document.removeEventListener('keydown',keys);};
  return ()=>cleanup();
}
