const robotTrainer = (() => {
  const demo = () => [
    [4,0,0],[8,0,0],[2,0,0],[3,0,0],
    [1,0,0],[5,1,1],[7,0,1],[2,0,0],
    [3,0,0],[6,1,0],[9,0,0],[8,0,0],
    [2,0,0],[1,0,0],[4,0,0],[7,0,0]
  ];
  const name = (i,n) => String.fromCharCode(65+i%n)+(1+Math.floor(i/n));
  const modes = ['Максимум','Минимум'];
  function solve(field) {
    const n = Math.sqrt(field.length), cells = [], ends = [];
    field.forEach(([value,right,down],i) => {
      const from = [];
      if (i%n && !field[i-1][1] && cells[i-1].reachable) from.push(i-1);
      if (i>=n && !field[i-n][2] && cells[i-n].reachable) from.push(i-n);
      const reachable = !i || !!from.length;
      const end = (right || i%n===n-1) && (down || i>=field.length-n);
      const prev = modes.map((_,k) => from.slice().sort((a,b) =>
        (cells[a].sum[k]-cells[b].sum[k])*(k ? 1 : -1))[0]);
      const sum = prev.map((p,k) => reachable ? value+(i ? cells[p].sum[k] : 0) : null);
      cells.push({from,reachable,end,prev,sum});
      if (end && reachable) ends.push(i);
    });
    const paths = modes.map((_,k) => {
      let i = ends.slice().sort((a,b) => (cells[a].sum[k]-cells[b].sum[k])*(k ? 1 : -1))[0];
      const path = [];
      while (i !== undefined) { path.unshift(i); i = cells[i].prev[k]; }
      return path;
    });
    return {cells,ends,paths};
  }
  function parse(text) {
    const rows = text.trim().split(/\r?\n/), n = rows.length;
    if (n<2 || n>10) throw Error('Нужно от 2 до 10 строк.');
    return rows.flatMap((line,r) => {
      const parts = line.trim().split(/[;\t]/);
      if (parts.length !== n) throw Error('Строка '+(r+1)+'. Ожидаемое количество ячеек – '+n+'.');
      return parts.map((part,c) => {
        const match = part.trim().match(/^(\d{1,3})(?:,([01]),([01]))?$/);
        if (!match) throw Error('Проверьте '+name(r*n+c,n)+'. Пример записи – 7,1,0.');
        return match.slice(1).map(s => Number(s || 0));
      });
    });
  }
  const button = (action,label,primary=false) =>
    `<button data-act="${action}" class="${primary?'rb-primary':''}">${label}</button>`;
  function page() {
    return crumb([['ЕГЭ','#/ege'],['Задание № 18','#/ege/18'],['Тренажёр']])+
      `<section class="rb" data-lesson><h1>Робот и монеты</h1>
      <p>Старт в A1. Идите только вправо или вниз. Собирайте монеты во всех посещённых клетках, включая старт и финиш. Остановитесь, когда оба выхода закрыты.</p>
      <div class="rb-tools">${button('demo','Пример')}
      <select aria-label="Размер нового поля">${Array.from({length:9},(_,i)=>`<option value="${i+2}">${i+2} × ${i+2}</option>`).join('')}</select>
      ${button('random','Новое поле')}${button('edit','Изменить поле')}${button('import','Из Excel')}</div>
      <div class="rb-layout"><div><div class="rb-scroll"><div class="rb-grid"></div></div>
      <div class="rb-key"><span>┃ Стена</span><span>⚑ Финиш</span><span>Верхнее число – монеты</span></div></div>
      <div class="rb-side"></div></div></section>`;
  }
  function mount(main) {
    const root = main.querySelector('.rb'), get = s => root.querySelector(s);
    let field = demo(), n, cells, ends, paths, index, mode, k, draft, completed;
    const label = i => name(i,n);
    const side = get('.rb-side');
    const hub = window.sborkaStudy;
    const saved = hub?.active && JSON.parse(hub.storage.getItem('robot:board'));
    function start(next) {
      field = next;
      n = Math.sqrt(field.length);
      get('select').value = n;
      ({cells,ends,paths} = solve(field));
      index = 0;
      completed = false;
      mode = 'step';
      k = 0;
      render();
    }
    function grid() {
      const edit = mode==='edit', result = mode==='result';
      const board = get('.rb-grid');
      board.style.setProperty('--n',n);
      board.style.minWidth = (n*3.1+1.6)+'em';
      const axis = txt => '<b>'+txt+'</b>';
      let html = axis('')+Array.from({length:n},(_,i)=>axis(label(i)[0])).join('');
      (edit ? draft : field).forEach(([v,right,down],i) => {
        if (!(i%n)) html += axis(1+i/n);
        const c = cells[i], done = result || (mode==='final' && completed) || (mode==='step' && i<index);
        const path = result && paths[k].includes(i);
        const prior = mode==='step' && cells[index].from.includes(i);
        const active = mode==='step' && i===index;
        const wall = (dir,on,txt) => `<button class="rb-wall w${dir} ${on?'on':''}" data-wall="${i}-${dir}" aria-label="Стена ${txt} ${label(i)}" aria-pressed="${!!on}"></button>`;
        const next = path && paths[k][paths[k].indexOf(i)+1];
        html += `<div data-pos="${i}" class="rb-cell ${right && i%n<n-1?'right':''} ${down && i<field.length-n?'down':''} ${active?'active':''} ${prior?'prior':''} ${path?'path':''}">
          ${edit ? `<input aria-label="Монеты ${label(i)}" inputmode="numeric" maxlength="3" value="${v}">${i%n<n-1?wall(1,right,'справа от'):''}${i<field.length-n?wall(2,down,'снизу от'):''}` :
          `<b>${v}</b>${c.end?'<i>⚑</i>':''}<strong>${done ? (!c.reachable?'×':result?c.sum[k]:c.sum.join(' / ')):active?'?':''}</strong>${next?`<em>${next===i+1?'→':'↓'}</em>`:''}`}
        </div>`;
      });
      board.innerHTML = html;
      const target = board.querySelector('.active');
      if (target) {
        const scroll = board.parentElement;
        scroll.scrollLeft = target.offsetLeft - scroll.clientWidth/2 + target.offsetWidth/2;
      }
    }
    function lesson() {
      const c = cells[index], v = field[index][0];
      const sources = c.from.map(i => `<p><b>${label(i)}</b> ${i===index-1?'слева':'сверху'}　${cells[i].sum.join(' / ')}</p>`).join('');
      let text = 'На старте уже есть '+v+'. Путь пока один, поэтому обе суммы равны числу монет.';
      if (index && !c.reachable) text = 'Сюда нельзя попасть со старта. Отметим клетку знаком ×. Ноль означал бы, что путь есть, но монет нет.';
      else if (c.from.length===1) text = 'Вход один. К каждой сумме соседа прибавьте '+v+'. Проверьте границы, стены и доступность соседей.';
      else if (c.from.length===2) text = 'Из этой клетки продолжение пути не зависит от того, как мы сюда попали. Храним только две суммы. Это динамическое программирование. К большему максимуму и меньшему минимуму прибавьте '+v+'.';
      return `<h2>${label(index)}　${!index?'Старт':!c.reachable?'Нет входа':c.from.length===1?'Один вход':'Два входа'}</h2>
        <p>${text}</p>${sources}
        ${c.from.length===2 && index===n+1 ? `<p class="rb-hint">В Excel отведите отдельные листы для максимума и минимума. Если монеты на листе Поле, в B2 запишите соответственно</p>
        <code>=Поле!B2+МАКС(A2;B1)</code><br><code>=Поле!B2+МИН(A2;B1)</code>` : ''}
        ${index && c.reachable && c.from.length===1 && index%n && index>=n ? '<p class="rb-hint">В формуле оставьте только ссылку на '+label(c.from[0])+'. Закрытый вход нельзя заменять нулём – это может занизить минимум.</p>' : ''}
        ${c.end && c.reachable?'<p>⚑ Здесь маршрут заканчивается. Сохраним обе суммы для сравнения финишей.</p>':''}
        ${c.reachable ? form() : button('next','Отметить × и продолжить',true)}
        <p class="rb-hint">Внизу клетки – максимум / минимум. Бирюзовым выделены доступные входы.</p>
        <div class="rb-tools">${index ? button('prev','Назад'):''}${button('final','К итоговой задаче')}</div>`;
    }
    function form() {
      return `<form><div class="rb-pair">${modes.map((m,j)=>`<label>${m}<input name="s${j}" inputmode="numeric" autocomplete="off"></label>`).join('')}</div>
      <p role="status"></p><div class="rb-tools"><button class="rb-primary">Проверить</button>${mode==='step'?'<button type="button" data-act="hint">Разобрать</button>':''}</div></form>`;
    }
    function explanation() {
      const c = cells[index], v = field[index][0];
      return modes.map((m,j) => {
        const nums = c.from.map(i=>cells[i].sum[j]);
        const expr = nums.length===2 ? (j?'min':'max')+'('+nums.join(', ')+')' : nums[0];
        return m+' – '+(nums.length?expr+' + '+v+' = ':'')+c.sum[j];
      }).join('\n');
    }
    function render() {
      if (hub?.active && ['step','final','result'].includes(mode))
        hub.storage.setItem('robot:board',JSON.stringify({field,index,mode,completed}));
      grid();
      if (mode==='step') side.innerHTML = lesson();
      if (mode==='final') side.innerHTML = `<h2>Где остановится Робот?</h2>
        <p>Найдите все флажки, до которых можно дойти. Сравните максимумы этих клеток, затем их минимумы. Два ответа могут относиться к разным финишам.</p>
        <p>${completed?'Используйте накопленные суммы на поле.':'Вычислите суммы на бумаге или в таблице.'} Для каждой клетки берите только доступные входы слева и сверху.</p>${form()}
        <div class="rb-tools">${button('step','По клеткам')}${button('result','Показать решение')}</div>`;
      if (mode==='result') {
        const path = paths[k];
        side.innerHTML = `<h2>Сравните маршруты</h2>
        <div class="rb-tools">${modes.map((m,j)=>button('path'+j,m+' '+cells[paths[j].at(-1)].sum[j],j===k)).join('')}</div>
        <p>Стрелки показывают один из оптимальных путей. Внизу каждой клетки – накопленная сумма для выбранного режима.</p>
        <p class="rb-sum">${path.map(i=>field[i][0]).join(' + ')} = ${cells[path.at(-1)].sum[k]}</p>
        <h3>Доступные финиши</h3>
        <table><thead><tr><th>Клетка</th><th>Макс.</th><th>Мин.</th></tr></thead><tbody>${ends.map(i=>`<tr><th>${label(i)}</th><td>${cells[i].sum[0]}</td><td>${cells[i].sum[1]}</td></tr>`).join('')}</tbody></table>
        ${button('step','К разбору по клеткам')}`;
      }
      if (mode==='edit') side.innerHTML = `<h2>Своё поле</h2><p>Введите от 0 до 999 монет. Нажмите на границу между клетками, чтобы поставить или убрать стену. Внешние границы закрыты всегда.</p>
        <p role="status"></p>${button('apply','Применить',true)} ${button('cancel','Отмена')}`;
      if (mode==='import') side.innerHTML = `<h2>Вставьте таблицу</h2><p>Скопируйте квадрат от 2 × 2 до 10 × 10 из Excel. Обычные числа задают поле без стен. Границы Excel не копируются.</p>
        <p>Для CSV разделяйте клетки точкой с запятой. В записи 7,1,0 указаны монеты, стена справа и стена снизу. Единица ставит стену, ноль оставляет проход.</p>
        <textarea rows="4" aria-label="Таблица" placeholder="4;8;2&#10;1;5,1,0;7&#10;3;6;9"></textarea>
        <p role="status"></p>${button('load','Загрузить',true)} ${button('cancel','Отмена')}`;
    }
    const message = text => { get('[role=status]').textContent = text; };
    side.onsubmit = e => {
      e.preventDefault();
      const values = Array.from(side.querySelectorAll('input'),el=>el.value.trim());
      if (values.some(s=>!/^\d+$/.test(s))) return message('Введите два целых неотрицательных числа.');
      const expected = mode==='step'?cells[index].sum:paths.map((p,j)=>cells[p.at(-1)].sum[j]);
      const wrong = values.findIndex((s,j)=>Number(s)!==expected[j]);
      window.sborkaStudy?.record('robot',mode==='final'?'итог':'шаг '+(index+1),values.join(' '),wrong<0);
      if (wrong>=0) return message(modes[wrong]+' пока не совпадает. '+(mode==='final'?'Сравните все доступные финиши.':index?'Проверьте входы и прибавьте монеты текущей клетки.':'Учитывайте монеты в A1.'));
      if (mode==='final') {
        mode='result'; render();
        side.insertAdjacentHTML('afterbegin','<p role="status">Обе суммы верны!</p>');
      } else {
        message('Верно!\n'+explanation());
        get('form .rb-tools').innerHTML = '<button class="rb-primary" type="button" data-act="next">Далее →</button>';
        side.querySelectorAll('input').forEach(el=>el.disabled=true);
        get('[data-act=next]').focus();
      }
    };
    root.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.wall) {
        const [i,d] = b.dataset.wall.split('-').map(Number);
        draft[i][d] = 1-draft[i][d];
        b.setAttribute('aria-pressed',!!draft[i][d]);
        b.classList.toggle('on');
        b.parentElement.classList.toggle(d===1?'right':'down');
        return;
      }
      const action = b.dataset.act;
      if (!action) return;
      if (action==='demo') return start(demo());
      if (action==='random') {
        const size = Number(get('select').value);
        const next = Array.from({length:size*size},()=>[1+Math.floor(Math.random()*9),0,0]);
        for (let i=1;i<next.length;i++) {
          if (i%size && Math.random()<.14) next[i][1]=1;
          if (i>=size && Math.random()<.14) next[i][2]=1;
        }
        return start(next);
      }
      if (action==='hint') return message(explanation());
      if (action==='next') {
        if (index===field.length-1) { completed=true; mode='final'; }
        else index++;
      }
      if (action==='prev') index--;
      if (action==='edit') draft=field.map(row=>row.slice());
      if (['edit','import','final','result','step'].includes(action)) mode=action;
      if (action==='cancel') mode='step';
      if (action==='apply') {
        const values = Array.from(root.querySelectorAll('.rb-cell input'),el=>el.value.trim());
        if (values.some(v=>!/^\d{1,3}$/.test(v))) return message('Заполните все клетки целыми числами от 0 до 999.');
        values.forEach((v,i)=>draft[i][0]=Number(v));
        return start(draft);
      }
      if (action==='load') {
        try { start(parse(get('textarea').value)); } catch(error) { message(error.message); }
        return;
      }
      if (action.startsWith('path')) k=Number(action.at(-1));
      render();
    };
    if (saved && Array.isArray(saved.field) && Number.isInteger(Math.sqrt(saved.field.length)) &&
        saved.field.length>=4 && saved.field.length<=100 && saved.field.every(c=>Array.isArray(c) &&
        c.length===3 && c.every(Number.isInteger)) && ['step','final','result'].includes(saved.mode) &&
        Number.isInteger(saved.index) && saved.index>=0 && saved.index<saved.field.length) {
      start(saved.field);
      index=saved.index; mode=saved.mode; completed=!!saved.completed;
      render();
    } else start(demo());
  }
  return {page,mount};
})();
