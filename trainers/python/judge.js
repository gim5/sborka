const messages = {
  SyntaxError: 'Проверь скобки, кавычки, знаки сравнения и двоеточие перед блоком.',
  IndentationError: 'Проверь отступ. Внутри блока добавь четыре пробела.',
  TabError: 'Замени табуляцию четырьмя пробелами.',
  NameError: 'Такое имя ещё не задано. Сверь написание и порядок строк.',
  ValueError: 'Для int нужна запись целого числа. Проверь пустые строки и лишние символы.',
  EOFError: 'Ввод закончился. Проверь, сколько раз выполняется input().',
  Limit: 'Вывод превысил 16 КиБ. Проверь, где стоит print и заканчивается ли цикл.',
  ZeroDivisionError: 'Делитель оказался нулём. Проверь его значение.',
};
export function normalize(text, multi) {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n$/, '')
    .replace(/ +/g, (x) => (multi ? ' ' : x));
}
export function judge(results, tests, source) {
  for (const [i, result] of results.entries()) {
    const { output, kind, line, detail } = result;
    const test = tests?.[i];
    const multi = /^-?\d+( -?\d+)+$/.test(test?.[1]);
    if (kind || (test && normalize(output, multi) !== normalize(test[1], multi))) {
      return {
        test,
        output,
        detail: kind && kind + ': ' + detail,
        message: kind
          ? 'Строка ' +
            line +
            ' – ' +
            source.split('\n')[line - 1] +
            '\n' +
            (messages[kind] || 'Посмотри текст ошибки и проверь эту строку.')
          : 'Сравни строки. Например, вместо «Ответ 5» нужен только «5». Убери подсказки из input() и лишние print().',
      };
    }
  }
  return tests ? { passed: true } : { output: results[0].output };
}
