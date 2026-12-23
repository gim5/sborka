import { execute } from './python/runner.js';

const sample = '12 -5 7\n20 3\n-8 15';
const spaced = '12  -5\t7\n\n20 3\n-8 15';
const open = "f = open('17.txt')\n";
const line = "a = list(map(int, open('17.txt').read().split()))";
const demos = [
  [
    'all',
    'От файла до списка',
    'Проследи путь от текста до чисел. На каком шаге исчезают кавычки у элементов списка?',
    open +
      `s = f.read()
f.close()
print(repr(s))
words = s.split()
print(words)
a = list(map(int, words))
print(a)`,
  ],
  [
    'open',
    'open()',
    "open('17.txt') открывает файл для чтения. В f хранится файловый объект. Какой вывод покажет имя файла?",
    open +
      `print(f)
print(f.name)
print(f.mode)
f.close()`,
  ],
  [
    'read',
    'read()',
    'read() читает весь оставшийся текст в одну строку Python. Сколько строк на экране займёт print(s)?',
    open +
      `s = f.read()
print(s)
print(repr(s))
f.close()`,
  ],
  [
    'part',
    'read(n)',
    'read(n) читает до n символов. Следующий вызов продолжает чтение. Замени 8 на 7. Где окажется перенос строки?',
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
    'readlines() собирает оставшиеся строки в список. Что вернёт второй вызов?',
    open +
      `print(repr(f.readline()))
print(f.readlines())
print(f.readlines())`,
  ],
  [
    'strip',
    'strip()',
    'strip() убирает пробельные символы с обоих краёв. rstrip() очищает только правый край. Сравни результаты.',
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
    "split() делит текст на слова по пробелам, табуляции и переносам строк. Найди пустой элемент в результате split(' ').",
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
    'int() превращает запись целого числа в число. Сравни сложение строк и чисел.',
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
    'map(int, b) преобразует элементы в целые числа при переборе. list() собирает их в список. Проверь тип первого элемента.',
    open +
      `b = f.read().split()
print(b)
m = map(int, b)
a = list(m)
print(a)
print(type(a[0]))`,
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
    print(f.name)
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

const stages = [
  ['Открываем', 'open with'],
  ['Читаем', 'read part first row rows strip second rest'],
  ['Разбиваем', 'split words count'],
  ['Получаем числа', 'int map list all one'],
  ['Решаем задачи', 'edges total range negative even maxpos loop lines long pairs best'],
  ['Доп', 'seek write'],
].map(([title, ids]) => ({ title, ids: ids.split(' ') }));
const route = stages.flatMap(stage => stage.ids);
const notes = {
  open: "Режим r означает чтение. Замени print(f.mode) на print(f.closed). Повтори эту команду после f.close(). Сравни значения.",
  with: "f.closed показывает, закрыт ли файл. Перенеси последнюю команду внутрь блока. Запусти код ещё раз.",
  read: "repr() показывает перенос строки как \\n. Перед f.close() добавь print(repr(f.read())). В конце файла read() вернёт пустую строку.",
  split: "Вызов split(' ') делит текст по одному пробелу. Два пробела подряд дают пустой элемент. splitlines() делит текст на строки.",
  map: "Добавь print(next(m)) перед list(m). Первый элемент уже прочитан. Какие числа попадут в список?",
  one: "Читай выражение изнутри. Открой файл. Прочитай текст. Раздели его на слова. Преобразуй слова в числа. Собери список.",
};
const tests = [sample, spaced, '-7  -8\n  -2  -2 \n-11', '99\n0 3  99 5\n2 8', '10 7\n-3\t0\n4 -9 12'];
const key = 'sborka.files.v1';
export function mount(root) {
  let state = {},
    stop;
  try {
    state = JSON.parse((window.sborkaStudy?.storage ?? localStorage).getItem(key)) || {};
  } catch {}
  function save() {
    try {
      (window.sborkaStudy?.storage ?? localStorage).setItem(key, JSON.stringify(state));
    } catch {}
  }
  function draw() {
    stop?.();
    // Resolve saved positions against the original arrays, independent of lesson order.
    const previous = state.practice ? tasks[state.task] : demos[state.demo];
    const pos = Math.max(0, route.indexOf(state.step ?? previous?.id));
    const id = route[pos];
    const stage = stages.find(group => group.ids.includes(id));
    const find = name => demos.find(x => x.id === name) || tasks.find(x => x.id === name);
    const item = find(id);
    const practice = !!item.answer;
    const label = x => x.answer ? '№' + (tasks.indexOf(x) + 1) : x.title;
    const draft = (state[id] ??= { data: item.data, code: item.code });
    const select = name => {
      state.step = name;
      draw();
      root.scrollIntoView({block: 'start'});
      root.querySelector('h2').focus({preventScroll: true});
    };
    const button = name => {
      const x = find(name);
      return `<button data-step="${name}" aria-pressed="${name === id}" class="${state[name]?.done ? 'done' : ''}" title="${x.title}">${label(x)}</button>`;
    };
    const next = find(route[pos + 1]);
    root.innerHTML = `<nav aria-label="Разделы урока">${stages.map(group =>
      `<button data-step="${group.ids[0]}" aria-pressed="${group === stage}">${group.title}</button>`).join('')}
      <button class="reset" title="Сбросить тренажёр" aria-label="Сбросить тренажёр">↻</button></nav>
      <div class="fl-row">${stage.ids.map(button).join('')}</div>
      <div><h2 tabindex="-1">${practice ? label(item) + ' ' : ''}${item.title}</h2>
      <p>${item.prompt || item.tip}</p>
      <p>${practice ? 'Запиши решение в тетрадь. Выведи только ответ.' : 'Предскажи вывод. Нажми «Запустить». Сравни результат с прогнозом.'}</p></div>
      <div class="fl-grid"><article><label for="fl-data">17.txt</label>
      <textarea id="fl-data" spellcheck="false" rows="5"></textarea>
      <p>Измени текст и запусти код снова.${practice ? ' Кнопка «Проверить» использует пять заданных файлов.' : ''}</p>
      ${practice ? '<details><summary>Подсказка</summary><p>' + item.tip + '</p></details>' : notes[id] ? '<details><summary>Что проверить?</summary><p>' + notes[id] + '</p></details>' : ''}</article>
      <article><label for="fl-code">main.py</label><textarea id="fl-code" spellcheck="false" rows="${Math.max(item.code.split('\n').length, 5)}"></textarea>
      <div class="fl-row"><button class="run">Запустить</button>${practice ? '<button class="check">Проверить на 5 файлах</button>' : ''}<button class="restore">Вернуть исходный код и файл</button></div>
      <p role="status"></p><pre aria-label="Вывод"></pre>
      <footer>${pos ? '<button data-step="' + route[pos - 1] + '">← Назад</button>' : ''}
      ${next ? `<button data-step="${next.id}">${next.answer ? label(next) + ' ' : ''}${next.title} →</button>` : '<button data-step="open">К началу</button>'}</footer></article></div>
      <details><summary>Все задания</summary><div class="fl-row">${tasks.map(x => button(x.id)).join('')}</div></details>`;
    const $ = (q) => root.querySelector(q);
    const status = $('[role=status]'),
      out = $('article pre');
    const data = $('#fl-data'),
      code = $('#fl-code');
    data.value = draft.data;
    code.value = draft.code;
    out.textContent = draft.output ?? 'Здесь появится вывод print()';
    status.dataset.result = draft.done ? 'correct' : '';
    status.textContent = draft.done ? 'Задание решено' : '';
    root.querySelectorAll('[data-step]').forEach(b => b.onclick = () => select(b.dataset.step));
    const mark = done => root.querySelectorAll(`.fl-row [data-step="${id}"]`).forEach(b => b.classList.toggle('done', done));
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
    data.oninput = code.oninput = () => {
      stop?.();
      draft.data = data.value;
      draft.code = code.value;
      delete draft.output;
      status.dataset.result = '';
      status.textContent = out.textContent = '';
      if (draft.done) {
        delete draft.done;
        mark(false);
      }
      save();
    };
    function run(check) {
      stop?.();
      status.dataset.result = '';
      if (!code.value.trim()) {
        status.dataset.result = 'incorrect';
        status.textContent = 'Сначала напиши программу.';
        return;
      }
      status.textContent = 'Загрузка Python…';
      out.textContent = '';
      const submitted = code.value;
      const inputs = check ? tests : [data.value];
      const setup = "with open('17.txt', 'w') as _file:\n    _file.write(__import__('sys').stdin.read())\n";
      stop = execute(setup + code.value, inputs, ({ results, error, running }) => {
        if (error) {
          status.dataset.result = 'incorrect';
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
            status.dataset.result = 'incorrect';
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
            status.dataset.result = 'incorrect';
            status.textContent = 'Проверь результат на этом файле';
            message = `17.txt\n${s}\n\nТвой вывод\n${message}\n\nОжидалось\n${expected}`;
            break;
          }
          if (i === inputs.length - 1) {
            draft.done = true;
            mark(true);
            status.dataset.result = 'correct';
            status.textContent = 'Верно! Пройдены все 5 проверок. Вывод для исходного файла';
            message = results[0].output;
          }
        }
        if (check) window.sborkaStudy?.record('files',item.id,submitted,results.length === inputs.length &&
          results.every((r,i)=>!r.kind && r.output.trimEnd()===String(item.answer(inputs[i],nums(inputs[i])))));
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

