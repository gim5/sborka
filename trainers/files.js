import { execute } from './python/runner.js';

const sample = '12 -5 7\n20 3\n-8 15';
const spaced = '12  -5\t7\n\n20 3\n-8 15';
const open = "f = open('17.txt')\n";
const line = "a = list(map(int, open('17.txt').read().split()))";
const demos = [
  [
    'all',
    'От файла до списка',
    'Сравни текст, список строк и список чисел. В выводе map адрес объекта может меняться.',
    open +
      `print(f)
s = f.read()
print(s)
words = s.split()
print(words)
numbers = map(int, words)
print(numbers)
a = list(numbers)
print(a)
f.close()
print(f.closed)`,
  ],
  [
    'open',
    'open()',
    'Открытие возвращает файловый объект. Сравни имя, режим чтения и состояние до и после закрытия.',
    open +
      `print(f)
print(f.name)
print(f.mode)
print(f.closed)
print(f.close())
print(f.closed)`,
  ],
  [
    'read',
    'read()',
    'Одна строка Python может занимать несколько строк на экране. repr показывает скрытые символы. Второе чтение в конце файла вернёт пустую строку.',
    open +
      `s = f.read()
print(s)
print(type(s))
print(repr(s))
print(repr(f.read()))`,
  ],
  [
    'part',
    'read(n)',
    'Угадай, попадёт ли перенос строки в первые 8 символов. Замени 8 на 7.',
    open +
      `print(repr(f.read(8)))
print(repr(f.read(2)))
print(repr(f.read()))`,
  ],
  [
    'row',
    'readline()',
    'Каждый вызов читает следующую строку вместе с её переносом, если он есть.',
    open +
      `print(repr(f.readline()))
print(repr(f.readline()))
print(repr(f.readline()))
print(repr(f.readline()))`,
  ],
  [
    'rows',
    'readlines()',
    'Сначала прочитай одну строку. Какие строки останутся для списка?',
    open +
      `print(repr(f.readline()))
print(f.readlines())
print(f.readlines())`,
  ],
  [
    'strip',
    'strip()',
    'Сравни пробелы по краям и внутри строки. Как сохранить отступ слева?',
    open +
      `s = f.readline()
print(repr(s))
print(repr(s.strip()))
print(repr(s.rstrip()))`,
    '  12  -5 7  \n20 3',
  ],
  [
    'split',
    'split()',
    'Сравни разбиение по любым пробельным символам и по одному пробелу. Найди пустую строку во втором списке.',
    open +
      `s = f.read()
print(repr(s))
print(s.split())
print(s.split(' '))
print(s.splitlines())`,
    spaced,
  ],
  [
    'int',
    'int()',
    'Кавычки в списке выдают строки. Как меняется результат сложения?',
    open +
      `b = f.read().split()
print(b)
print(b[0] + b[1])
print(int(b[0]))
print(int(b[1]))
print(int(b[0]) + int(b[1]))`,
  ],
  [
    'map',
    'map() и list()',
    'map преобразует элементы по мере чтения. next забирает один элемент. Что останется после list?',
    open +
      `b = f.read().split()
print(b)
m = map(int, b)
print(m)
print(next(m))
print(list(m))
print(list(m))`,
  ],
  [
    'one',
    'В одну строку',
    'Проверь, изменится ли список, если записать каждое число с новой строки.',
    line + '\nprint(a)',
  ],
  [
    'loop',
    'Построчно',
    'Цикл сохраняет границы строк. Сравни с чтением всех чисел в один список.',
    open +
      `for row in f:
    print(repr(row))
    b = row.split()
    print(b)
    a = list(map(int, b))
    print(a)
    print(sum(a))`,
  ],
  [
    'seek',
    'tell() и seek()',
    'tell сообщает позицию чтения. seek(0) возвращает к началу файла.',
    open +
      `print(f.tell())
print(f.read(2))
print(f.tell())
print(f.seek(0))
print(f.read(2))`,
  ],
  [
    'with',
    'with open',
    'После выхода из блока with файл закрывается автоматически. Проверь отступ последней команды.',
    `with open('17.txt') as f:
    print(f.closed)
    print(f.read())
print(f.closed)`,
  ],
  [
    'write',
    'write() и дозапись',
    'Режим w очищает учебный файл, a дописывает в конец. write возвращает число записанных символов. При новом запуске файл создаётся заново.',
    `with open('17.txt', 'w') as f:
    print(f.write('42\\n'))
with open('17.txt', 'a') as f:
    print(f.writelines(['7\\n', '8']))
with open('17.txt') as f:
    print(f.read())`,
  ],
].map(([id, title, tip, code, data = sample]) => ({ id, title, tip, code, data }));

const nums = (s) => s.trim().split(/\s+/).map(Number);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const rows = (s) => s.split('\n');
const tasks = [
  [
    'first',
    'Первые символы',
    'Выведи первые два символа файла без преобразования в число.',
    'Передай 2 методу read.',
    (s) => s.slice(0, 2),
  ],
  [
    'second',
    'Вторая строка',
    'Выведи вторую строку без пробелов по краям.',
    'Дважды вызови readline и примени strip ко второй строке.',
    (s) => rows(s)[1].trim(),
  ],
  [
    'rest',
    'Остаток файла',
    'Пропусти первую строку и выведи количество оставшихся строк, включая пустые.',
    'После readline примени len к результату readlines.',
    (s) => rows(s).length - 1,
  ],
  [
    'words',
    'Список строк',
    'Напечатай список всех слов через print. Числа пока оставь строками.',
    'Примени split без аргументов к прочитанному тексту.',
    (s) =>
      '[' +
      s
        .trim()
        .split(/\s+/)
        .map((x) => "'" + x + "'")
        .join(', ') +
      ']',
  ],
  [
    'count',
    'Сколько чисел?',
    'Выведи количество чисел во всём файле.',
    'Посчитай элементы после split.',
    (s, a) => a.length,
  ],
  [
    'list',
    'Список чисел',
    'Выведи все целые числа одним списком в исходном порядке.',
    'Передай результат split в map с функцией int. Собери список.',
    (s, a) => '[' + a.join(', ') + ']',
  ],
  [
    'edges',
    'Крайние числа',
    'Выведи сумму первого и последнего числа.',
    'У списка есть индексы 0 и −1.',
    (s, a) => a[0] + a.at(-1),
  ],
  [
    'total',
    'Общая сумма',
    'Выведи сумму всех чисел файла.',
    'Функция sum принимает список чисел.',
    (s, a) => sum(a),
  ],
  [
    'range',
    'Размах',
    'Выведи разность наибольшего и наименьшего чисел.',
    'Примени max и min к одному списку целых чисел.',
    (s, a) => Math.max(...a) - Math.min(...a),
  ],
  [
    'negative',
    'Ниже нуля',
    'Выведи количество отрицательных чисел.',
    'Увеличивай счётчик, если x < 0.',
    (s, a) => a.filter((x) => x < 0).length,
  ],
  [
    'even',
    'Чётные числа',
    'Выведи сумму чётных чисел, включая отрицательные.',
    'Проверь остаток от деления на 2.',
    (s, a) => sum(a.filter((x) => x % 2 === 0)),
  ],
  [
    'maxpos',
    'Первый максимум',
    'Выведи номер первого вхождения максимума. Нумерация с единицы.',
    'Метод index возвращает индекс с нуля.',
    (s, a) => a.indexOf(Math.max(...a)) + 1,
  ],
  [
    'lines',
    'Суммы по строкам',
    'Выведи сумму каждой строки с новой строки. Для пустой строки выведи 0.',
    'В цикле по файлу применяй split к отдельной строке. Сумма пустого списка равна нулю.',
    (s) =>
      rows(s)
        .map((r) => sum(nums(r)))
        .join('\n'),
  ],
  [
    'long',
    'Самая длинная строка',
    'Выведи наибольшее количество чисел в одной строке.',
    'Сравнивай длины списков после split для каждой строки.',
    (s) => Math.max(...rows(s).map((r) => (r.trim() ? nums(r).length : 0))),
  ],
  [
    'pairs',
    'Соседние числа',
    'Выведи количество соседних пар с разными знаками. Ноль не имеет знака. Границы строк не учитывай.',
    'У чисел с разными знаками произведение отрицательное.',
    (s, a) => a.slice(1).filter((x, i) => x * a[i] < 0).length,
  ],
  [
    'best',
    'Максимальная сумма пары',
    'Выведи наибольшую сумму двух соседних чисел во всём файле. Пары могут пересекаться.',
    'Начни с суммы первой пары. Все суммы могут быть отрицательными.',
    (s, a) => Math.max(...a.slice(1).map((x, i) => x + a[i])),
  ],
].map(([id, title, prompt, tip, answer]) => ({
  id,
  title,
  prompt,
  tip,
  answer,
  data: sample,
  code: open + '# Напиши решение и выведи ответ через print()',
}));

const tests = [sample, spaced, '-7  -8\n  -2  -2 \n-11', '99\n0 3  99 5\n2 8', '10 7\n-3\t0\n4 -9 12'];
const key = 'sborka.files.v1';
export function mount(root) {
  let state = {},
    stop;
  try {
    state = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }
  function draw() {
    stop?.();
    const practice = !!state.practice;
    const items = practice ? tasks : demos;
    const pos = state[practice ? 'task' : 'demo'] || 0;
    const item = items[pos];
    const draft = (state[item.id] ??= { data: item.data, code: item.code });
    const select = (i) => {
      state[practice ? 'task' : 'demo'] = i;
      draw();
    };
    root.innerHTML = `<nav><button aria-pressed="${!practice}">Примеры</button><button aria-pressed="${practice}">Практика</button>
      <button class="reset" title="Сбросить тренажёр" aria-label="Сбросить тренажёр">↻</button></nav>
      <details><summary>Как прочитать все числа одной строкой?</summary>
      <pre>${line}
print(a)</pre>
      <p>Читай изнутри. <code>open()</code> открывает файл для чтения. <code>read()</code> возвращает весь оставшийся текст одной строкой Python. <code>split()</code> делит её по пробелам, переносам строк и табуляции, пропуская повторы. У <code>split(' ')</code> разделитель только один пробел, поэтому два подряд дают пустой элемент.</p>
      <p><code>map(int, ...)</code> преобразует слова в целые числа по мере перебора. <code>list()</code> собирает их в список. Для исходного файла получится</p>
      <pre>[12, -5, 7, 20, 3, -8, 15]</pre></details>
      <div class="fl-row">${items.map((x, i) => `<button aria-pressed="${pos === i}" class="${state[x.id]?.done ? 'done' : ''}" title="${x.title}">${practice ? i + 1 : x.title}</button>`).join('')}</div>
      <div><h2>${item.title}</h2><p>${item.prompt || item.tip}</p>
      <p>${practice ? 'Запиши решение в тетрадь. Для проверки оставь в выводе только ответ.' : 'Предскажи вывод каждого print(), запусти код и сравни. Затем измени файл или программу.'}</p></div>
      <div class="fl-grid"><article><label for="fl-data">17.txt</label>
      <textarea id="fl-data" spellcheck="false" rows="5"></textarea>
      <p>При запуске Python открывает копию этого текста. Кнопка «Запустить» использует этот текст. Проверка решений использует свои файлы.</p>
      ${practice ? '<details><summary>Подсказка</summary><p>' + item.tip + '</p></details>' : ''}</article>
      <article><label for="fl-code">main.py</label><textarea id="fl-code" spellcheck="false" rows="${Math.max(item.code.split('\n').length, 5)}"></textarea>
      <div class="fl-row"><button class="run">Запустить</button>${practice ? '<button class="check">Проверить на 5 файлах</button>' : ''}<button class="restore">Вернуть исходный код и файл</button></div>
      <p role="status"></p><pre aria-label="Вывод"></pre>
      <footer><button>${pos + 1 === items.length ? (practice ? 'К примерам' : 'К практике') : 'Дальше →'}</button></footer></article></div>`;
    const $ = (q) => root.querySelector(q);
    const status = $('[role=status]'),
      out = $('article pre');
    const data = $('#fl-data'),
      code = $('#fl-code');
    data.value = draft.data;
    code.value = draft.code;
    out.textContent = draft.output ?? 'Здесь появится вывод print()';
    status.textContent = draft.done ? 'Задание решено' : '';
    const mode = (value) => {
      state.practice = value;
      draw();
    };
    $('nav button').onclick = () => mode(false);
    $('nav button:nth-child(2)').onclick = () => mode(true);
    $('.reset').onclick = () => {
      if (confirm('Удалить код, файлы и результаты этого тренажёра?')) {
        state = {};
        draw();
      }
    };
    $('.restore').onclick = () => {
      delete state[item.id];
      draw();
    };
    root.querySelectorAll('.fl-row:first-of-type button').forEach((b, i) => (b.onclick = () => select(i)));
    $('footer button').onclick = () => {
      if (pos + 1 === items.length) mode(!practice);
      else select(pos + 1);
      root.scrollIntoView();
    };
    data.oninput = code.oninput = () => {
      stop?.();
      draft.data = data.value;
      draft.code = code.value;
      delete draft.output;
      status.textContent = out.textContent = '';
      if (draft.done) {
        delete draft.done;
        $('.done[aria-pressed=true]')?.classList.remove('done');
      }
      save();
    };
    function run(check) {
      stop?.();
      if (!code.value.trim()) {
        status.textContent = 'Сначала напиши программу.';
        return;
      }
      status.textContent = 'Загрузка Python…';
      out.textContent = '';
      const inputs = check ? tests : [data.value];
      const setup = "with open('17.txt', 'w') as _file:\n    _file.write(__import__('sys').stdin.read())\n";
      stop = execute(setup + code.value, inputs, ({ results, error, running }) => {
        if (error) {
          status.textContent = error;
          return;
        }
        if (!results) {
          if (running) status.textContent = 'Выполнение…';
          return;
        }
        let message = '';
        for (const [i, r] of results.entries()) {
          const s = inputs[i];
          message = r.output || 'Нет вывода';
          if (r.kind) {
            status.textContent = `${r.kind}, строка ${Math.max(1, r.line - 2)}`;
            message += (check ? '\n17.txt\n' + s : '') + '\n' + r.detail;
            break;
          }
          if (!check) {
            status.textContent = 'Вывод программы';
            break;
          }
          const expected = String(item.answer(s, nums(s)));
          if (r.output.trimEnd() !== expected) {
            status.textContent = 'Проверь результат на этом файле';
            message = `17.txt\n${s}\n\nТвой вывод\n${message}\n\nОжидалось\n${expected}`;
            break;
          }
          if (i === inputs.length - 1) {
            draft.done = true;
            $('.fl-row button[aria-pressed=true]').classList.add('done');
            status.textContent = 'Верно! Пройдены все 5 проверок. Вывод для исходного файла';
            message = results[0].output;
          }
        }
        out.textContent = draft.output = message;
        save();
      });
    }
    $('.run').onclick = () => run(false);
    if (practice) $('.check').onclick = () => run(true);
    save();
  }
  draw();
  return () => stop?.();
}
