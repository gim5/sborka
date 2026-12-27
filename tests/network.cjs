const assert = require('node:assert/strict');
const { fresh, issue, assess, load } = require('../trainers/network.js');
function wire(s, ...edges) {
  for (const [a, b] of edges) {
    assert.equal(issue(s, a, b), '');
    s.edges.push([a, b]);
  }
  return s;
}
const solutions = [
  [[0, 3]],
  [
    [0, 1],
    [1, 3],
  ],
  [[1, 2]],
  [[1, 7]],
  [
    [1, 4],
    [4, 5],
  ],
];
for (const [l, edges] of solutions.entries()) {
  const s = fresh(l);
  assert.equal(assess(s, l).ok, false);
  assert.equal(assess(wire(s, ...edges), l).ok, true);
}
const printer = fresh(2);
printer.edges = [
  [0, 1],
  [2, 3],
];
assert.deepEqual(
  assess(printer, 2)
    .rows.slice(0, 2)
    .map((r) => r.ok),
  [false, true],
);
const broken = fresh(5);
broken.edges.pop();
assert(assess(wire(broken, [1, 2], [1, 3]), 5).ok);
const internet = wire(fresh(4), [4, 5], [1, 4]);
internet.edges = internet.edges.filter((e) => !e.includes(2));
assert.deepEqual(assess(internet, 4).trace, [6, 7, 1, 4, 5]);
assert(!assess(internet, 4).ok);
const ip = fresh(6);
for (const last of ['0', '10', '11', '255', '256', '01', '', '1', '254']) {
  ip.nodes[2].ip = '192.168.1.' + last;
  assert.equal(assess(ip, 6).ok, ['1', '254'].includes(last));
}
const lab = wire(fresh(7), [1, 7], [1, 6], [1, 0], [1, 3], [1, 4]);
assert(issue(lab, 1, 2));
assert(issue(lab, 0, 8));
assert(issue(lab, 4, 7));
assert(issue(lab, 5, 8));
const project = wire(fresh(8), [0, 1], [1, 3], [1, 2], [1, 9], [1, 7], [6, 7], [7, 8], [7, 10], [7, 11]);
assert.equal(assess(project, 8).rows.length, 15);
assert(assess(project, 8).ok);
for (const edge of project.edges)
  assert(!assess({ ...project, edges: project.edges.filter((e) => e !== edge) }, 8).ok);
const swapped = structuredClone(project);
swapped.edges[0] = [0, 7];
swapped.edges[5] = [1, 6];
assert(!assess(swapped, 8).ok);
const saved = load(JSON.stringify({ labs: { 8: { ...project, done: true }, 7: { ...lab, done: true } } }));
assert(saved.labs[8].done);
assert(!saved.labs[7].done);
console.log('Проверки сети пройдены');
