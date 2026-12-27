// Адаптация редактора EasyOGE для задания 9
const graphPaths = {
  page: () => `<h1>Пути в графе</h1>
    <div class="gp">
      <section>
        <div class="toolbar">
          <button id="btnNode" data-mode="node">Точка</button>
          <button id="btnEdge" data-mode="edge">Стрелка</button>
          <button id="btnMove" data-mode="move">Двигать</button>
          <button id="btnDelete" data-mode="delete">Удалить</button>
        </div>
        <p id="gpHint" aria-live="polite"></p>
        <canvas id="graphCanvas" width="700" height="440" aria-label="Редактор графа"></canvas>
        <footer><button id="gpDemo">Вернуть пример</button><button id="gpClear">Очистить всё</button></footer>
      </section>
      <section>
        <h2>ОГЭ № 9</h2>
        <p>Сколько путей ведёт из начальной вершины в конечную? Каждую вершину можно посетить только один раз.</p>
        <div class="gpFields">
          <label>Откуда<select id="startNode"></select></label>
          <label>Куда<select id="endNode"></select></label>
          <label>Пройти через<select id="mustPassNode"></select></label>
          <label>Исключить<select id="avoidNode"></select></label>
        </div>
        <div class="gpTotal">Число путей <strong id="pathCount" aria-live="polite"></strong></div>
        <details open><summary>Маршруты</summary><div id="pathsList"></div></details>
        <small>По материалам EasyOGE</small>
      </section>
    </div>`,
  mount(root) {
  const box = root.querySelector('.gp');
  box.querySelectorAll('select').forEach(el => el.onchange = calculatePaths);
  box.querySelectorAll('[data-mode]').forEach(el => el.onclick = () => setMode(el.dataset.mode));
  box.querySelector('#gpClear').onclick = () => {
    if (nodes.length) confirmStudyChange('Удалить все вершины и стрелки?', 'Очистить', () => {
      clearAll();
      setMode('node');
    });
  };
  box.querySelector('#gpDemo').onclick = () => {
    const restore = () => { clearAll(); initDemo(); setMode('node'); };
    if (nodes.length) confirmStudyChange('Заменить текущий граф примером?', 'Заменить', restore);
    else restore();
  };

  const canvas = document.getElementById('graphCanvas');
  const ctx = canvas.getContext('2d');

  // Русский алфавит для названий вершин как в ОГЭ
  const ALPHABET = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ';
  const NODE_RADIUS = 24;

  let nodes = []; // { id, label, x, y }
  let edges = []; // { from, to }

  let mode = 'node'; // 'node', 'edge', 'move', 'delete'
  let selectedNodeForEdge = null;
  let draggingNode = null;
  let mousePos = { x: 0, y: 0 };

  function setMode(newMode) {
    mode = newMode;
    selectedNodeForEdge = null;
    box.querySelectorAll('[data-mode]').forEach(el => {
      el.classList.toggle('active', el.dataset.mode === mode);
      el.setAttribute('aria-pressed', el.dataset.mode === mode);
    });
    box.querySelector('#gpHint').textContent = {
      node: 'Нажмите на свободное место, чтобы добавить вершину.',
      edge: 'Выберите начало стрелки, затем её конец.',
      move: 'Перетащите вершину на новое место.',
      delete: 'Нажмите на вершину или стрелку, чтобы удалить её.'
    }[mode];
    draw();
  }

  function getNextLabel() {
    const used = new Set(nodes.map(n => n.label));
    for (let char of ALPHABET) {
      if (!used.has(char)) return char;
    }
    return 'П' + (nodes.length + 1);
  }

  function getNodeAt(x, y) {
    return nodes.find(n => Math.hypot(n.x - x, n.y - y) <= NODE_RADIUS + 4);
  }

  function getMouseCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: Math.max(26, Math.min(canvas.width - 26, (e.clientX - rect.left) * scaleX)),
      y: Math.max(26, Math.min(canvas.height - 26, (e.clientY - rect.top) * scaleY))
    };
  }

  function updateSelects() {
    const startSel = document.getElementById('startNode');
    const endSel = document.getElementById('endNode');
    const mustSel = document.getElementById('mustPassNode');
    const avoidSel = document.getElementById('avoidNode');

    const prevStart = startSel.value;
    const prevEnd = endSel.value;
    const prevMust = mustSel.value;
    const prevAvoid = avoidSel.value;

    startSel.innerHTML = '';
    endSel.innerHTML = '';
    mustSel.innerHTML = '<option value="">— Не выбрано —</option>';
    avoidSel.innerHTML = '<option value="">— Не выбрано —</option>';

    nodes.forEach(n => {
      startSel.add(new Option(n.label, n.id));
      endSel.add(new Option(n.label, n.id));
      mustSel.add(new Option(n.label, n.id));
      avoidSel.add(new Option(n.label, n.id));
    });

    if (nodes.some(n => n.id == prevStart)) startSel.value = prevStart;
    if (nodes.length !== 2 && nodes.some(n => n.id == prevEnd)) {
      endSel.value = prevEnd;
    } else if (nodes.length > 1) {
      endSel.value = nodes[nodes.length - 1].id;
    }
    if (nodes.some(n => n.id == prevMust)) mustSel.value = prevMust;
    if (nodes.some(n => n.id == prevAvoid)) avoidSel.value = prevAvoid;
  }

  function clearAll() {
    nodes = [];
    edges = [];
    selectedNodeForEdge = null;
    updateSelects();
    calculatePaths();
    draw();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) return;
    canvas.setPointerCapture(e.pointerId);
    const pos = mousePos = getMouseCoords(e);
    const clickedNode = getNodeAt(pos.x, pos.y);

    if (mode === 'node') {
      if (!clickedNode) {
        nodes.push({
          id: Date.now() + Math.random(),
          label: getNextLabel(),
          x: pos.x,
          y: pos.y
        });
        updateSelects();
        calculatePaths();
        draw();
      }
    } else if (mode === 'edge') {
      if (clickedNode) {
        if (!selectedNodeForEdge) {
          selectedNodeForEdge = clickedNode;
        } else if (selectedNodeForEdge.id !== clickedNode.id) {
          const exists = edges.some(ed => ed.from === selectedNodeForEdge.id && ed.to === clickedNode.id);
          if (!exists) {
            edges.push({ from: selectedNodeForEdge.id, to: clickedNode.id });
            calculatePaths();
          }
          selectedNodeForEdge = null;
        } else {
          selectedNodeForEdge = null;
        }
        draw();
      }
    } else if (mode === 'move') {
      if (clickedNode) draggingNode = clickedNode;
    } else if (mode === 'delete') {
      if (clickedNode) {
        nodes = nodes.filter(n => n.id !== clickedNode.id);
        edges = edges.filter(ed => ed.from !== clickedNode.id && ed.to !== clickedNode.id);
        updateSelects();
        calculatePaths();
        draw();
      } else {
        deleteEdgeNear(pos.x, pos.y);
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    mousePos = getMouseCoords(e);
    if (mode === 'move' && draggingNode) {
      draggingNode.x = mousePos.x;
      draggingNode.y = mousePos.y;
      draw();
    } else if (mode === 'edge' && selectedNodeForEdge) {
      draw();
    }
  });

  canvas.addEventListener('lostpointercapture', () => {
    draggingNode = null;
  });

  function deleteEdgeNear(x, y) {
    const initialLen = edges.length;
    edges = edges.filter(ed => {
      const n1 = nodes.find(n => n.id === ed.from);
      const n2 = nodes.find(n => n.id === ed.to);
      if (!n1 || !n2) return false;
      const dist = pointToSegmentDistance(x, y, n1.x, n1.y, n2.x, n2.y);
      return dist > 8;
    });
    if (edges.length !== initialLen) {
      calculatePaths();
      draw();
    }
  }

  function pointToSegmentDistance(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
  }

  // Поиск всех простых путей в глубину (через каждую вершину <= 1 раза)
  function calculatePaths() {
    const startId = parseFloat(document.getElementById('startNode').value);
    const endId = parseFloat(document.getElementById('endNode').value);
    const mustId = parseFloat(document.getElementById('mustPassNode').value);
    const avoidId = parseFloat(document.getElementById('avoidNode').value);

    const countEl = document.getElementById('pathCount');
    const listEl = document.getElementById('pathsList');

    if (!startId || !endId || nodes.length === 0) {
      countEl.textContent = '0';
      listEl.textContent = 'Выберите начальный и конечный пункты';
      return;
    }

    if (startId === avoidId || endId === avoidId) {
      countEl.textContent = '0';
      listEl.textContent = 'Начало или конец совпадает с исключённым пунктом';
      return;
    }

    const foundPaths = [];
    const nodeMap = new Map(nodes.map(n => [n.id, n.label]));

    let budget = 100000;
    function dfs(currentId, visited, path) {
      if (--budget < 0) return;
      if (currentId === endId) {
        if (!mustId || visited.has(mustId)) {
          foundPaths.push([...path]);
        }
        return;
      }

      const outgoing = edges.filter(e => e.from === currentId);
      for (let edge of outgoing) {
        if (!visited.has(edge.to) && edge.to !== avoidId) {
          visited.add(edge.to);
          path.push(nodeMap.get(edge.to));
          dfs(edge.to, visited, path);
          path.pop();
          visited.delete(edge.to);
        }
      }
    }

    const initialVisited = new Set([startId]);
    dfs(startId, initialVisited, [nodeMap.get(startId)]);

    if (budget < 0) {
      countEl.textContent = '—';
      listEl.textContent = 'Слишком много вариантов. Удалите часть стрелок.';
      return;
    }
    countEl.textContent = foundPaths.length;
    if (foundPaths.length === 0) {
      listEl.textContent = 'Путей не найдено';
    } else {
      listEl.innerHTML = foundPaths
        .slice(0, 100)
        .map((p, idx) => `${idx + 1}. ${p.join(' → ')}`)
        .join('<br>') + (foundPaths.length > 100 ? '<br>...и ещё ' + (foundPaths.length - 100) : '');
    }
  }
  function drawArrow(fromX, fromY, toX, toY, isBidirectional) {
    const angle = Math.atan2(toY - fromY, toX - fromX);

    // Если есть встречная стрелка, немного смещаем линию вбок, чтобы они не сливались
    const offset = isBidirectional ? 6 : 0;
    const perpAngle = angle + Math.PI / 2;
    const ox = Math.cos(perpAngle) * offset;
    const oy = Math.sin(perpAngle) * offset;

    const startX = fromX + ox + Math.cos(angle) * NODE_RADIUS;
    const startY = fromY + oy + Math.sin(angle) * NODE_RADIUS;
    const endX = toX + ox - Math.cos(angle) * (NODE_RADIUS + 3);
    const endY = toY + oy - Math.sin(angle) * (NODE_RADIUS + 3);

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = '#a5bedd';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Наконечник стрелки
    const headLen = 11;
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - headLen * Math.cos(angle - Math.PI / 6), endY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(endX - headLen * Math.cos(angle + Math.PI / 6), endY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fillStyle = '#a5bedd';
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Линия предпросмотра при создании стрелки
    if (mode === 'edge' && selectedNodeForEdge) {
      ctx.beginPath();
      ctx.moveTo(selectedNodeForEdge.x, selectedNodeForEdge.y);
      ctx.lineTo(mousePos.x, mousePos.y);
      ctx.strokeStyle = '#93c5fd';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Отрисовка всех рёбер
    edges.forEach(ed => {
      const n1 = nodes.find(n => n.id === ed.from);
      const n2 = nodes.find(n => n.id === ed.to);
      if (n1 && n2) {
        const hasReverse = edges.some(rev => rev.from === ed.to && rev.to === ed.from);
        drawArrow(n1.x, n1.y, n2.x, n2.y, hasReverse);
      }
    });

    // Отрисовка вершин
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, NODE_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = (selectedNodeForEdge && selectedNodeForEdge.id === n.id) ? '#ffc09c' : '#bfddff';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = (selectedNodeForEdge && selectedNodeForEdge.id === n.id) ? '#ff995e' : '#74baff';
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 20px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(n.label, n.x, n.y);
    });
  }

  // Стартовый пример графа для наглядности (А -> Б, В -> Г)
  function initDemo() {
    nodes = [
      { id: 1, label: 'А', x: 120, y: 220 },
      { id: 2, label: 'Б', x: 350, y: 90 },
      { id: 3, label: 'В', x: 350, y: 350 },
      { id: 4, label: 'Г', x: 580, y: 220 }
    ];
    edges = [
      { from: 1, to: 2 },
      { from: 1, to: 3 },
      { from: 2, to: 3 },
      { from: 2, to: 4 },
      { from: 3, to: 4 }
    ];
    updateSelects();
    document.getElementById('startNode').value = 1;
    document.getElementById('endNode').value = 4;
    calculatePaths();
    draw();
  }

  initDemo();
  setMode('node');
  }
};
