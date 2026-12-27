import { region, trace } from './geometry.mjs';
const peach = '#ffb277',
  blue = '#89cdff',
  mint = '#99e7c7',
  lav = '#cfbaff';
const fmt = (n) => Number(n.toFixed(3)).toLocaleString('ru');
const point = (x, y) => '(' + fmt(x) + '; ' + fmt(y) + ')';
export function plot(canvas, read, stepLine) {
  const ctx = canvas.getContext('2d'),
    img = new Image();
  let path = trace([1, []]),
    step = 0,
    opts = {},
    view = 0,
    cx = 0,
    cy = 0,
    zoom = 1,
    spanX = 8,
    spanY = 6;
  let drag,
    selected,
    marks = [],
    hide = false,
    travel = false,
    scale = 1,
    W,
    H,
    highlight;
  const X = (x) => W / 2 + (x - cx) * scale,
    Y = (y) => H / 2 - (y - cy) * scale;
  function reset() {
    let [left, bottom, right, top] = opts.bounds || [0, 0, 0, 0];
    for (const { x, y } of path) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      bottom = Math.min(bottom, y);
      top = Math.max(top, y);
    }
    cx = (left + right) / 2;
    cy = (bottom + top) / 2;
    spanX = Math.max(4, right - left);
    spanY = Math.max(3, top - bottom);
    zoom = 1;
  }
  function paint(t = 1) {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    if (!W || !H) return;
    const d = Math.min(3, devicePixelRatio);
    if (canvas.width !== Math.round(W * d) || canvas.height !== Math.round(H * d)) {
      canvas.width = Math.round(W * d);
      canvas.height = Math.round(H * d);
    }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, W, H);
    scale = Math.max(0.0000001, Math.min((W - 132) / spanX, (H - 92) / spanY, 78) * zoom);
    const line = (x, y, u, v, c, w = 1) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(u, v);
      ctx.lineWidth = w;
      ctx.strokeStyle = c;
      ctx.stroke();
    };
    const label = (s, x, y, c = '#b6c8d9') => {
      ctx.fillStyle = c;
      ctx.fillText(s, x, y);
    };
    const dot = (x, y, c, r = 4, ring = false) => {
      ctx.beginPath();
      ctx.arc(X(x), Y(y), r, 0, 7);
      ctx.fillStyle = ring ? '#19202a' : c;
      ctx.fill();
      if (ring) {
        ctx.strokeStyle = c;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };
    const fill = ([x, y, u, v], c) => {
      ctx.fillStyle = c;
      ctx.fillRect(X(x), Y(v), scale * (u - x), scale * (v - y));
    };
    const f = path[step],
      p = f.prev || f,
      complete = step === path.length - 1 && t === 1;
    const gap = scale >= 13 ? 1 : Math.pow(10, Math.ceil(Math.log10(13 / scale)));
    const every = Math.max(1, Math.ceil(38 / (gap * scale)));
    const axisX = Math.max(20, Math.min(W - 20, X(0))),
      axisY = Math.max(20, Math.min(H - 22, Y(0)));
    ctx.font = '13px Inter, sans-serif';
    ctx.textAlign = 'center';
    for (let i = Math.ceil((cx - W / 2 / scale) / gap); i * gap <= cx + W / 2 / scale; i++) {
      const x = X(i * gap);
      line(x, 0, x, H, '#34414e');
      if (i % every === 0 && x > 12 && x < W - 29) label(String(i * gap), x + (i ? 0 : -11), axisY + 17);
    }
    for (let i = Math.ceil((cy - H / 2 / scale) / gap); i * gap <= cy + H / 2 / scale; i++) {
      const y = Y(i * gap);
      line(0, y, W, y, '#34414e');
      if (i && i % every === 0 && y > 25 && y < H - 10) label(String(i * gap), axisX - 14, y + 4);
    }
    line(X(0), 0, X(0), H, '#8596a7', 1.5);
    line(0, Y(0), W, Y(0), '#8596a7', 1.5);
    if (Y(0) >= 0 && Y(0) <= H) {
      label('x', W - 17, Y(0) - 9);
      for (let z of [-1, 1]) line(W - 9, Y(0) + z * 4, W - 1, Y(0), '#8596a7');
    }
    if (X(0) >= 0 && X(0) <= W) {
      label('y', X(0) + 13, 16);
      for (let z of [-1, 1]) line(X(0) + z * 4, 9, X(0), 1, '#8596a7');
    }
    if (complete && opts.boxes) {
      const both = opts.boxes.length > 1,
        all = region(opts.boxes, 'union'),
        over = region(opts.boxes, 'intersection');
      if (both) {
        fill(opts.boxes[0], peach + '1c');
        fill(opts.boxes[1], blue + '25');
        label('A', X(1), Y(4) - 10, peach);
        label('B', X(7), Y(5) - 10, blue);
        ctx.save();
        ctx.beginPath();
        ctx.rect(X(4), Y(4), 2 * scale, 2 * scale);
        ctx.clip();
        fill([4, 2, 6, 4], lav + '44');
        for (let x = X(4) - 2 * scale; x < X(6); x += 10) line(x, Y(2), x + 2 * scale, Y(4), lav + '88');
        ctx.restore();
      } else if (view === 0)
        for (let i = 0; i < 6; i++)
          for (let j = 0; j < 4; j++) fill([i, j, i + 1, j + 1], peach + ((i + j) % 2 ? '43' : '26'));
      if (!(both ? view === 3 : view === 0))
        for (let i = 0; i <= 8; i++)
          for (let j = 0; j <= 5; j++) {
            const kind = (both && view !== 1 ? over : all)(i, j);
            if (kind && (both ? view !== 2 || kind === 2 : view === 3 || kind === 3 - view))
              dot(i, j, kind === 1 ? lav : mint, 5, kind === 1);
          }
    }
    if (complete && opts.area) fill([0, 0, 10, 11], lav + 'aa');
    const x = p.x + (f.x - p.x) * t,
      y = p.y + (f.y - p.y) * t,
      a = f.op === 'turn' ? p.a + f.v * t : f.a;
    for (let i = 1; i <= step; i++) {
      const e = path[i],
        u = i === step ? x : e.x,
        v = i === step ? y : e.y;
      const c =
        /^(#[0-9a-f]{3,8}|[a-z]{3,24})$/i.test(e.color) && CSS.supports('color', e.color)
          ? e.color
          : e.group % 2
            ? blue
            : peach;
      if (e.draw)
        line(
          X(e.prev.x),
          Y(e.prev.y),
          X(u),
          Y(v),
          highlight === e.line ? mint : c,
          highlight === e.line ? 5 : Math.max(2.6, e.width),
        );
      else if (e.op === 'move' && travel) {
        ctx.setLineDash([5, 5]);
        line(X(e.prev.x), Y(e.prev.y), X(u), Y(v), '#bac5d2');
        ctx.setLineDash([]);
      } else if (e.op === 'dot') dot(u, v, e.color ? c : mint, e.v / 2);
    }
    for (const [u, v] of marks) dot(u, v, '#ffe085', 6, true);
    if (selected) dot(...selected, '#fff', 8, true);
    if (!hide && f.show && (!opts.boxes || !complete) && img.naturalWidth) {
      ctx.save();
      ctx.translate(X(x), Y(y));
      ctx.rotate((-a * Math.PI) / 180);
      const size = Math.max(25, Math.min(scale * 0.98, 50));
      ctx.drawImage(img, -size / 2, -size / 2, size, size);
      ctx.restore();
      const arrow = (a * Math.PI) / 180;
      const nose = size / 2 + 6;
      line(
        X(x) + Math.cos(arrow) * nose,
        Y(y) - Math.sin(arrow) * nose,
        X(x) + Math.cos(arrow) * (nose + 7),
        Y(y) - Math.sin(arrow) * (nose + 7),
        mint,
        2,
      );
      for (const dir of [-1, 1])
        line(
          X(x) + Math.cos(arrow) * (nose + 7),
          Y(y) - Math.sin(arrow) * (nose + 7),
          X(x) + Math.cos(arrow) * nose + dir * Math.sin(arrow) * 4,
          Y(y) - Math.sin(arrow) * nose + dir * Math.cos(arrow) * 4,
          mint,
          2,
        );
      if (f.op === 'turn' && !complete) {
        ctx.beginPath();
        ctx.arc(X(x), Y(y), 27, (-p.a * Math.PI) / 180, (-a * Math.PI) / 180, f.v > 0);
        ctx.strokeStyle = mint;
        ctx.lineWidth = 2;
        ctx.stroke();
        label(fmt(f.v) + '°', X(x) + 30, Y(y) - 22, mint);
      }
    }
    read.textContent =
      (selected ? 'Узел ' + point(...selected) + '   ' : '') +
      point(x, y) +
      '   ' +
      fmt(((a % 360) + 360) % 360) +
      '°   ' +
      (f.pen ? 'Перо опущено' : 'Перо поднято') +
      '   Клетка ' +
      fmt(gap) +
      (f.n > 1 ? '   Строка ' + f.line + ' × ' + f.n : '');
  }
  const ro = new ResizeObserver(() => paint());
  ro.observe(canvas);
  img.onload = () => paint();
  img.src = 'class-art/python-turtle.svg';
  function pick(e) {
    const r = canvas.getBoundingClientRect();
    return [
      Math.round(cx + (e.clientX - r.left - W / 2) / scale),
      Math.round(cy - (e.clientY - r.top - H / 2) / scale),
    ];
  }
  function mark() {
    const i = marks.findIndex((m) => String(m) === String(selected));
    if (i < 0) marks.push(selected);
    else marks.splice(i, 1);
    paint();
  }
  canvas.onpointerdown = (e) => {
    drag = [e.clientX, e.clientY, cx, cy];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      cx = drag[2] - (e.clientX - drag[0]) / scale;
      cy = drag[3] + (e.clientY - drag[1]) / scale;
    } else selected = pick(e);
    paint();
  };
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 4) {
      selected = pick(e);
      mark();
    }
    drag = null;
  };
  canvas.onpointercancel = () => (drag = null);
  canvas.onpointerleave = () => {
    selected = null;
    paint();
  };
  canvas.onkeydown = (e) => {
    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const [x, y] = selected || [0, 0];
      selected = [
        x + (e.key === 'ArrowRight') - (e.key === 'ArrowLeft'),
        y + (e.key === 'ArrowUp') - (e.key === 'ArrowDown'),
      ];
      paint();
    } else if (e.key === 'Enter') {
      selected ??= [0, 0];
      mark();
    }
  };
  return {
    set(arr, data) {
      path = arr;
      opts = data;
      step = arr.length - 1;
      travel = !!opts.travel;
      reset();
      paint();
    },
    step(i, t = 1) {
      step = i;
      paint(t);
      stepLine(path[i]);
    },
    layer(i) {
      view = i;
      paint();
    },
    light(i) {
      highlight = i;
      paint();
    },
    control(key) {
      if (key === 'home') reset();
      if (key === 'hide') hide = !hide;
      if (key === 'travel') travel = !travel;
      if (key === 'clear') marks = [];
      if (key === 'in' || key === 'out')
        zoom = Math.max(0.4, Math.min(200, zoom * (key === 'in' ? 1.5 : 1 / 1.5)));
      paint();
    },
    dispose() {
      ro.disconnect();
      img.onload = null;
    },
  };
}
