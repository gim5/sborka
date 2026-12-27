const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(__dirname + '/../class-topics/models.js', 'utf8');
const { polynomial, number, math, computer, first, base, stock } = vm.runInNewContext(
  source.replace(
    /return lessons;?\s*}\)\(\)\s*;?\s*$/,
    'return {polynomial,number,math,computer,first,base,stock}})();modelLessons',
  ),
);
test('формулы и ограниченная грамматика', () => {
  for (const s of ['40x − 2x²', 'x(40 − 2x)', '(40-2*x)×x', '40·x-2x^2'])
    assert.deepEqual([...polynomial(s, 'x')], [0, 40, -2]);
  for (const s of ['', '2(3', '1/0', 'x;alert()', 't', 'x^3', '2 3', 'x)'])
    assert.equal(polynomial(s, 'x'), null);
  for (const s of ['', 'NaN', 'Infinity', '2 руб.']) assert.ok(Number.isNaN(number(s)));
  assert.equal(number(' 15,79 '), 15.79);
});
test('площадь и максимум', () => {
  for (const [x, a] of [
    [5, 125],
    [10, 200],
    [14, 224],
    [15, 225],
    [16, 224],
    [25, 125],
  ])
    assert.equal(x * (30 - x), a);
  for (let x = 1; x < 30; x++) assert.equal(225 - (x - 15) ** 2, x * (30 - x));
});
test('границы и первый час', () => {
  for (const [w, q, p, h] of base)
    assert.equal(w >= 600 ? 0 : q <= p ? 'Не наполнится' : Math.ceil((600 - w) / (q - p)), h);
  for (const [t, s, d, u, h] of stock)
    assert.equal(s >= t ? 0 : d <= u ? 'Не достигнет' : Math.ceil((t - s) / (d - u)), h);
  for (const [q, a, b] of [
    [30, 22, 28],
    [40, 16, 19],
    [50, 13, 15],
  ]) {
    assert.equal(first(q), a);
    const volume = (n) => 50 * (q - 2) * (1 - 0.98 ** n);
    assert(volume(b - 1) < 600 && volume(b) >= 600);
  }
});
test('устойчивые ключи и отдельные задачи закрепления', () => {
  for (const steps of [math, computer]) {
    assert.equal(new Set(steps.map((s) => s[0])).size, steps.length);
    assert(steps.slice(-3, -1).every((s) => s[1] === 3 && Array.isArray(s[5])));
    for (const s of steps)
      if (s[5])
        for (const [, a, o] of s[5])
          if (typeof o === 'string' && !Array.isArray(a)) assert(o.split('|').includes(a));
  }
});
