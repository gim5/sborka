import assert from 'node:assert/strict';
import { check, rect, region, trace } from '../trainers/turtle/geometry.mjs';
const a = [0, 0, 6, 4];
const count = (f, mode) =>
  Array.from({ length: 121 }, (_, i) => f(i % 11, Math.floor(i / 11))).filter((n) => (mode ? n === mode : n))
    .length;
const inside = region([a], 'union');
assert.equal(count(inside, 2), 15);
assert.equal(count(inside, 1), 20);
assert.equal(count(inside), 35);
const both = [a, [4, 2, 8, 5]];
assert.equal(count(region(both, 'intersection')), 9);
assert.equal(count(region(both, 'union')), 46);
assert.equal(region([a, [6, 0, 8, 4]], 'union')(6, 2), 2);
assert.equal(count(region([a, [6, 4, 8, 6]], 'intersection')), 1);
assert.equal(count(region([a, [7, 4, 8, 6]], 'intersection')), 0);
assert.equal(count(region([a, [1, 1, 2, 2]], 'intersection')), 4);
assert.equal(count(region([a, a], 'union')), 35);
const goal = { lines: [rect(0, 0, 6, 4)] };
const path = (points) => trace([1, points.map(([x, y]) => ['move', 1, 1, x, y, 0, true, true, '', 2, 0])]);
const loop = rect(0, 0, 6, 4).slice(1);
assert.equal(check(path([[2, 0], ...loop, ...loop]), goal), '');
assert.equal(check(path([...loop].slice(0, -1)), goal).length > 0, true);
assert.ok(check(path([...loop, [1, 1]]), goal));
assert.ok(check(path(loop), { ...goal, end: [0, 0, 180, true] }));
assert.equal(check(path(loop), { ...goal, end: [0, 0, 0, true] }), '');
console.log('Geometry checks passed');
