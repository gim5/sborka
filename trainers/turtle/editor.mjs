export function editor(area, mirror, nums, run, change) {
  const colors = {
    comment: '#a0c9b8',
    string: '#a7e8c2',
    word: '#c7b1ff',
    number: '#ffbe86',
    call: '#93ceff',
  };
  const syntax =
    /(#.*)|("[^"]*"|'[^']*')|\b(for|in|import|from|as|while|if|else|def|return|and|or|not|True|False)\b|(\b\d+(?:\.\d+)?)|(\w+(?=\())/g;
  let active = 0;
  function sync() {
    mirror.scrollTop = nums.scrollTop = area.scrollTop;
    mirror.scrollLeft = area.scrollLeft;
  }
  function light(n, follow = false) {
    if (active === n) return;
    mirror.children[active - 1]?.classList.remove('lit');
    active = n;
    const row = mirror.children[n - 1];
    row?.classList.add('lit');
    if (follow && row) {
      const top = row.offsetTop;
      if (top < area.scrollTop || top + row.offsetHeight > area.scrollTop + area.clientHeight)
        area.scrollTop = Math.max(0, top - area.clientHeight / 2);
    }
    sync();
  }
  function cursor() {
    light(area.value.slice(0, area.selectionStart).split('\n').length);
  }
  function render() {
    active = 0;
    const rows = area.value.split('\n');
    nums.textContent = rows.map((_, i) => i + 1).join('\n');
    mirror.replaceChildren(
      ...rows.map((s) => {
        const row = document.createElement('div');
        let i = 0;
        for (const m of s.matchAll(syntax)) {
          row.append(s.slice(i, m.index));
          const span = document.createElement('span');
          span.style.color = Object.values(colors)[m.slice(1).findIndex(Boolean)];
          span.textContent = m[0];
          row.append(span);
          i = m.index + m[0].length;
        }
        row.append(s.slice(i) || ' ');
        return row;
      }),
    );
    cursor();
    sync();
  }
  area.onscroll = sync;
  area.oninput = () => {
    render();
    change();
  };
  area.onkeyup = area.onclick = area.onfocus = cursor;
  let exit = false;
  area.onkeydown = (e) => {
    if (e.key === 'Escape') {
      exit = true;
      return;
    }
    if (e.key === 'Tab' && exit) {
      exit = false;
      return;
    }
    exit = false;
    const a = area.selectionStart,
      b = area.selectionEnd,
      s = area.value,
      l = s.lastIndexOf('\n', a - 1) + 1;
    if (e.key === 'Enter') {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) return run();
      const line = s.slice(l, a);
      area.setRangeText('\n' + line.match(/^ */)[0] + (/:\s*(#.*)?$/.test(line) ? '    ' : ''), a, b, 'end');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey || a !== b) {
        const part = s.slice(l, b),
          next = part.replace(/^/gm, '    ');
        area.setRangeText(
          e.shiftKey ? part.replace(/^ {1,4}/gm, '') : next,
          l,
          b,
          a === b ? 'end' : 'select',
        );
      } else area.setRangeText(' '.repeat(4 - ((a - l) % 4)), a, b, 'end');
    } else return;
    area.oninput();
    light(0);
    light(area.value.slice(0, area.selectionStart).split('\n').length, true);
  };
  render();
  return { light, render };
}
