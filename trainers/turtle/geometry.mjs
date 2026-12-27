export function trace([k, events]) {
  if (!Number.isFinite(k) || k <= 0 || !Array.isArray(events) || events.length > 50000)
    throw Error('Проверь масштаб и число команд');
  let group = 0,
    broken = false;
  const path = [{ x: 0, y: 0, a: 0, pen: true, show: true, line: 0, group: 0 }];
  for (const [op, line, n, x, y, a, pen, show, color, width, v] of events) {
    if (
      ![x, y, a, v, line, width, n].every(Number.isFinite) ||
      Math.max(Math.abs(x / k), Math.abs(y / k)) > 1e7
    )
      throw Error('Слишком большие координаты');
    const prev = path.at(-1),
      draw = op === 'move' && pen;
    if (op === 'move' && !pen && path.length > 1) broken = true;
    if (draw && broken) {
      group++;
      broken = false;
    }
    path.push({ x: x / k, y: y / k, a, pen, show, line, n, op, draw, color, width, v, group, prev });
  }
  return path;
}
export const rect = (x, y, w, h) => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
  [x, y],
];
export const segments = (points) => points.slice(1).map((b, i) => [points[i], b]);
const eps = 1e-6;
// Both directions of coverage allow splitting and retracing an edge.
function covers([[x, y], [u, v]], lines) {
  const len = Math.hypot(u - x, v - y);
  if (len < eps) return true;
  const dx = (u - x) / len,
    dy = (v - y) / len;
  const intervals = [];
  for (const pair of lines) {
    if (pair.some(([a, b]) => Math.abs((a - x) * dy - (b - y) * dx) > eps)) continue;
    const q = pair.map(([a, b]) => (a - x) * dx + (b - y) * dy);
    intervals.push([Math.min(...q), Math.max(...q)]);
  }
  let end = 0;
  for (const [l, r] of intervals.sort((a, b) => a[0] - b[0])) {
    if (l > end + eps) break;
    end = Math.max(end, r);
    if (end >= len - eps) return true;
  }
  return false;
}
export function check(path, goal) {
  const lines = path
    .filter((f) => f.draw)
    .map((f) => [
      [f.prev.x, f.prev.y],
      [f.x, f.y],
    ]);
  const target = goal.lines.flatMap(segments);
  if (!lines.length) return 'Следа пока нет. Проверь, опущено ли перо.';
  if (lines.some((l) => !covers(l, target)))
    return goal.extra || 'Есть лишний отрезок. Проверь старт, повороты и длины сторон.';
  if (target.some((l) => !covers(l, lines))) return 'Часть контура пропущена. Пройди программу по шагам.';
  if (goal.end) {
    const [x, y, a, pen] = goal.end,
      f = path.at(-1);
    if (Math.hypot(x - f.x, y - f.y) > eps) return 'Контур совпал. Проверь конечную точку.';
    if (Math.abs(Math.sin(((a - f.a) * Math.PI) / 360)) > eps)
      return 'Проверь направление после последнего поворота.';
    if (pen !== f.pen) return 'Проверь положение пера в конце программы.';
  }
  if (goal.dots) {
    const need = new Set(goal.dots.map((p) => p.join(',')));
    for (const f of path)
      if (f.op === 'dot') {
        const x = Math.round(f.x),
          y = Math.round(f.y);
        if (Math.hypot(x - f.x, y - f.y) > eps || x < 0 || x > 6 || y < 0 || y > 4)
          return 'Проверь масштаб и границы сетки.';
        need.delete([x, y].join(','));
      }
    if (need.size) return 'На сетке пропущены узлы. Правая граница range не входит в перебор.';
  }
  return '';
}
// Integer nodes of axis-aligned regions. Four neighbouring quadrants
// distinguish inside from a shared edge of two adjoining rectangles.
export function region(boxes, mode) {
  const has = (x, y) =>
    boxes[mode === 'intersection' ? 'every' : 'some'](([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);
  return (x, y) =>
    !has(x, y) ? 0 : [-0.1, 0.1].every((dx) => [-0.1, 0.1].every((dy) => has(x + dx, y + dy))) ? 2 : 1;
}
