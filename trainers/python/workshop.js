import * as first from './first-lesson.js';
import * as second from './second-lesson.js';
import * as third from './third-lesson.js';
import * as fourth from './fourth-lesson.js';

// The original arrays remain the source of lesson text, notes and assessment IDs.
const chapters = {
  '01': {program:'Знакомство с языком', print:'Вывод на экран', input:'Ввод данных', repeat:'Самостоятельная работа'},
  '02': {recall:'Повторение', sep:'Разделитель и окончание строки', names:'Переменные', team:'Стиль и комментарии', badge:'Самостоятельная работа'},
  '03': {review:'Повторение', numbers:'Строки и числа', convert:'Ввод целых чисел', power:'Степени', teams:'Частное и остаток', tens:'Цифры числа', product:'Самостоятельная работа'},
  '04': {warmup:'Повторение', branch:'Ветвление', compare:'Сравнение чисел', independent:'Независимые условия', chain:'Цепочки сравнений', both:'Логическое И', either:'Логическое ИЛИ', negate:'Отрицание и порядок операций', segments:'Самостоятельная работа'},
};
const routes = {
  '01': {
    order: 'program concepts python uses print syntax world lines predict extra-line numbers extra-stars input reading hello extra-team order review repeat extra-reverse',
    changes: {
      program: ["print('Старт')\nprint('Финиш')", '', 'Сегодня ты напишешь программу, которая читает три строки и меняет порядок вывода.\n__Программа__ состоит из команд. Интерпретатор Python выполняет их по порядку, начиная с первой строки. Правила записи команд называют __синтаксисом__.\nНажми «Запустить». Поменяй команды местами и запусти программу снова. Сравни строки в терминале.'],
      python: [null, '', 'Язык Python создал __Гвидо ван Россум__. Название он выбрал в честь британского комедийного шоу «Летающий цирк Монти Пайтона».\nНа Python создают сайты, анализируют данные и автоматизируют работу с файлами. Например, программа может собрать результаты школьных соревнований из нескольких таблиц.\nСкорость работы зависит от задачи и способа решения. При большом числе вычислений программа на Python может уступать программе на C++.'],
      world: ["print('Мир')", 'Измени только текст внутри кавычек.'],
      lines: [null, 'Запусти пример. Перенеси оба сообщения в один вызов print() и сравни расположение чисел.'],
      numbers: ['print(4)\nprint(8)', 'Продолжи программу. Для каждого нового числа добавь команду.'],
      hello: ['name = input()\nprint("Привет,", "name")', 'Сейчас вместо имени появляется слово name. Исправь вторую строку.'],
      order: [null, 'Поменяй местами только команды вывода. Проверь на двух разных словах.'],
    },
  },
  '02': {
    order: 'recall warmup sep date stars custom end planets hello breaks names identify assign trace team style spaces comments hash finish badge route',
    changes: {
      recall: [null, '', 'Соберём табло маршрута. Между остановками нужна стрелка, а после последней остановки восклицательный знак.\nСначала вспомни ввод и вывод. Измени название города и запусти пример. Найди пробел, который print() поставил между словом и городом.'],
      custom: ['s = input()\na = input()\nb = input()\nc = input()\nprint(a, b, c, sep="s")', 'Исправь значение sep. Сейчас выводится буква s.'],
      hello: ['name = input()\nprint("Привет", name)', 'Сначала расставь запятую и пробел. Затем задай окончание строки.'],
      end: [null, 'Сделай так, чтобы третья команда отделяла свои данные от четвёртой одним пробелом.'],
      style: [null, 'Исправь пробелы в первой команде print(). Сравни вывод обеих команд.', 'PEP 8 помогает сделать код единообразным. Сравни две записи одной команды. Во второй скобка стоит сразу после имени функции, а после запятой есть пробел.'],
      comments: [null, 'Отключи одну команду знаком #. Запусти программу и верни команду в работу.'],
    },
  },
  '03': {
    order: 'review numbers strings basic operations priority order convert input vote three sum neighbors price multiples power powers cube teams division groups meters remainder left fruit minutes mixed expression tens units digits reflection product four',
    changes: {
      numbers: [null, '', 'Чтобы выделить цифры числа, сначала научимся отличать число от строки.\nБез кавычек 7 и 10 являются целыми числами. Знак + складывает их. В кавычках это строки, и + соединяет их.\nЗапусти пример. Замени 10 на 0 в обоих выражениях и сравни результаты.'],
      three: ['n = int(input())\nprint(n)\nprint(n + 1)', 'Добавь последнюю команду. Проверь программу на числе −1.'],
      sum: ['a = int(input())\nb = int(input())\nc = input()\nprint(a + b + c)', 'Сравни три строки чтения. Исправь тип последнего слагаемого.'],
      meters: ['cm = int(input())\nprint(cm / 100)', 'При вводе 99 программа выдаёт дробь. Исправь операцию и проверь границу в 100 см.'],
      fruit: ['students = int(input())\nfruit = int(input())', 'Выведи два результата. Проверь случай, когда мандаринов меньше, чем школьников.'],
      digits: [null, 'Проверь этот способ на числе 705.', 'В числе 754 цифра десятков стоит между сотнями и единицами. Оставим две последние цифры: `754 % 100` даёт 54. Отбросим единицы: `54 // 10` даёт 5.'],
    },
  },
  '04': {
    order: 'warmup recall branch indent choice python password progression compare edges access minimum parity twins relation independent languages count positive minimum4 chain interval age threeDigits both andCheck distinct quadrant triangle either rivers outside rook king negate notCheck precedence brackets beautiful conclusion segments leap',
    changes: {
      python: ["answer = input()\nif answer == 'python':\n    print('ДА')\nelse:\n    print('НЕТ')", 'Исправь сравнение. Проверь оба варианта написания слова.'],
      password: ['first = input()\nsecond = input()', 'Сравни значения двух переменных. Добавь ветви для совпадения и несовпадения.'],
      access: ['age = int(input())\nif age > 18:\n    print("Доступ разрешен")\nelse:\n    print("Доступ запрещен")', 'Найди ошибку на границе. Проверь 17, 18 и 19 лет.'],
      independent: [null, '', 'Каждый отдельный if проверяется независимо. Могут сработать сразу несколько блоков.\n__Счётчик__ хранит число совпадений. В начале он равен нулю. При каждом совпадении прибавляем единицу.\nОстаток 0 означает делимость без остатка. Запусти пример для 10, 9 и 15. Проследи, когда меняется счётчик.'],
      count: ['total = 0\na = int(input())\nb = int(input())\nc = int(input())\nif a % 2 == 0:\n    total = total + 1', 'Допиши проверки для двух остальных чисел. Выведи счётчик один раз после всех проверок.'],
      both: [null, 'Проверь пары 12 и 6, 11 и 7, 12 и 7. Затем измени минимальный класс на восьмой.'],
      either: [null, 'Добавь ещё один город. Проверь, что прежние два города по-прежнему подходят.'],
    },
  },
};

function arrange(item) {
  const { order, changes } = routes[item.number];
  const ids = order.split(' ');
  const original = [...item.cards, ...item.reserve];
  const cards = ids.map((id, i) => {
    const source = original.find(c => c.id === id);
    if (source.questions) return source;
    const [starter, action, explanationText] = changes[id] ?? [];
    return {
      ...source,
      title: id === "custom" ? "Свой разделитель" : source.title,
      text: (explanationText ?? source.text).replaceAll(' × ', ' · ') + (action ? '\n' + action : ''),
      code: starter ?? source.code,
      solo: i >= ids.length - 2,
    };
  });
  return { ...item, original: item.cards, cards };
}


import {styles, icon as glyph, tones, menuItem, deskView, bindEditor} from '../recursion-lab.js?v=52';
const notebook = {
  '01': {
    program: 'Программа состоит из команд. Синтаксис языка определяет правила их записи.',
    print: 'Функция `print()` выводит данные на экран. Текст записывают в кавычках, выражение для вычисления пишут без кавычек.',
    lines: 'По умолчанию `print()` разделяет значения пробелом и завершает вывод переводом строки.',
    input: 'Функция `input()` читает одну строку текста. В записи `city = input()` введённая строка сохраняется в переменной city.',
    order: 'Каждый вызов `input()` читает следующую строку. Порядок вывода задаёт последовательность команд `print()`.',
  },
  '02': {
    recall: 'Переменная хранит значение. При выводе имя переменной пишут без кавычек.',
    sep: 'Параметр `sep` задаёт разделитель между значениями одного вызова `print()`. По умолчанию `sep=" "`.',
    end: 'Параметр `end` задаёт окончание вывода. По умолчанию `end="\\n"`. При `end=""` перевод строки отсутствует.',
    breaks: 'Последовательность `\\n` внутри строки обозначает перевод строки. Вызов `print()` без аргументов выводит перевод строки.',
    names: 'Имя переменной может содержать буквы, цифры и знак подчёркивания. Имя не может начинаться с цифры или совпадать с ключевым словом.',
    assign: 'При присваивании сначала вычисляется выражение справа от знака =. Полученное значение присваивается переменной слева.',
    style: 'PEP 8 рекомендует ставить пробел после запятой и с обеих сторон знака присваивания. Именованные аргументы пишут слитно, например `sep=":"`.',
    comments: 'Комментарий начинается со знака # вне строки и продолжается до конца строки программы.',
  },
  '03': {
    numbers: 'Для чисел операция + означает сложение, для строк она означает соединение.',
    basic: 'Операции +, − и * над целыми числами дают целое число. Деление / даёт число с плавающей точкой.',
    priority: 'Скобки меняют порядок вычислений. Умножение и деление выполняются раньше сложения и вычитания.',
    convert: 'Функция `int()` преобразует строку с записью целого числа в целое число. Ввод целого числа записывают так: `n = int(input())`.',
    power: 'Операция ** обозначает возведение в степень. Например, `2 ** 3` равно 8.',
    division: 'Операция // даёт частное, округлённое вниз до целого числа. Например, `23 // 5` равно 4.',
    remainder: 'Операция % даёт остаток от деления. Число a делится на ненулевое число b без остатка, если `a % b == 0`.',
    mixed: 'Операции *, /, // и % имеют одинаковый приоритет и выполняются слева направо.',
    tens: 'Для натурального числа n выражение `n % 10` даёт последнюю цифру, а `n // 10` отбрасывает её.',
    digits: 'Цифра десятков натурального числа n равна `(n % 100) // 10`.',
  },
  '04': {
    branch: 'Ветвление задаёт выбор действий в зависимости от условия. Блок после `if` выполняется, если условие истинно.',
    choice: 'В конструкции `if … else` при истинном условии выполняется первая ветвь, при ложном вторая.',
    compare: 'Сравнение даёт True или False. Знаки <= и >= включают равенство. Для проверки равенства используют ==, для неравенства !=.',
    independent: 'Отдельные операторы if проверяют условия независимо. Счётчик увеличивают при каждом выполнении нужного условия.',
    chain: 'Цепочка `a < x <= b` истинна, когда одновременно выполнены сравнения `a < x` и `x <= b`.',
    both: 'Логическое И (and) истинно, когда оба условия истинны.',
    either: 'Логическое ИЛИ (or) истинно, когда истинно хотя бы одно условие.',
    negate: 'Логическое НЕ (not) меняет значение условия на противоположное.',
    precedence: 'После сравнений выполняется отрицание not, затем and и потом or. Скобки меняют порядок операций.',
  },
};
const typeIndex = c => c.solo ? 3 : c.questions || c.cases ? 2 : c.code && !c.note ? 1 : 0;
const tone = c => tones[typeIndex(c)];
const labStyles = styles.replaceAll('#rec16','#stepikLab') + `
.crumb:has(+ #stepikOpen){display:none}
#main:has(#stepikOpen){padding-block:0}
#stepikOpen:is(:fullscreen,.expanded){background:var(--bg);overflow:auto;padding:1vh 3vw}
#stepikOpen.expanded{position:fixed;inset:0;z-index:9999}
body:has(#stepikOpen.expanded){overflow:hidden}
#stepikLab .lesson-art{display:flex;justify-content:center;align-items:start;gap:22px;align-self:center;flex-wrap:wrap}
#stepikLab .lesson-art figure{margin:0;text-align:center;width:min(42%,154px)}
#stepikLab .lesson-art img{width:100%;height:174px;object-fit:contain;display:block;border-radius:12px}
#stepikLab .lesson-art figcaption{font-size:15px;line-height:1.35;color:#cccfd5;margin-top:8px}
#stepikLab .questions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:16px}
@media(min-width:960px){
 #stepikLab .questions:has(> fieldset:nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:800px){
 #stepikLab.rLab .rail{overflow-x:auto;scrollbar-width:none;padding-inline:4px}
 #stepikLab.rLab .rail button{flex:1 0 22px}
}
#stepikLab .questions fieldset{min-width:0;border:1px solid var(--edge);border-radius:14px;margin:0;padding:16px}
#stepikLab .questions legend{max-width:100%;overflow-wrap:anywhere;white-space:pre-wrap;padding:0 6px}
#stepikLab .questions label{display:flex;align-items:baseline;gap:9px;cursor:pointer;overflow-wrap:anywhere}
#stepikLab .questions code{white-space:pre-wrap;color:#a6e4cc}
#stepikLab .question-code{display:block;margin-top:8px}
#stepikLab .questions input{accent-color:var(--tone)}
#stepikLab .short{width:100%;box-sizing:border-box;font:inherit;background:#14161b;color:inherit;padding:9px;border-radius:8px;border:1px solid #676d77}
#stepikLab .team-profiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}
#stepikLab .team-profiles figure{margin:0;padding:15px;border-left:3px solid var(--tone);background:#22262d}
#stepikLab .team-profiles b{display:block;margin-bottom:8px;color:var(--tone)}
#stepikLab .discussion{max-width:960px}
@media(max-width:600px){#stepikLab .lesson-art img{height:128px}}
#stepikLab .bar b{flex:1}
#stepikLab .bar{gap:8px}
#stepikLab button:not(.rail button){border-radius:14px}
#stepikLab .rail button{min-width:0}
#stepikLab .rail button.started:not([aria-current]):before{opacity:.63}
#stepikLab .pair code{color:#a6e4cc;font: .94em/1.35 Consolas,monospace}
#stepikLab .pair>*{min-width:0;overflow-wrap:anywhere}
#stepikLab .pair strong{color:var(--tone)}
#stepikLab .note{border:1px solid #845c49;background:linear-gradient(115deg,#382b27,#292423);padding:12px 16px;margin:16px 0 0;border-radius:16px;color:#fff4ea;line-height:1.4}
#stepikLab .note b{display:flex;align-items:center;gap:9px;color:#ffc49e;margin-bottom:6px}
#stepikLab summary{color:#ffbf98;cursor:pointer;padding:8px 0}
#stepikLab.rLab .desk textarea.stdin{display:block;position:static;color:var(--text);background:#191d23;height:auto;min-height:2em;padding:4px 16px;border-block:1px solid var(--edge);resize:vertical}
#stepikLab .inputLabel{font-size:15px;color:#bdc6d1;padding:4px 16px}
#stepikLab .example{display:flex;gap:18px;flex-wrap:wrap}
#stepikLab pre{white-space:pre-wrap;overflow-wrap:anywhere;color:#a6e4cc;margin:4px 0}
#stepikLab h3{font-size:1em;margin:10px 0 4px}
#stepikLab .yes{color:#83e5bd}
#stepikLab .no{color:#ffa799}
#stepikLab img,#stepikLab .intervals{max-width:100%;fill:currentColor;text-anchor:middle}
#stepikLab .notes-body button{gap:10px}
#stepikLab .resources{display:grid;grid-template-columns:1fr;gap:8px;margin:10px 0}
#stepikLab .resources .row{display:contents}
#stepikLab .resources button{background:#30353d;justify-content:center;text-align:center;padding:6px}
#stepikLab .notes-body [data-do=restart]{color:#ffb19b;border-top:1px solid var(--edge)}
#stepikLab .notes-body h3{margin-top:16px;color:#ffbd94}
#stepikLab .notes-body p{font-size:17px}
#stepikLab .notes-body small{display:block;color:var(--tone)}
#stepikLab .notes-body small{font-size:13px;text-align:left}
#stepikLab fieldset label{display:block;margin:10px 0}
#stepikLab fieldset{margin-block:12px;padding:12px}
#stepikLab .foot button:last-child{margin-left:auto}
#stepikLab .foot button+button.primary{margin-left:auto}
@media(min-width:801px) and (max-height:820px){
 #stepikLab.rLab article{padding:4px 0 8px}
 #stepikLab.rLab .bar{padding-block:3px}
 #stepikLab.rLab .foot{padding-top:6px}
 #stepikLab.rLab .editor{margin:8px 0}
 #stepikLab.rLab .desk output{min-height:32px;padding:4px 16px}
 #stepikLab.rLab .pair h3{margin:5px 0 0;font-size:16px}
 #stepikLab.rLab .pair .example{font-size:16px}
 #stepikLab.rLab .pair{line-height:1.35}
 #stepikLab.rLab h1{font-size:29px;margin:4px 0 10px}
 #stepikLab.rLab .editor :is(.nums,.paint,textarea){height:10em}
 #stepikLab .pair p{margin:6px 0;line-height:1.4}
 #stepikLab .note{font-size:17px;margin-top:8px;padding:9px 12px}
}
@media(max-width:800px){
 #stepikLab .lesson-art{display:flex;justify-content:center;align-items:start;gap:22px;align-self:center;flex-wrap:wrap}
#stepikLab .lesson-art figure{margin:0;text-align:center;width:min(42%,154px)}
#stepikLab .lesson-art img{width:100%;height:174px;object-fit:contain;display:block;border-radius:12px}
#stepikLab .lesson-art figcaption{font-size:15px;line-height:1.35;color:#cccfd5;margin-top:8px}
#stepikLab .questions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:16px}
@media(min-width:960px){
 #stepikLab .questions:has(> fieldset:nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:800px){
 #stepikLab.rLab .rail{overflow-x:auto;scrollbar-width:none;padding-inline:4px}
 #stepikLab.rLab .rail button{flex:1 0 22px}
}
#stepikLab .questions fieldset{min-width:0;border:1px solid var(--edge);border-radius:14px;margin:0;padding:16px}
#stepikLab .questions legend{max-width:100%;overflow-wrap:anywhere;white-space:pre-wrap;padding:0 6px}
#stepikLab .questions label{display:flex;align-items:baseline;gap:9px;cursor:pointer;overflow-wrap:anywhere}
#stepikLab .questions code{white-space:pre-wrap;color:#a6e4cc}
#stepikLab .question-code{display:block;margin-top:8px}
#stepikLab .questions input{accent-color:var(--tone)}
#stepikLab .short{width:100%;box-sizing:border-box;font:inherit;background:#14161b;color:inherit;padding:9px;border-radius:8px;border:1px solid #676d77}
#stepikLab .team-profiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}
#stepikLab .team-profiles figure{margin:0;padding:15px;border-left:3px solid var(--tone);background:#22262d}
#stepikLab .team-profiles b{display:block;margin-bottom:8px;color:var(--tone)}
#stepikLab .discussion{max-width:960px}
@media(max-width:600px){#stepikLab .lesson-art img{height:128px}}
#stepikLab .bar b{font-size:18px}
 #stepikLab .tag,#stepikLab #contents span{display:none}
 #stepikLab .bar button{padding:4px}
 #stepikLab .foot{gap:4px}
 #stepikLab .foot button{padding:8px;font-size:15px}
}
`;
const kind = c => c.solo ? 'Самостоятельная работа' : c.questions || c.cases ? 'Практика' : c.code && !c.note ? 'Разбор' : 'Теория';

const modules = [
  {
    title: 'Основы программирования',
    lessons: [
      { ...first, number: '01', title: 'Знакомство с Python' },
      { ...second, number: '02', title: 'Параметры вывода и переменные' },
      { ...third, number: '03', title: 'Работа с целыми числами' },
    ],
  },
  {
    title: 'Условный оператор',
    lessons: [{ ...fourth, number: '04', title: 'Ветвление и логические операции' }],
  },
];
for (const group of modules) group.lessons = group.lessons.map(arrange);
const lessons = modules.flatMap(group => group.lessons);
import { execute } from './runner.js';
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./workshop.css?v=5', import.meta.url);
document.head.append(css);
function progressKey(item) {
  return 'sborka.python.senior.' + item.number + '.v1';
}
function load(item) {
  try {
    return JSON.parse((window.sborkaStudy?.storage ?? localStorage).getItem(progressKey(item))) || {};
  } catch {
    return {};
  }
}
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const paths = {
  theory: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  quiz: 'M3 6l1 1 2-3M10 6h11M3 12l1 1 2-3M10 12h11M3 18l1 1 2-3M10 18h11',
  code: 'M4 5l7 7-7 7M13 19h8',
  restart: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  full: 'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
};
function icon(type) {
  return (
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
    paths[type] +
    '"/></svg>'
  );
}
const btn = (action, label, primary = false) =>
  '<button data-do="' + action + '" class="' + (primary ? 'hot primary' : '') + '">' + label + '</button>';
function highlight(code) {
  return esc(code).replace(
    /(#[^\n]*|'[^'\n]*'|"[^"\n]*"|\b(?:print|input|int|if|else|and|or|not|for|in|with|as|open|range|len|set|continue|break|True|False|\d+)\b)/g,
    (t) =>
      '<span class="' +
      (/^['"]/.test(t) ? 'literal' : t.startsWith('#') ? 'comment' : 'token') +
      '">' +
      t +
      '</span>',
  );
}
function illustrations(items) {
  if (!items) return '';
  return '<div class="lesson-art">' + items.map(([file, alt, label]) => {
    const src = new URL(file, import.meta.url);
    return '<figure><img src="' + src + '" alt="' + esc(alt) + '">' +
      (label ? '<figcaption>' + esc(label) + '</figcaption>' : '') + '</figure>';
  }).join('') + '</div>';
}

function profiles(items) {
  if (!items) return '';
  return '<div class="team-profiles">' + items.map(([name, description]) =>
    '<figure><div class="portrait" aria-hidden="true"></div><figcaption><b>' +
    esc(name) + '</b>' + esc(description) + '</figcaption></figure>'
  ).join('') + '</div>';
}

// Only lesson prose supports __emphasis__ and inline Python in backticks.
// Escape before adding markup. Examples, solutions and student input stay literal.
function prose(text) {
  return esc(text).replace(/__([^\n]+?)__|`([^`\n]+)`/g, (_, term, code) =>
    term ? '<strong>' + term + '</strong>' : '<code>' + code + '</code>',
  );
}

function paragraphs(c) {
  return profiles(c.profiles) + c.text.split('\n').map((line) => {
    const step = line.match(/^(\d+\)) (.+)$/);
    return step
      ? '<p class="instruction"><b>' + step[1] + '</b><span>' + prose(step[2]) + '</span></p>'
      : '<p>' + prose(line) + '</p>';
  }).join('');
}

function truthTable(op) {
  const values = [false, true];
  const unary = op === 'not';
  const columns = unary ? ['a', 'not a'] : ['a', 'b', 'a ' + op + ' b'];
  const rows = values.flatMap(a => unary ? [[a, !a]] :
    values.map(b => [a, b, op === 'and' ? a && b : a || b]));
  return '<table class="truth"><thead><tr>' +
    columns.map(label => '<th scope="col">' + esc(label) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' +
      row.map(value => '<td>' + (value ? 'True' : 'False') + '</td>').join('') +
    '</tr>').join('') + '</tbody></table>';
}

function explanation(part) {
  if (part.truth) return truthTable(part.truth);
  if (typeof part === 'string') return '<p>' + prose(part) + '</p>';
  const input = part.input ? '<b>Ввод</b><pre>' + esc(part.input) + '</pre>' : '';
  return (
    '<div class="sample">' +
    input +
    '<b>Программа</b><pre>' +
    highlight(part.code) +
    '</pre><b>Вывод</b><pre>' +
    esc(part.out) +
    '</pre></div>'
  );
}

function supplement(c, { topics, reading }) {
  const ids = topics[c.id] ?? [c.id];
  const sections = ids.flatMap((id) => reading[id] ?? []);
  if (!sections.length) return '';
  if (reading.startNote && sections.length === 1)
    return '<details class="reading"><summary>Теория к заданию</summary>' +
      sections[0].slice(1).map(explanation).join('') + '</details>';
  const label = topics[c.id] ? 'Теория к заданию' : 'Подробнее о теме';
  return (
    '<details class="reading"><summary>' +
    label +
    '</summary>' +
    sections
      .map(
        ([title, ...parts]) =>
          '<details><summary>' + esc(title) + '</summary>' + parts.map(explanation).join('') + '</details>',
      )
      .join('') +
    '</details>'
  );
}

function editor(c, d, winter) {
  return (
    '<section class="bench"><div class="row"><b>' + 'main.py' + '</b>' +
    (!winter || c.code ? btn('reset', 'Восстановить') : '') +
    '</div><div class="source"><pre aria-hidden="true"></pre><textarea aria-label="Код Python" wrap="off" spellcheck="false" autocapitalize="off">' +
    esc(d.code ?? c.code ?? '') +
    '</textarea></div>' +
    (c.input || c.cases?.[0][0]
      ? '<label>Ввод<textarea class="stdin" rows="3">' +
        esc(d.input ?? c.input ?? c.cases[0][0]) +
        '</textarea></label>'
      : '') +
    '<div class="row">' +
    btn('run', '▷ Запустить', winter && !c.cases) +
    (winter && c.cases ? btn('check', 'Проверить', true) : '') +
    '</div><b>Вывод</b><pre role="status">' +
    esc(winter && d.code === undefined ? (c.output ?? '') : '') +
    '</pre></section>'
  );
}
const startsWithCode = (text) => /^(?:if\s|else:|print\(|#|\w+\s*=)/i.test(text);

function promptText(text) {
  const [prompt, ...lines] = text.split('\n');
  if (lines.length && startsWithCode(lines[0])) {
    return prose(prompt) + '<code class="question-code">' + highlight(lines.join('\n')) + '</code>';
  }
  if (/^(?:print\(|\d+ (?:\*\*|\/\/|%) )/.test(text)) return '<code>' + esc(text) + '</code>';
  return prose(text);
}

function question(q, i, d) {
  const answer = d.answers?.[i],
    checked = d.checked?.[i],
    right = checked && answer === q[2];
  return (
    '<fieldset><legend>' +
    (i + 1) +
    ') ' +
    promptText(q[0]) +
    '</legend>' +
    (q[1] === null
      ? '<input class="short" aria-label="Ответ ' + (i + 1) + '" name="' + i +
        '" autocomplete="off" spellcheck="false" value="' + esc(answer ?? '').replaceAll('"', '&quot;') +
        '"' + (right ? ' disabled' : '') + '>'
      : q[1]
      .map(
        (s, j) =>
          '<label><input type="radio" name="' +
          i +
          '" value="' +
          j +
          '" ' +
          (answer === j ? 'checked ' : '') +
          (right ? 'disabled' : '') +
          '>' +
          (startsWithCode(s) ? '<code>' + esc(s) + '</code>' : esc(s)) +
          '</label>',
      )
      .join('')) +
    '<strong class="' +
    (right ? 'yes' : 'no') +
    '">' +
    (checked ? (right ? 'Верно' : answer == null ? (q[1] ? 'Выбери ответ' : 'Введи ответ') : esc(q[3] || 'Неверно')) : '') +
    '</strong></fieldset>'
  );
}
// The adjacent task text describes the same endpoints for screen readers.
function numberLine(intervals) {
  if (!intervals) return '';
  const endpoints = intervals.flatMap(([a, b]) => [a, b]).filter(n => n !== null);
  const min = Math.min(...endpoints);
  const max = Math.max(...endpoints);
  const x = n => 48 + 232 * (n - min) / (max - min);
  const point = (n, closed) => n === null ? '' :
    '<circle cx="' + x(n) + '" cy="36" r="5" fill="' + (closed ? 'var(--orange)' : 'var(--panel)') +
    '" stroke="var(--orange)" stroke-width="2"/><text x="' + x(n) + '" y="61">' + n + '</text>';
  return '<svg class="intervals" viewBox="0 0 336 70" aria-hidden="true">' +
    '<path d="M6 36H330l-8 -5m8 5-8 5" stroke="currentColor" fill="none" stroke-width="2"/>' +
    intervals.map(([a, b, left, right]) => {
      const start = a === null ? 6 : x(a);
      const end = b === null ? 315 : x(b);
      return '<rect x="' + start + '" y="12" width="' + (end - start) +
        '" height="24" fill="var(--orange)" fill-opacity=".26" stroke="var(--orange)"/>' +
        point(a, left) + point(b, right);
    }).join('') + '</svg>';
}

function task(c) {
  const [input, output] = c.cases[0];
  return (
    paragraphs(c) +
    numberLine(c.intervals) +
    (c.diagram ? '<img class="task-diagram" src="' + new URL(c.diagram[0], import.meta.url) +
      '" alt="' + esc(c.diagram[1]) + '">' : '') +
    '<h3>Входные данные</h3>' +
    prose(c.format) +
    '<h3>Выходные данные</h3>' +
    prose(c.result) +
    (!input && c.cases.length === 1 ? '' : '<h3>Пример</h3><div class="example">' +
    (input ? '<div>Ввод<pre>' + esc(input) + '</pre></div>' : '') +
    '<div>Вывод<pre>' +
    esc(output) +
    '</pre></div></div>')
  );
}
export function mount(root, standalone) {
  root.dataset.ready = 'true';
  let data = {},
    index = -1,
    stop,
    card,
    d;
  let active, lesson, reserve, cards;
  function select(item) {
    active = item;
    lesson = standalone ? item.cards : item.cards.map(c => ({...c, note: notebook[item.number][c.id]}));
    reserve = standalone ? item.reserve : null;
    cards = lesson;
    data = load(item);
    if (!standalone && !data.byId) {
      const current = item.original[data.last]?.id;
      data.last = Math.max(0, lesson.findIndex(c => c.id === current));
      data.byId = {};
    }
    if (standalone && !data.winterOrder) {
      if (data.last === 9 || data.last === 10) data.last = 19 - data.last;
      data.winterOrder = 2;
    }
  }
  const get = (s) => root.querySelector(s);
  const done = (c) => data[c.id]?.done;
  const count = () => cards.filter(done).length;
  const save = () => {
    try {
      (window.sborkaStudy?.storage ?? localStorage).setItem(progressKey(active), JSON.stringify(data));
    } catch {
      get('.warning').textContent = 'Браузер не сохраняет прогресс.';
    }
  };
  const notes = btn('notes', 'Конспект');
  function extraControls() {
    const label = 'Доп. задания';
    return (
      '<div class="row">' +
      (cards === reserve ? btn('resume', 'К уроку') : btn('reserve', label)) +
      '</div>'
    );
  }
  function position(list, key) {
    const id = data.byId?.[key] ?? data.byId?.lastReserve;
    return id ? Math.max(0, list.findIndex(c => c.id === id)) : data[key] ?? 0;
  }
  const state = c => done(c) ? '✓ Выполнено' : data[c.id] ? 'Начато' : 'Не начато';
  function footer() {
    if (standalone || !get('.foot') || !get('article h1, article h2')) return;
    const pending = !d.done && (card.questions || card.cases);
    get('.foot').innerHTML = (index ? btn('prev', '← Назад') : '') +
      (pending ? btn(card.questions ? 'grade' : 'check', 'Проверить', true) :
        btn('next', index === cards.length - 1 ? 'Итоги →' : 'Далее →', true));
  }
  function navigation() {
    if (!standalone) {
      get('.steps').innerHTML = cards.map((c, i) => {
        const label = esc((i + 1) + '. ' + kind(c) + '. ' + c.title + '. ' + state(c)).replaceAll('"', '&quot;');
        return '<button data-do="' + i + '" title="' + label + '" aria-label="' + label +
          '" style="--tone:' + tone(c) + '" class="' + (done(c) ? 'solved' : data[c.id] ? 'started' : '') +
          '" ' + (i === index ? 'aria-current="step"' : '') + '></button>';
      }).join('');
      lessonUI.steps(get('.rail'));
      footer();
      return;
    } else get('.steps').innerHTML = cards
      .map(
        (c, i) =>
          '<button data-do="' +
          i +
          '" title="' +
          (i + 1) +
          '. ' +
          c.title +
          '" aria-label="' +
          (i + 1) +
          '. ' +
          c.title +
          (done(c) ? ', выполнено' : '') +
          '" class="' +
          (done(c) ? 'done' : data[c.id] ? 'seen' : '') +
          '" ' +
          (i === index ? 'aria-current="step"' : '') +
          '>' +
          (standalone ? (i + 1) + (done(c) ? ' ✓' : '') : icon(c.questions ? 'quiz' : c.cases ? 'code' : 'theory')) +
          '</button>',
      )
      .join('');
    const current = get('.steps [aria-current]');
    const strip = get('.steps');
    strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + 20;
    const jobs = cards.filter(c => c.cases || c.questions);
    get('.progress').textContent = standalone ? 'Решено ' + jobs.filter(done).length + ' из ' + jobs.length : 'Выполнено ' + count() + ' из ' + cards.length;
  }
  function updateFullscreenLabel() {
    const button = get('[data-do="full"]');
    if (!button) return;
    button.title = document.fullscreenElement === root || root.classList.contains('expanded') ? 'Свернуть' : 'На весь экран';
    button.setAttribute('aria-label', button.title);
  }
  document.addEventListener('fullscreenchange', updateFullscreenLabel);
  function draw(i) {
    stop?.();
    index = i;
    if (!standalone) root.id = i < 0 ? 'py-workshop' : 'stepikOpen';

    if (i < 0) root.classList.remove('expanded');
    root.innerHTML =
      '<div class="warning"></div><dialog><div class="row"><b>Конспект</b>' +
      btn('close', 'Закрыть') +
      '</div><div class="notes-body"></div></dialog><div class="panel"></div>';
    const panel = get('.panel');
    if (i < 0) {
      function lessonRow(item) {
        const n = lessons.indexOf(item);
        const progress = load(item);
        const completed = item.cards.filter((c) => progress[c.id]?.done).length;
        return (
          '<div class="row lesson" data-lesson="' + n + '"><b>' + item.number + '　' + item.title +
          '</b><span>' + completed + ' из ' + item.cards.length + '</span>' +
          '<div class="lesson-actions">' + btn('resume', 'Открыть урок', true) + notes + '</div>' + '</div>'
        );
      }
      panel.innerHTML =
        '<h1>Практикум по Python</h1>' +
        modules.map(group =>
          '<details open><summary>' + esc(group.title) + '</summary>' +
          group.lessons.map(lessonRow).join('') + '</details>'
        ).join('');
      return;
    }
    card = cards[i];
    if (!standalone) (data.byId ??= {}).last = card.id;
    d = data[card.id] ??= {};
    if (cards === reserve) data.lastReserve = i;
    else data.last = i;
    if (standalone && !card.questions && !card.cases) d.done = true;
    save();
    if (standalone) panel.innerHTML =
      '<div class="row bar">' +
      btn('back', standalone ? '← К урокам' : '← К курсу') +
      (cards === reserve ? '<b>Доп</b>' : '<b>' + (standalone ? '❄ ' : active.number + ' ') + active.title + '</b>') +
      (standalone ? extraControls() + notes : btn('contents', 'Содержание')) +
      '<button data-do="full" aria-label="На весь экран" title="На весь экран">' +
      icon('full') +
      '</button></div>' + '<div class="steps"></div><div class="row meta"><span>' + (standalone ? 'Карточка ' : kind(card) + ', шаг ') +
      (i + 1) +
      ' из ' +
      cards.length +
      '</span><span class="progress"></span></div><article><section><h2>' +
      card.title +
      '</h2>' +
      (!card.solo && (card.questions || card.cases) ? supplement(card, active) : '') +
      (card.questions
        ? card.questions.map((q, n) => question(q, n, d)).join('') + (standalone ? btn('grade', 'Проверить', true) : '')
        : card.cases
          ? task(card)
          : paragraphs(card) + (standalone?.diagram?.(card.id) ?? '') + supplement(card, active)) +
      '</section>' +
      (card.cases || card.code ? editor(card, d, standalone) : illustrations(card.illustrations)) +
      '</article><div class="row foot">' +
      (i ? btn('prev', '← Назад') : '') +
      btn('next', i === cards.length - 1 ? (standalone ? 'Итоги →' : 'К курсу →') : 'Далее →', !card.questions && !card.cases) +
      '</div>';
    if (standalone) panel.insertAdjacentHTML('beforeend', '<details class="lesson-settings"><summary>Настройки урока</summary>' +
      btn('restart', 'Сбросить прогресс урока') + '</details>');
    if (!standalone) {
      panel.className = 'rLab';
      panel.id = 'stepikLab';
      panel.style.setProperty('--tone', tone(card));
      const dialog = get('dialog');
      dialog.firstElementChild.className = 'menuTitle';
      dialog.querySelector('button').id = 'close';
      const note = card.note ? '<div class="note"><b>' + glyph('M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M11 8h6M11 12h6') +
        'В тетрадь</b>' + prose(card.note) + '</div>' : '';
      const content = card.questions ? (card.questions.every(q => q[0].startsWith('print(')) ? '<p>Запиши результат каждой команды в поле под ней.</p>' : '') + '<div class="questions">' + card.questions.map((q,n)=>question(q,n,d)).join('') + '</div>' :
        card.cases ? (card.cases[0][0] || !['world','numbers'].includes(card.id) ? task(card) : paragraphs(card) + (card.id === 'numbers' ? '<p>Каждое число выведи на отдельной строке.</p>' : '')) :
        paragraphs(card);
      panel.innerHTML = `<style>${labStyles}</style>
        <div class="bar"><button data-do="back" aria-label="К курсу" title="К курсу">${glyph('M19 12H4m7-7-7 7 7 7')}<img width="40" height="40" src="trainers/python/program.webp" alt=""></button>
        <b>${active.title}</b><span class="tag">Урок ${active.number}</span>
        <button id="contents" data-do="contents">${glyph('M3 6h18M3 12h18M3 18h18')}<span>Содержание</span></button>
        <button id="expand" data-do="full">${icon('full')}</button></div>
        <div class="steps rail"></div><article><div class="${card.questions ? 'quizGrid' : card.code || card.cases || card.illustrations ? 'pair' : 'discussion'}"><div><small>${kind(card)}</small>
        <h1>${esc(card.title)}</h1>${content}${note}</div>
        ${card.code || card.cases ? deskView() : illustrations(card.illustrations)}</div></article>
        <div class="foot"></div>`;
      panel.append(dialog);
      if (get('.desk')) {
        get('#run').dataset.do = 'run';
        get('#restore').dataset.do = 'reset';
        get('output').setAttribute('role','status');
        get('.editor textarea').value = d.code ?? card.code ?? '';
        const input = card.input || card.cases?.[0][0];
        if (input) {
          const value = d.input ?? input;
          get('.terminal').insertAdjacentHTML('beforebegin',
            '<label class="inputLabel" for="stepik-input">Ввод</label><textarea id="stepik-input" class="stdin" rows="' +
            Math.min(4,value.split('\n').length) + '">' + esc(value) + '</textarea>');
        }
      }
    }
    updateFullscreenLabel();
    navigation();
    const area = get('.source textarea, .editor textarea');
    if (area) {
      let paint;
      if (!standalone) {
        paint = bindEditor(panel, area, get('.paint'), get('.nums'), {mail:true});
        lessonUI.editor(area, get('#run'));
      } else {
      const pre = get('.source pre');
      const sync = () => {
        pre.scrollTop = area.scrollTop;
        pre.scrollLeft = area.scrollLeft;
      };
      paint = () => {
        pre.innerHTML =
          area.value
            .split('\n')
            .map((line, i) => '<i>' + (i + 1) + '</i>' + highlight(line))
            .join('\n') + ' ';
        sync();
      };
      area.onscroll = sync;
      {
        area.rows = Math.max(5, (card.code || '').split('\n').length);
        const input = get('.stdin');
        if (input) input.rows = Math.min(5, input.value.split('\n').length);
        area.onkeydown = e => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          if (e.ctrlKey || e.metaKey) return run(false);
          const line = area.value.slice(0, area.selectionStart).split('\n').pop();
          const indent = line.match(/^\s*/)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
          area.setRangeText('\n' + indent, area.selectionStart, area.selectionEnd, 'end');
          area.dispatchEvent(new Event('input'));
        };
      }
      }
      area.oninput = () => {
        if (card.cases && d.done) {
          d.done = false;
          navigation();
        }
        d.code = area.value;
        paint();
        clearOutput();
        save();
      };
      paint();
      if (get('.stdin'))
        get('.stdin').oninput = (e) => {
          d.input = e.target.value;
          clearOutput();
          save();
        };
    }
  }
  function clearOutput() {
    stop?.();
    get('[role=status]').textContent = '';
  }
  function run(check) {
    clearOutput();
    const out = get('[role=status]'),
      source = get('.source textarea, .editor textarea').value;
    out.className = '';
    if (!source.trim()) {
      out.textContent = 'Введи программу.';
      return;
    }
    out.textContent = 'Загрузка Python…';
    const checkId = active.number + ':' + card.id;
    const inputs = check ? card.cases.map(([s]) => s) : [get('.stdin')?.value ?? ''];
    stop = execute(
      source,
      inputs.map((s) => (s ? s + '\n' : '')),
      (r) => {
        if (r.loading || r.running) return;
        if (r.error) {
          out.textContent = r.error;
          return;
        }
        if (check) window.sborkaStudy?.record('python',checkId,source,r.results.length===card.cases.length &&
          r.results.every((res,n)=>!res.kind && !res.missingParameter && res.output.replace(/\n$/, '') === card.cases[n][1]));
        out.className = 'no';
        for (const [n, res] of r.results.entries()) {
          if (res.kind) {
            const guidance = {
              SyntaxError: 'Проверь скобки, кавычки и двоеточия в этой и предыдущей строках.',
              NameError: 'Проверь имя переменной, регистр букв и порядок команд.',
              TypeError: 'Сверь типы значений в выражении. input() возвращает строку.',
              ValueError: 'Проверь формат введённого значения.',
              EOFError: 'Проверь, хватает ли строк в поле ввода для всех вызовов input().',
              ZeroDivisionError: 'Проверь делитель. На ноль делить нельзя.',
            };
            const detail = res.kind === 'TabError'
              ? 'В отступах смешаны пробелы и табуляция. Используй только пробелы.'
              : res.kind === 'IndentationError'
                ? 'Проверь отступы. Внутри блока добавь четыре пробела, а после блока вернись к прежнему отступу.'
                : guidance[res.kind] ?? res.detail;
            out.textContent = 'Ошибка в строке ' + res.line + ' (' + res.kind + ')\n' + detail;
            return;
          }
          if (!check) {
            out.className = '';
            out.textContent = res.output || 'Нет вывода';
            return;
          }
          if (res.output.replace(/\n$/, '') !== card.cases[n][1]) {
            out.textContent = 'Неверный вывод на тесте ' + (n + 1) + (!card.solo && card.cases[n][2] ? '\n' + card.cases[n][2] : '');
            return;
          }
        }
        if (r.results.some((res) => res.missingParameter)) {
          out.textContent = 'Вывод верный. Используй параметр ' + card.parameter + ' в print().';
          return;
        }
        out.className = 'yes';
        out.textContent = card.cases.length === 1 ? 'Вывод совпадает с образцом.' : 'Верно! Пройдены все тесты.';
        d.done = true;
        save();
        navigation();
      },
      check ? card.parameter : null,
    );
  }
  function move(i) {
    if (get('dialog').open) get('dialog').close();
    if (!standalone && i >= cards.length) {
      stop?.();
      const jobs = cards.filter(c => c.cases || c.questions);
      const left = cards.filter(c => !done(c));
      get('article').innerHTML = '<section><h2>Итоги урока' +
        '</h2><p>Решено заданий ' + jobs.filter(done).length + ' из ' + jobs.length + '</p>' +
        (left.length ? '<h3>Осталось пройти</h3>' + left.map(c => btn(cards.indexOf(c), esc(c.title))).join(' ') :
          '<p>Все шаги завершены.</p>') + '</section>';
      get('.foot').innerHTML = btn(index, '← Назад') + btn('back', 'К курсу', true);
      get('.lesson-position').textContent = 'Итоги';
      get('.steps [aria-current]')?.removeAttribute('aria-current');
      root.scrollTop = 0;
      if (!document.fullscreenElement) window.scrollTo(0, 0);
      return;
    }
    if (standalone && i >= cards.length) {
      stop?.();
      const jobs = cards.filter(c => c.cases || c.questions);
      const left = jobs.filter(c => !done(c));
      get('article').innerHTML = '<section><h2>' +
        (left.length ? 'Осталось заданий – ' + left.length : cards === reserve ? 'Все огни зажглись!' : 'Почта отправлена. С Новым годом!') +
        '</h2><p>Решено заданий – ' + jobs.filter(done).length + ' из ' + jobs.length + '</p>' +
        (cards === lesson ? '<p>Просмотрено разборов – ' + cards.filter(c => !jobs.includes(c) && done(c)).length + ' из 4</p>' : '') +
        left.map(c => btn(cards.indexOf(c), c.title)).join(' ') + '</section>';
      get('.foot').innerHTML = btn(index, '← Назад') + btn(cards === reserve ? 'resume' : 'back', cards === reserve ? 'К уроку' : 'К урокам', true);
      root.scrollTop = 0;
      if (!document.fullscreenElement) window.scrollTo(0,0);
      return;
    }
    if (i >= cards.length) i = -1;
    if (i < 0 && document.fullscreenElement === root) document.exitFullscreen();
    if (standalone && i < 0) {
      location.hash = standalone.back;
      return;
    }
    draw(i);
    root.scrollTop = 0;
    if (!document.fullscreenElement) window.scrollTo(0, 0);
  }
  function advance() {
    if (!card.questions && !card.cases) {
      d.done = true;
      save();
      if (!standalone) navigation();
    }
    move(index + 1);
  }
  root.oninput = (e) => {
    if (!e.target.matches('fieldset input')) return;
    const n = e.target.name;
    (d.answers ??= {})[n] = e.target.type === 'radio' ? Number(e.target.value) : e.target.value || undefined;
    if (!standalone && d.done) { d.done = false; navigation(); }
    (d.checked ??= {})[n] = false;
    e.target.closest('fieldset').querySelector('strong').textContent = '';
    save();
  };
  root.onclick = (e) => {
    const action = e.target.closest('button')?.dataset.do;
    if (!action) return;
    const row = e.target.closest('[data-lesson]');
    if (row) select(lessons[row.dataset.lesson]);
    switch (action) {
      case 'restart':
        if (
          !confirm(
            'Сбросить прогресс урока «' + active.title + '»? Ответы, код и результаты этого урока будут сброшены. История проверок в кабинете останется. Отменить сброс нельзя.',
          )
        )
          return;
        try {
          (window.sborkaStudy?.storage ?? localStorage).removeItem(progressKey(active));
        } catch {
          get('.warning').textContent = 'Не удалось удалить сохранённые данные. Проверь настройки браузера.';
          return;
        }
        data = standalone ? { winterOrder: 2 } : {};
        cards = lesson;
        move(standalone ? 0 : -1);
        break;
      case 'reserve':
        if (!standalone) return;
        cards = reserve;
        move(position(reserve, 'lastReserve'));
        break;
      case 'resume':
        cards = lesson;
        move(position(lesson, 'last'));
        break;
      case 'back':
        move(-1);
        break;
      case 'prev':
        move(index - 1);
        break;
      case 'next':
        advance();
        break;
      case 'grade':
        if (d.answers) {
          for (const key of Object.keys(d.answers)) {
            const v = d.answers[key];
            if (typeof v === 'string') d.answers[key] = (standalone ? v.trim().replace(/\s+/g,' ') : v.trim()) || undefined;
          }
        }
        card.questions.forEach((q,n)=>{
          const value = d.answers?.[n];
          window.sborkaStudy?.record('python',active.number+':'+card.id+':'+(n+1), q[1]?.[value] ?? value, value===q[2]);
        });
        d.checked = card.questions.map(() => true);
        d.done = card.questions.every((q, n) => d.answers?.[n] === q[2]);
        save();
        draw(index);
        break;
      case 'run':
      case 'check':
        run(action === 'check');
        break;
      case 'reset':
        if ((d.code !== undefined || d.input !== undefined) &&
            !confirm('Вернуть исходный код и ввод этой карточки? Правки будут потеряны.')) return;
        if (card.cases) d.done = false;
        delete d.code;
        delete d.input;
        draw(index);
        break;
      case 'full':
        if (!standalone) {
          const expand = () => {
            if (!root.isConnected || index < 0) return;
            root.classList.toggle('expanded');
            updateFullscreenLabel();
          };
          if (document.fullscreenElement === root) document.exitFullscreen();
          else if (root.classList.contains('expanded') || !document.fullscreenEnabled || !root.requestFullscreen) expand();
          else root.requestFullscreen().catch(expand);
          break;
        }
        if (document.fullscreenElement === root) document.exitFullscreen();
        else if (!document.fullscreenEnabled || !root.requestFullscreen) get('.warning').textContent = 'Полный экран недоступен.';
        else root.requestFullscreen().catch(() => (get('.warning').textContent = 'Полный экран недоступен.'));
        break;
      case 'contents': {
        const dialog = get('dialog');
        delete dialog.dataset.notesFor;
        dialog.querySelector('b').textContent = 'Содержание';
        dialog.querySelector('.notes-body').innerHTML =
          '<p>Выполнено ' + count() + ' из ' + cards.length + '</p><div class="resources">' +
          notes + '</div>' +
          cards.map((c,i) => {
            const heading = chapters[active.number][c.id];
            return (heading ? '<h3>' + heading + '</h3>' : '') +
              menuItem('do',i,i+1,esc(c.title),typeIndex(c),i===index,done(c),!!data[c.id]);
          }).join('') +
          btn(cards.length, 'Итоги') + btn('restart', 'Сбросить прогресс урока');
        lessonUI.contents(dialog);
        break;
      }
      case 'notes': {
        const dialog = get('dialog');
        if (dialog.dataset.notesFor !== active.number) {
          dialog.querySelector('b').textContent = 'Конспект';
          dialog.dataset.notesFor = active.number;
          dialog.querySelector('.notes-body').innerHTML = active.original ?
            lesson.filter(c => c.note).map(c => '<h3>' + esc(c.title) + '</h3><p>' + prose(c.note) + '</p>').join('') +
            '<details><summary>Подробные объяснения и примеры</summary>' +
            active.original.filter(c => !c.questions && !c.cases).map(c => '<h3>' + esc(c.title) + '</h3>' +
              paragraphs(c) + (c.code ? '<pre>' + highlight(c.code) + '</pre>' : '') + supplement(c, active)).join('') + '</details>' :
            lesson
            .filter((c) => !c.questions && !c.cases)
            .map(
              (c) =>
                '<h3>' + c.title + '</h3>' + paragraphs(c) +
                (c.code ? '<pre>' + highlight(c.code) + '</pre>' : '') +
                supplement(c, active),
            )
            .join('');
          dialog.scrollTop = 0;
        }
        if (!dialog.open) dialog.showModal();
        break;
      }
      case 'close':
        get('dialog').close();
        break;
      default:
        if (/^\d+$/.test(action)) move(Number(action));
    }
  };
  function keys(e) {
    if (e.key === 'Escape' && root.classList.contains('expanded') && !get('dialog').open) {
      root.classList.remove('expanded');
      updateFullscreenLabel();
      return;
    }
    if (e.key === 'Escape' && document.fullscreenElement === root && !get('dialog').open) {
      document.exitFullscreen();
      return;
    }
    if (
      index < 0 ||
      get('dialog').open ||
      e.target.closest('input,textarea,[contenteditable]') ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey
    )
      return;
    if (!standalone && !get('.steps [aria-current]')) {
      if (e.key === 'ArrowLeft') move(index);
      return;
    }
    if (e.defaultPrevented) return;
    if (e.key === 'ArrowRight' && index < cards.length - 1) advance();
    if (e.key === 'ArrowLeft' && index > 0) move(get('article h1, article h2').textContent === card.title ? index - 1 : index);
  }
  if (standalone) {
    select(standalone);
    if (!document.querySelector('link[data-winter]')) {
      const sheet = document.createElement('link');
      sheet.dataset.winter = '1';
      sheet.rel = 'stylesheet';
      sheet.href = new URL('./winter.css', import.meta.url);
      document.head.append(sheet);
    }
  }
  draw(standalone ? data.last ?? 0 : -1);
  document.addEventListener('keydown', keys);
  return () => {
    stop?.();
    document.removeEventListener('keydown', keys);
    document.removeEventListener('fullscreenchange', updateFullscreenLabel);
  };
}
