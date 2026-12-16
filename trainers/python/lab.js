// Models use small bounded inputs; the Python runner is reserved for the editor.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const cell = (x, on = false) => `<span class="chip ${on ? 'lit' : ''}">${x}</span>`;
const tape = (xs, test = () => false) => xs.map((x, i) => cell(x, test(x, i))).join('');
const label = (n, x) => `<span class="meter"><small>${n}</small><strong>${x}</strong></span>`;
const truth = (b) => (b ? 'True' : 'False');
const boxes = (n, d) =>
  range(Math.ceil(n / d))
    .map(
      (i) =>
        `<span class="box">${range(d)
          .map((j) => `<i class="${i * d + j < n ? 'filled' : ''}"></i>`)
          .join('')}</span>`,
    )
    .join('');
const models = {
  15: ['Доведи робота до флага за три шага. Что произойдёт у края поля?', [], () => ''],
  16: [
    'Как поменяется результат, если переставить команды?',
    [['Сначала', ['Прибавить 1', 'Удвоить'], 0]],
    (a) =>
      label('Начало', 3) +
      ' → ' +
      label(a ? '× 2' : '+ 1', a ? 6 : 4) +
      ' → ' +
      label(a ? '+ 1' : '× 2', a ? 7 : 8),
  ],
  '01': [
    'Измени x. Что останется неизменным?',
    [['x', 1, 9, 4]],
    (x) => label('print("x")', 'x') + label('print(x)', x) + label('print(x + 1)', x + 1),
  ],
  17: [
    'На каком шаге можно потерять прежнее a?',
    [
      ['Способ', ['Через temp', 'Без temp'], 0],
      ['После команды', 0, 3, 0],
    ],
    (m, s) => {
      const [cmd, a, b, t] = (
        m
          ? [
              ['Старт', 3, 5],
              ['a = b', 5, 5],
              ['b = a', 5, 5],
              ['Конец', 5, 5],
            ]
          : [
              ['Старт', 3, 5],
              ['temp = a', 3, 5, 3],
              ['a = b', 5, 5, 3],
              ['b = temp', 5, 3, 3],
            ]
      )[s];
      return label('Команда', cmd) + label('a', a) + label('b', b) + label('temp', t ?? '–');
    },
  ],
  18: [
    'Когда удвоение и склейка дают разные записи?',
    [['Ввод', 0, 12, 4]],
    (x) => label('s + s', `"${x}${x}"`) + label('int(s) + int(s)', 2 * x),
  ],
  19: [
    'Как связаны число рядов и количество мест?',
    [
      ['Ряды', 1, 6, 3],
      ['Места в ряду', 1, 8, 4],
    ],
    (a, b) => boxes(a * b, b) + label('Всего мест', a * b),
  ],
  '02': [
    'Одинакова ли сдача за одну и за три тетради?',
    [
      ['Цена, ₽', 1, 10, 7],
      ['Штук', 1, 5, 3],
    ],
    (a, b) => label('Покупка', `${a} × ${b} = ${a * b}`) + label('Сдача с 50 ₽', 50 - a * b),
  ],
  '03': [
    'Какой остаток получится, если убрать один предмет из двух полных коробок?',
    [
      ['Предметы', 0, 25, 10],
      ['В коробке', 2, 6, 5],
    ],
    (n, d) => boxes(n, d) + label('Полных коробок', Math.floor(n / d)) + label('Остаток', n % d),
  ],
  20: [
    'Что изменится через секунду после 3599?',
    [['Секунды', 0, 7320, 3599]],
    (n) =>
      label('Часы', Math.floor(n / 3600)) +
      label('Минуты', Math.floor(n / 60) % 60) +
      label('Секунды', n % 60),
  ],
  21: [
    'При каком x меняется результат сравнения?',
    [['x', 8, 12, 10]],
    (x) =>
      ['<', '==', '>=']
        .map((op, i) => label('x ' + op + ' 10', truth([x < 10, x === 10, x >= 10][i])))
        .join(''),
  ],
  '04': [
    'Откроется ли турникет при десяти баллах? Смени знак и проверь ещё раз.',
    [
      ['Баллы', 7, 13, 10],
      ['Сравнение', ['≥', '>'], 0],
    ],
    (x, b) =>
      label(`${x} ${b ? '>' : '≥'} 10`, truth(b ? x > 10 : x >= 10)) +
      cell((b ? x > 10 : x >= 10) ? 'Открыт' : 'Закрыт', b ? x > 10 : x >= 10),
  ],
  '05': [
    'Какие числа подходят? Объясни, почему при or подходят все.',
    [['Связка', ['and', 'or', 'not (A and B)'], 0]],
    (b) =>
      label('A и B', 'x ≥ 12, x ≤ 16') +
      tape(
        range(9).map((i) => 10 + i),
        (x) => [x >= 12 && x <= 16, x >= 12 || x <= 16, !(x >= 12 && x <= 16)][b],
      ),
  ],
  '06': [
    'Число делится и на 2, и на 3. Сколько сообщений увидишь?',
    [
      ['Число', 1, 12, 6],
      ['Проверки', ['Два if', 'if и elif'], 0],
    ],
    (x, m) =>
      label(
        'Вывод',
        [x % 2 === 0 ? 'Кратно 2' : '', x % 3 === 0 && (!m || x % 2) ? 'Кратно 3' : '']
          .filter(Boolean)
          .join(', ') || 'Нет вывода',
      ),
  ],
  '07': [
    'Получи 5, 3, 1. Затем сделай диапазон пустым.',
    [
      ['Старт', -5, 8, 1],
      ['Предел', -5, 8, 6],
      ['Шаг', -3, 3, 1],
    ],
    (a, b, d) =>
      d
        ? tape(range(Math.max(0, Math.ceil((b - a) / d))).map((i) => a + i * d)) || 'Нет проходов'
        : 'Шаг не может быть нулём',
  ],
  22: [
    'При каком шаге while x > 0 не закончится?',
    [
      ['Начальное x', 0, 5, 3],
      ['Изменение', -2, 1, -1],
    ],
    (x, d) => {
      let a = [x];
      while (a.at(-1) > 0 && a.length < 7) a.push(a.at(-1) + d);
      return (
        tape(a, (x) => x <= 0) +
        (a.at(-1) > 0 ? 'Показ остановлен. Условие остаётся истинным.' : 'Условие ложно. Выход.')
      );
    },
  ],
  23: [
    'Двигайся от нуля по 5 до достижения цели. При какой цели результаты различаются?',
    [['Цель', 0, 20, 0]],
    (x) =>
      label('С проверкой до шага', Math.ceil(x / 5) * 5) +
      label('С обязательным шагом', Math.max(1, Math.ceil(x / 5)) * 5),
  ],
  '08': [
    'Сколько чисел кратно трём, но не пяти? Обрати внимание на 15.',
    [['Предел', 1, 18, 15]],
    (n) => {
      const xs = range(n).map((i) => i + 1),
        ok = (x) => x % 3 === 0 && x % 5 !== 0;
      return tape(xs, ok) + label('Количество', xs.filter(ok).length);
    },
  ],
  '09': [
    'Отбери чётные числа. Чем отличаются три накопителя?',
    [['Предел', 1, 10, 6]],
    (n) => {
      const a = range(Math.floor(n / 2)).map((i) => 2 * i + 2);
      return (
        tape(a) +
        label('Количество', a.length) +
        label(
          'Сумма',
          a.reduce((s, x) => s + x, 0),
        ) +
        label(
          'Произведение',
          a.reduce((p, x) => p * x, 1),
        )
      );
    },
  ],
  24: [
    'Измени ширину и высоту. Сколько раз сработает внутренний print?',
    [
      ['Строки', 1, 6, 3],
      ['Столбцы', 1, 7, 5],
    ],
    (a, b) => boxes(a * b, b) + label('Ячеек', a * b),
  ],
  10: [
    'Прочитай пять значений. Участвует ли длина в подсчёте чётных?',
    [['Прочитано', 0, 5, 1]],
    (n) => {
      const xs = [9, 0, -2, 7, 4];
      return (
        label('N', 5) +
        tape(xs, (_, i) => i < n) +
        label('Текущее x', xs[n - 1] ?? '–') +
        label('Чётных', xs.slice(0, n).filter((x) => x % 2 === 0).length)
      );
    },
  ],
  11: [
    'Когда изменится номер первого максимума? Проверь повтор.',
    [['Прочитано', 1, 5, 1]],
    (n) => {
      const a = [-8, -3, -5, -3, -1].slice(0, n),
        m = Math.max(...a);
      return (
        tape(a, (_, i) => i === a.indexOf(m)) + label('Максимум', m) + label('Первый номер', 1 + a.indexOf(m))
      );
    },
  ],
  12: [
    'Переставь сигнал. Какие числа программа не прочитает?',
    [['Место нуля', 1, 6, 3]],
    (n) => {
      const a = [4, -2, 8, 5, 1];
      a.splice(n - 1, 0, 0);
      return tape(a, (_, i) => i < n - 1) + label('Обработано', n - 1) + label('Осталось во вводе', 6 - n);
    },
  ],
  13: [
    'Удали по одной цифре справа. Куда попадёт ноль?',
    [['Шаг', 0, 4, 0]],
    (n) =>
      tape([...'2094'], (_, i) => i >= 4 - n) +
      label('Осталось', Math.floor(2094 / 10 ** n)) +
      label('Сумма снятых цифр', [0, 4, 13, 13, 15][n]),
  ],
};
export function experiment(id, local) {
  const [prompt, fields, draw] = models[id];
  const values = fields.map((f, i) => local.model?.[i] ?? f.at(-1));
  const controls = fields
    .map(
      ([name, min, max], i) =>
        `<label>${name}${Array.isArray(min) ? `<select data-var="${i}">${min.map((x, j) => `<option value="${j}" ${j === values[i] ? 'selected' : ''}>${x}</option>`).join('')}</select>` : `<output>${values[i]}</output><input type="range" min="${min}" max="${max}" value="${values[i]}" data-var="${i}">`}</label>`,
    )
    .join('');
  const x = local.robot ?? 2;
  return `<div class="lab"><h2>${prompt}</h2><div class="controls">${controls}${id === '15' ? '<button data-action="move:-1">← Влево</button><button data-action="move:1">Вправо →</button>' : ''}<button data-action="restore">Сначала</button></div><div class="display" role="status">${
    id === '15'
      ? tape(
          range(6).map((i) => `${i + 1} ${x === i + 1 ? '◆' : ''}${i === 4 ? '⚑' : ''}`),
          (_, i) => i + 1 === x,
        ) +
        label('Шагов', local.moves || 0) +
        (local.edge ? 'За краем нет клетки.' : x === 5 ? 'Цель достигнута!' : '')
      : draw(...values)
  }</div></div>`;
}

// Render the indentation tree of the curated examples, never arbitrary student code.
export function diagram(code, state, esc) {
  const lines = code
    .split('\n')
    .map((raw, i) => ({ line: i + 1, text: raw.trim(), depth: raw.length - raw.trimStart().length }))
    .filter((x) => x.text);
  let pos = 0;
  function sequence(depth) {
    let html = '';
    while (pos < lines.length && lines[pos].depth === depth && !/^(else:|elif )/.test(lines[pos].text)) {
      html += (depth === 0 ? '<span class="arrow-down" aria-hidden="true">↓</span>' : '') + node();
    }
    return html;
  }
  function node() {
    const { line, text, depth } = lines[pos++];
    const active = line === state.line ? ' hot' : '';
    const flow = /^(if|elif|while|for) /.test(text);
    if (!flow)
      return `<div class="block ${/input\(|^print/.test(text) ? 'io' : ''}${active}">${esc(text)}</div>`;
    const loop = /^(for|while) /.test(text);
    const name = text.startsWith('for ')
      ? 'Ещё значение для ' + text.split(' ')[1] + '?'
      : text.slice(text.indexOf(' ') + 1, -1) + '?';
    const yes = sequence(depth + 4);
    let no = '';
    if (!loop && lines[pos]?.depth === depth) {
      if (lines[pos].text === 'else:') {
        pos++;
        no = sequence(depth + 4);
      } else if (lines[pos].text.startsWith('elif ')) no = node();
    }
    const ok = active && /истинно|Берём/.test(state.msg);
    return `<div class="decision${active}">${esc(name)}</div><div class="paths"><div><b class="${ok ? 'chosen' : ''}">Да</b>${yes}${loop ? '<small>↶ К проверке</small>' : ''}</div><div><b class="${active && !ok ? 'chosen' : ''}">Нет</b>${no || (loop ? 'Выход из цикла' : 'Дальше')}</div></div>`;
  }
  return `<div class="flow"><span class="oval">Начало</span>${sequence(0)}<span class="arrow-down" aria-hidden="true">↓</span><span class="oval">Конец</span></div>`;
}

export function traceTable(states, index, esc) {
  const keys = [...new Set(states.flatMap((s) => Object.keys(s.variables)))];
  const rows = states
    .slice(1, index + 1)
    .map(
      (s, i) =>
        `<tr><th>${i + 1}</th><td>${s.line}</td>${keys.map((k) => `<td class="${states[i].variables[k] !== s.variables[k] ? 'changed' : ''}">${esc(JSON.stringify(s.variables[k]) ?? '–')}</td>`).join('')}<td>${/истинно/.test(s.msg) ? 'Да' : /ложно/.test(s.msg) ? 'Нет' : '–'}</td><td>${esc(s.output.slice(states[i].output.length).trimEnd() || '–')}</td></tr>`,
    )
    .join('');
  return `<div class="digits history" tabindex="0"><table><caption>Таблица исполнения</caption><thead><tr>${['Шаг', 'Строка', ...keys, 'Условие', 'Добавлено в вывод'].map((k) => '<th>' + esc(k) + '</th>').join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
