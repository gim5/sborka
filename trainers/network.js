// Материал занятия по мотивам https://urokru.site/network-equipment.html
const networkLab = (() => {
  const title = 'Коммуникационное оборудование сетей',
    route = '/class/10/lessons/network';
  const art = (i) =>
    i === 9
      ? '<svg class="nw-art" viewBox="0 0 64 64" aria-hidden="true" fill="#203547" stroke="#90d5ff" stroke-width="3"><circle cx="32" cy="32" r="28"/><ellipse cx="32" cy="32" rx="13" ry="28"/><path d="M4 32h56M9 17h46M9 47h46"/></svg>'
      : `<span aria-hidden="true" class="nw-art" style="background-position:${50 * (i % 3)}% ${50 * Math.floor(i / 3)}%"></span>`;
  const topics = [
    [
      'Локальная сеть',
      6,
      'Как отправить документ на общий принтер?',
      'Локальная сеть объединяет устройства в пределах кабинета, здания или группы зданий. Компьютеры, серверы и принтеры – узлы сети. Коммуникационное оборудование – это устройства, обеспечивающие передачу данных между узлами компьютерной сети.',
      'Два компьютера можно соединить напрямую. Если у каждого один разъём, для третьего устройства понадобится дополнительное оборудование.',
      'Порт – разъём для подключения кабеля. Топология описывает, как соединены узлы сети.',
    ],
    [
      'Концентратор',
      0,
      'Кто получит сигнал?',
      'Концентратор (Hub) работает на физическом уровне. Он повторяет входной сигнал на всех остальных портах. Адрес получателя устройство не анализирует.',
      'ПК 1 отправляет данные ПК 2. Сигнал поступает также на ПК 3. Сетевая карта ПК 3 отбрасывает чужой одноадресный кадр. Сегодня концентраторы практически не используются.',
      'Концентратор повторяет сигнал на всех портах, кроме входного.',
    ],
    [
      'Коммутатор',
      1,
      'Как доставить кадр на нужный порт?',
      'Коммутатор (Switch) связывает узлы одной локальной сети. Кадр – единица передачи данных канального уровня. В нём указаны MAC-адреса сетевых интерфейсов отправителя и получателя.',
      'Коммутатор запоминает, с какого порта пришёл кадр с данным адресом отправителя. Так он строит таблицу MAC-адресов. Сравните два случая на схеме.',
      'Коммутатор пересылает кадры по MAC-адресам. В топологии «звезда» каждый узел соединён с центральным устройством отдельным кабелем.',
    ],
    [
      'Маршрутизатор',
      2,
      'Как выйти за пределы кабинета?',
      'Маршрутизатор (Router) соединяет разные сети. Он выбирает дальнейший путь пакета по IP-адресу назначения и таблице маршрутизации. Пакет сетевого уровня передаётся по локальной сети внутри кадра.',
      'На нашем роутере LAN ведёт к школьному коммутатору, WAN – к провайдеру. ПК использует роутер как основной шлюз для связи с другими сетями. Для печати в своей подсети шлюз не нужен.',
      'Внутри локальной сети коммутатор передаёт кадры. Между сетями маршрутизатор пересылает IP-пакеты.',
    ],
    [
      'Точка доступа',
      3,
      'Как подключить планшет к школьной сети?',
      'Точка доступа (Access Point, AP) обеспечивает беспроводное подключение клиентов по Wi-Fi к проводной сети. Обычно сама точка соединена с коммутатором кабелем.',
      'Планшет может печатать по Wi-Fi, даже если отключён кабель провайдера. Домашний роутер часто совмещает функции маршрутизатора, коммутатора и точки доступа.',
      'Точка доступа обеспечивает беспроводное подключение. Наличие Wi-Fi само по себе не означает доступ в Интернет.',
    ],
    [
      'Межсетевой экран',
      4,
      'Какие подключения разрешены?',
      'Межсетевой экран (Firewall) фильтрует трафик по заданным правилам. Учитываются, например, адреса, направление соединения, протокол и номер порта службы.',
      'В школе разрешено открывать сайты, но запрещены новые подключения из Интернета к школьному принтеру. Это правило может выполнять программа на маршрутизаторе.',
      'Межсетевой экран разрешает или блокирует сетевой трафик по правилам. Номер порта службы и физический разъём – разные понятия.',
    ],
    [
      'Модель OSI',
      5,
      'Где работают устройства?',
      'Модель OSI описывает сетевое взаимодействие на семи уровнях. Уровни нумеруют снизу вверх. В этой задаче особенно важны три нижних.',
      'При отправке документа приложение формирует данные. На сетевом уровне пакет получает IP-адрес назначения, на канальном формируется кадр, на физическом передаётся сигнал.',
      '1. Физический – сигнал, концентратор. 2. Канальный – кадр, обычный коммутатор. 3. Сетевой – пакет, маршрутизатор.',
    ],
    [
      'IP-адрес',
      7,
      'Почему принтер подключён, но недоступен?',
      'IPv4-адрес состоит из четырёх чисел от 0 до 255 – октетов. Префикс /24 означает, что первые 24 бита задают сеть. Маска такой подсети – 255.255.255.0.',
      'В сети 192.168.1.0/24 адрес 192.168.1.0 обозначает сеть, а 192.168.1.255 – широковещательный адрес. Если номера 10 и 11 заняты, можно взять 12. При другой маске границы могут измениться.',
      'В одной подсети /24 первые три октета совпадают. Последний октет адреса узла – от 1 до 254. У каждого узла свой адрес.',
    ],
  ];
  const quiz = [
    [
      'Что повторит сигнал на всех остальных портах без анализа кадра?',
      ['Коммутатор', 'Концентратор', 'Маршрутизатор'],
      1,
      'Концентратор работает с сигналами на физическом уровне.',
    ],
    [
      'Коммутатор знает порт получателя одноадресного кадра. Что он использует для выбора порта?',
      ['MAC-адрес назначения', 'Имя файла', 'Маску подсети'],
      0,
      'В таблице коммутатора MAC-адрес связан с портом.',
    ],
    [
      'Как связать две разные IP-сети?',
      ['Установить концентратор', 'Добавить обычный коммутатор', 'Установить маршрутизатор'],
      2,
      'Для передачи пакетов между сетями нужна маршрутизация.',
    ],
    [
      'В кабинете уже есть проводная сеть. Что добавит подключение по Wi-Fi?',
      ['Сетевой принтер', 'Точка доступа', 'Межсетевой экран'],
      1,
      'Точка доступа связывает беспроводных клиентов с сетью.',
    ],
    [
      'Как запретить внешние подключения к серверу по заданному правилу?',
      ['Настроить межсетевой экран', 'Сменить кабель', 'Подключить концентратор'],
      0,
      'Межсетевой экран применяет правила фильтрации.',
    ],
    [
      'На каком уровне OSI обычный коммутатор пересылает кадры?',
      ['Физическом', 'Сетевом', 'Канальном'],
      2,
      'Кадр и MAC-адрес относятся ко второму уровню.',
    ],
    [
      'Какая маска соответствует /24?',
      ['255.255.0.0', '255.255.255.0', '255.255.255.255'],
      1,
      'Три октета по восемь единичных битов дают 24.',
    ],
    [
      'В сети 10.1.4.0/24 занят только 10.1.4.1. Выберите адрес принтера.',
      ['10.1.4.255', '10.1.5.2', '10.1.4.2'],
      2,
      'Первые три октета должны совпадать, 255 здесь зарезервирован.',
    ],
    [
      'У звезды из четырёх ПК оборван кабель одного ПК. Сколько ПК остаются на связи между собой?',
      ['Три', 'Ни одного', 'Четыре'],
      0,
      'У остальных узлов независимые линии к исправному коммутатору.',
    ],
    [
      'Два пятипортовых коммутатора связаны одним кабелем. Сколько осталось свободных портов суммарно?',
      ['Девять', 'Восемь', 'Десять'],
      1,
      'На каждом коммутаторе межкабинетная линия занимает один порт.',
    ],
  ];
  const devices = [
    'Концентратор',
    'Коммутатор',
    'Роутер',
    'Точка доступа',
    'Экран',
    'OSI',
    'ПК',
    'Принтер',
    'Сервер',
    'Провайдер',
  ];
  const ports = [4, 5, 2, 1, 2, 0, 1, 1, 1, 1];
  const base = [6, 1, 7, 6, 2, 9, 6, 1, 8],
    room = [
      [0, 1],
      [1, 3],
      [1, 2],
    ],
    school = [...room, [1, 7], [6, 7], [7, 8]];
  const levels = [
    [
      'Прямое соединение',
      'Соедините два компьютера и отправьте пакет.',
      [0, 3],
      [],
      0,
      3,
      'Выберите ПК 1, затем ПК 2. Повторный выбор пары снимает кабель.',
    ],
    [
      'Кабинет',
      'Соберите звезду из двух ПК и коммутатора.',
      [0, 1, 3],
      [],
      0,
      3,
      'Для каждого ПК нужен отдельный кабель к центру звезды.',
    ],
    [
      'Печать',
      'Обеспечьте печать с обоих компьютеров.',
      [0, 1, 2, 3],
      room.slice(0, 2),
      3,
      2,
      'Найдите свободный порт на коммутаторе.',
    ],
    [
      'Два кабинета',
      'Обеспечьте доступ с ПК 1 к серверу. Сохраните все локальные подключения.',
      [0, 1, 2, 3, 6, 7, 8],
      school.filter(([a, b]) => a !== 1 || b !== 7),
      0,
      8,
      'Свяжите центры двух звёзд.',
    ],
    [
      'Выход в Интернет',
      'Линия провайдера входит в кабинет А. Подключите роутер к сети через А. Сохраните все подключения и проверьте путь от ПК 3 до провайдера.',
      base.map((_, i) => i),
      school,
      6,
      5,
      'LAN соедините с А, WAN – с провайдером.',
    ],
    [
      'Не работает печать',
      'ПК 1 не видит принтер и ПК 2. Проверьте сеть и восстановите печать с обоих ПК.',
      [0, 1, 2, 3],
      [
        [0, 1],
        [2, 3],
      ],
      0,
      2,
      'Выберите ПК 2 и изучите список соседей. Снимите лишний кабель.',
    ],
    [
      'Адрес принтера',
      'Сеть 192.168.1.0/24. Кабели исправны. Настройте принтер для обоих ПК.',
      [0, 1, 2, 3],
      room,
      3,
      2,
      'Сравните первые три октета с адресами ПК. Выберите свободный номер узла.',
    ],
    [
      'Своя сеть',
      'Выберите устройства, соедините их и проверьте любую пару. Здесь нет оценки.',
      base.map((_, i) => i),
      [],
      0,
      8,
      'Перетащите устройство или выберите его и свободное место. Нажмите на кабель, чтобы снять его.',
    ],
    [
      'Проект',
      'Два кабинета по три ПК. В А расположен принтер, в Б – сервер. Используйте один кабель между кабинетами. Все шесть ПК должны иметь доступ к обеим службам.',
      [0, 1, 2, 3, 6, 7, 8, 9, 10, 11],
      [],
      0,
      8,
      'Каждому кабинету нужна своя звезда. Проверьте, сколько портов останется для связи кабинетов.',
    ],
  ];
  const pair = (a, b) => (a < b ? [a, b] : [b, a]);
  const adjacent = (s, i) => s.edges.filter((e) => e.includes(i)).map(([a, b]) => (a === i ? b : a));
  const ids = (s) => Object.keys(s.nodes).map(Number);
  function path(s, a, b) {
    if (!s.nodes[a] || !s.nodes[b]) return [];
    const q = [[a]],
      seen = new Set([a]);
    for (const p of q) {
      const i = p.at(-1);
      if (i === b) return p;
      for (const n of adjacent(s, i))
        if (!seen.has(n)) {
          q.push([...p, n]);
          seen.add(n);
        }
    }
    return [];
  }
  function fresh(l) {
    const nodes = {},
      [, , list, edges, from, to] = levels[l];
    const slots =
      l === 0
        ? [0, 2]
        : l === 1
          ? [0, 1, 2]
          : list.length === 4
            ? [0, 4, 5, 6]
            : l === 8
              ? [0, 1, 2, 3, 6, 7, 8, 5, 9, 11]
              : list;
    list.forEach((i, k) => {
      const type = base[i] ?? 6;
      nodes[i] = {
        type,
        pos: slots[k],
        name:
          type === 6
            ? 'ПК ' + ((l === 8 ? [0, 3, 9, 6, 10, 11] : [0, 3, 6]).indexOf(i) + 1)
            : type === 1
              ? 'Коммутатор ' + (i === 1 ? 'А' : 'Б')
              : devices[type],
        ip: type === 7 ? '192.168.2.10' : '192.168.1.' + (10 + k),
      };
    });
    if (nodes[3]) nodes[3].ip = '192.168.1.11';
    if (nodes[2] && l !== 6) nodes[2].ip = '192.168.1.20';
    return { nodes, edges: structuredClone(edges), from, to, done: false, note: '' };
  }
  function issue(s, a, b) {
    const types = [s.nodes[a].type, s.nodes[b].type];
    if (types.includes(9) && !types.includes(2)) return 'Подключите провайдера к WAN маршрутизатора.';
    for (const i of [a, b]) {
      const t = s.nodes[i].type,
        near = adjacent(s, i);
      if (t === 2 && !types.includes(9) && near.some((j) => s.nodes[j].type !== 9))
        return 'LAN занят. Подключите узлы через коммутатор.';
      if (near.length >= ports[t]) return s.nodes[i].name + ' – нет свободных портов. Снимите лишний кабель.';
    }
    return path(s, a, b).length ? 'Узлы уже связаны. В этой модели петли запрещены.' : '';
  }
  const host = (t) => [6, 7, 8].includes(t);
  function ipError(s, i) {
    const ip = s.nodes[i].ip.trim(),
      parts = ip.split('.');
    if (!ip) return 'Введите IP-адрес.';
    if (parts.length !== 4 || parts.some((x) => !/^(0|[1-9]\d{0,2})$/.test(x) || +x > 255))
      return 'Нужны четыре числа от 0 до 255 без ведущих нулей.';
    if (!ip.startsWith('192.168.1.')) return 'Другая подсеть. Сравните первые три октета с 192.168.1.0/24.';
    if (parts[3] === '0') return 'Это адрес сети. Выберите номер узла от 1 до 254.';
    if (parts[3] === '255') return 'Это широковещательный адрес. Выберите номер узла от 1 до 254.';
    const clash = ids(s).find(
      (j) => j !== i && host(s.nodes[j].type) && path(s, i, j).length && s.nodes[j].ip.trim() === ip,
    );
    return clash === undefined ? '' : 'Этот адрес уже использует ' + s.nodes[clash].name + '.';
  }
  function assess(s, l) {
    const { from, to } = s,
      n = (i) => s.nodes[i].name,
      rows = [];
    const check = (name, ok) => rows.push({ name, ok: !!ok });
    if (!s.nodes[from] || !s.nodes[to] || from === to)
      return { ok: false, rows: [{ name: 'Выберите два разных конечных узла.', ok: false }], trace: [] };
    let trace = path(s, from, to);
    if (l === 7 || l === 6)
      for (const i of l === 6 ? [2] : [from, to].filter((i) => host(s.nodes[i].type))) {
        const err = ipError(s, i);
        if (err) {
          check(n(i) + ' – ' + err, false);
          trace = [];
        }
      }
    if ([2, 5, 6, 8].includes(l)) {
      for (const a of l === 8 ? [0, 3, 9, 6, 10, 11] : [0, 3])
        for (const b of l === 8 ? [2, 8] : [2])
          check(n(a) + ' → ' + n(b), path(s, a, b).length && (l !== 6 || !ipError(s, 2)));
    } else check(n(from) + ' → ' + n(to), trace.length);
    if (l !== 7) {
      const missing = ids(s).filter((i) => !path(s, from, i).length);
      if (missing.length) check('Вне сети ' + n(from) + ' – ' + missing.map(n).join(', '), false);
    }
    if (l === 4) check('Линия LAN через А', adjacent(s, 4).includes(1));
    if (l === 8) {
      const left = [0, 1, 2, 3, 9],
        local = { ...s, edges: s.edges.filter(([a, b]) => left.includes(a) === left.includes(b)) };
      check('Один кабель между кабинетами', s.edges.length - local.edges.length === 1);
      check(
        'При обрыве линии в А сохраняется печать',
        [0, 3, 9].every((i) => path(local, i, 2).length),
      );
      check(
        'В Б сохраняется доступ к серверу',
        [6, 10, 11].every((i) => path(local, i, 8).length),
      );
    }
    return { rows, trace, ok: rows.every((r) => r.ok) };
  }
  const esc = (x) =>
    String(x)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  const btn = (a, t, primary = false) =>
    `<button class="ui-button ${primary ? '' : 'secondary'}" data-act="${a}">${t}</button>`;
  const tabs = (prefix, labels, current) =>
    `<div class="ui-tabs">${labels.map((t, i) => `<button data-act="${prefix}${i}" aria-pressed="${current === i}">${t}</button>`).join('')}</div>`;
  const note = (t) => '<div class="nw-note"><strong>В тетрадь</strong><p>' + t + '</p></div>';
  const osi = [
    'Физический',
    'Канальный',
    'Сетевой',
    'Транспортный',
    'Сеансовый',
    'Представительный',
    'Прикладной',
  ];
  function theory(k, alt) {
    const [name, pic, q, text, example, rule] = topics[k];
    let demo = '';
    if (k === 1 || k === 2) {
      const both = k === 1 || alt;
      demo = `<div class="nw-flow">${art(6)}<b>ПК 1</b><span>→</span>${art(pic)}<span>→</span><div>ПК 2<br><span class="${both ? '' : 'nw-dim'}">${both ? '↳' : '×'} ПК 3</span></div></div>
 ${k === 2 ? tabs('alt', ['Адрес известен', 'Адрес неизвестен'], +alt) : ''}
 <p>${k === 1 ? 'ПК 2 и ПК 3 получают сигнал.' : alt ? 'Если в таблице нет получателя, кадр уходит на остальные порты этой локальной сети. Так же распространяется широковещательный кадр.' : 'В таблице есть порт ПК 2. Только туда и направлен кадр.'}</p>`;
    } else if (k === 6)
      demo =
        '<ol class="nw-osi">' +
        osi.map((x, i) => '<li value="' + (i + 1) + '">' + x + '</li>').join('') +
        '</ol>';
    else if (k === 7) demo = '<div class="nw-ip"><b>192.168.1.</b>12</div>Сеть и номер узла при маске /24';
    else if (k === 5)
      demo =
        tabs('alt', ['Открыть сайт', 'Вход к принтеру'], +alt) +
        '<p class="' +
        (alt ? 'ui-error' : 'ui-success') +
        '">' +
        (alt ? 'Запрещено – новое входящее соединение.' : 'Разрешено – исходящее соединение с сайтом.') +
        '</p>';
    else
      demo =
        '<div class="nw-flow">' +
        (k === 3
          ? 'Школа → LAN ' + art(2) + ' WAN → Провайдер'
          : k === 4
            ? 'Планшет ⇢ Wi-Fi ' + art(3) + ' → Кабель → ' + art(1)
            : art(6) + ' → ' + art(1) + ' → ' + art(7)) +
        '</div>';
    return `<div class="nw-theory"><div class="nw-list">${tabs(
      'topic',
      topics.map(([x, i]) => art(i) + x),
      k,
    )}</div>
 <article class="ui-card ui-stack"><div class="nw-hero"><div><h2>${name}</h2><h3>${q}</h3><p>${text}</p></div>${art(pic)}</div>
 <div class="nw-demo">${demo}</div><p>${example}</p>${note(rule)}
 <div class="ui-row">${k ? btn('topic' + (k - 1), 'Назад') : ''}${k === 7 ? btn('mode1', 'К практике →', true) : btn('topic' + (k + 1), topics[k + 1][0] + ' →', true)}</div></article></div>`;
  }
  const initial = () => ({
    labs: levels.map((_, i) => fresh(i)),
    mode: 0,
    k: 0,
    l: 0,
    q: 0,
    tests: quiz.map(() => ({ answer: null, tries: 0 })),
    saved: [],
    passed: {},
  });
  function load(raw) {
    const d = initial();
    if (!raw) return d;
    const v = JSON.parse(raw);
    for (const key of ['mode', 'k', 'l', 'q'])
      if (Number.isInteger(v[key]) && v[key] >= 0 && v[key] < { mode: 5, k: 8, l: 7, q: quiz.length }[key])
        d[key] = v[key];
    function read(s, l) {
      const t = fresh(l);
      if (!s || !Array.isArray(s.edges)) return t;
      if (l === 7) {
        const keys = ids(s);
        if (
          keys.length > 12 ||
          keys.some(
            (i) =>
              !Number.isSafeInteger(i) ||
              i < 0 ||
              ![0, 1, 2, 3, 4, 6, 7, 8, 9].includes(s.nodes[i].type) ||
              !Number.isInteger(s.nodes[i].pos) ||
              s.nodes[i].pos < 0 ||
              s.nodes[i].pos > 11 ||
              typeof s.nodes[i].name !== 'string' ||
              typeof s.nodes[i].ip !== 'string',
          ) ||
          new Set(keys.map((i) => s.nodes[i].pos)).size !== keys.length
        )
          return t;
        t.nodes = s.nodes;
        t.from = s.from;
        t.to = s.to;
      }
      if (l === 7) {
        const ends = ids(t).filter((i) => host(t.nodes[i].type) || t.nodes[i].type === 9);
        if (!ends.includes(t.from)) t.from = ends[0];
        if (!ends.includes(t.to)) t.to = ends.find((i) => i !== t.from);
      }
      if (l === 6 && typeof s.nodes?.[2]?.ip === 'string') t.nodes[2].ip = s.nodes[2].ip;
      t.edges = [];
      for (const [a, b] of s.edges) {
        if (!ids(t).includes(a) || !ids(t).includes(b) || a === b || issue(t, a, b)) return fresh(l);
        t.edges.push(pair(a, b));
      }
      t.note = String(s.note || '');
      t.done = l !== 7 && s.done && assess(t, l).ok;
      return t;
    }
    d.labs = d.labs.map((s, l) => read(v.labs?.[l], l));
    if (Array.isArray(v.saved)) d.saved = v.saved.slice(0, 6).map((s) => read(s, 7));
    if (v.passed && typeof v.passed === 'object') d.passed = v.passed;
    d.tests = d.tests.map((t, i) => ([0, 1, 2].includes(v.tests?.[i]?.answer) ? v.tests[i] : t));
    return d;
  }
  function mount(main) {
    const root = main.querySelector('.net-lab'),
      box = root.querySelector('.nw-content'),
      hub = window.sborkaStudy,
      active = !!hub?.active,
      key = 'draft:network:v2';
    let storage,
      warn = '',
      d = initial(),
      sel = null,
      alt = false,
      result = null,
      msg = '',
      undo = null,
      legacy = false,
      drag = null,
      ignore = false;
    try {
      storage = active ? hub.storage : sessionStorage;
      d = load(storage.getItem(key));
      legacy = !active && !!localStorage.getItem('sborka.network.v1');
    } catch {
      warn = 'Не удалось прочитать сохранение.';
    }
    const level = () => (d.mode === 2 ? 8 : d.mode === 3 ? 7 : d.l);
    const state = () => d.labs[level()];
    const name = (i) => esc(state().nodes[i].name);
    function save() {
      try {
        if (!!hub?.active !== active) throw Error();
        storage.setItem(key, JSON.stringify(d));
      } catch {
        warn = 'Не удалось сохранить работу. Не закрывайте вкладку.';
      }
      root.querySelector('.nw-warning').textContent = warn;
    }
    function record(id, answer, ok) {
      if (active && hub.active) hub.record('network', id, answer, ok);
    }
    function clear() {
      sel = null;
      msg = '';
      result = null;
      undo = null;
      alt = false;
    }
    function change() {
      undo = structuredClone(state());
      state().done = false;
      result = null;
      msg = '';
      sel = null;
    }
    function endpoints(s) {
      return ids(s).filter((i) => host(s.nodes[i].type) || s.nodes[i].type === 9);
    }
    function fix(s) {
      const list = endpoints(s);
      if (!list.includes(s.from)) s.from = list[0];
      if (!list.includes(s.to)) s.to = list.find((i) => i !== s.from);
    }
    function board(s, l) {
      const free = l === 7,
        rows = l <= 1 ? 1 : l === 8 || free ? 4 : 3;
      const point = (i) => {
        const p = s.nodes[i].pos;
        return [(100 * ((p % 3) + 0.5)) / 3, (100 * (Math.floor(p / 3) + 0.5)) / rows];
      };
      const trace = result?.trace || [];
      const lit = (a, b) => trace.some((n, k) => n === a && (trace[k - 1] === b || trace[k + 1] === b));
      // Отдельные дорожки в промежутках между рядами и колонками.
      function line(a, b) {
        const [x, y] = point(a),
          [u, v] = point(b),
          p = [[x, y]];
        if (Math.abs(x - u) > 40 || Math.abs(y - v) > 100 / rows + 1) {
          const rank = (i, j) => {
            const near = adjacent(s, i).sort((a, b) => a - b);
            return (near.indexOf(j) - (near.length - 1) / 2) * 1.6;
          };
          const lane = (x, y, j, target) => [
            x + (x > 60 || (x === 50 && target < 50) ? -1 : 1) * 16.67 + j,
            y + ((y > 50 ? -1 : 1) * 50) / rows + j,
          ];
          const [xx, yy] = lane(x, y, rank(a, b), u),
            [uu, vv] = lane(u, v, rank(b, a), x);
          p.push([xx, yy], [xx, vv]);
          if (Math.abs(xx - uu) > 4) p.push([uu, vv]);
        }
        p.push([u, v]);
        return 'M' + p.map((v) => v.join(' ')).join('L');
      }
      const wire = s.edges
        .map(
          ([a, b], k) =>
            `<g data-act="cut${k}" class="${lit(a, b) ? 'on' : sel !== null && [a, b].includes(sel) ? 'near' : ''}"><title>${name(a)} – ${name(b)}</title><path d="${line(a, b)}"/><path class="hit" d="${line(a, b)}"/></g>`,
        )
        .join('');
      const motion = trace
        .slice(1)
        .map((b, j) => {
          const a = trace[j],
            pts = line(...pair(a, b))
              .slice(1)
              .split('L');
          return (a > b ? pts.reverse() : pts).slice(j ? 1 : 0);
        })
        .flat();
      const packet =
        motion.length && !matchMedia('(prefers-reduced-motion: reduce)').matches
          ? `<circle r="1.5" fill="#ffb571" stroke="#151d2b" stroke-width=".4"><animateMotion fill="freeze" dur="${0.78 * (trace.length - 1)}s" path="M${motion.join('L')}"/></circle>`
          : '';
      const nodes = ids(s)
        .map((i) => {
          const [x, y] = point(i),
            n = s.nodes[i],
            near = adjacent(s, i),
            info = near.map(name).join(', ') || 'нет связей';
          return `<button class="nw-node ${trace.includes(i) ? 'lit' : ''}" style="left:${x}%;top:${y}%" data-act="node${i}" aria-pressed="${sel === i}" aria-label="${name(i)}, занято ${near.length} из ${ports[n.type]}, ${info}">${art(n.type)}<span>${name(i)}</span>${n.type === 1 || n.type === 0 ? '<small>' + near.length + ' из ' + ports[n.type] + '</small>' : n.type === 2 ? '<small>LAN ' + (near.some((j) => s.nodes[j].type !== 9) ? '✓' : '–') + ' WAN ' + (near.some((j) => s.nodes[j].type === 9) ? '✓' : '–') + '</small>' : l === 6 && n.type === 6 ? '<small>' + n.ip + '</small>' : ''}</button>`;
        })
        .join('');
      let spots = '';
      if (free && sel !== null)
        for (let i = 0; i < 12; i++)
          if (!ids(s).some((j) => s.nodes[j].pos === i))
            spots += `<button class="nw-spot" style="left:${(100 * ((i % 3) + 0.5)) / 3}%;top:${25 * (Math.floor(i / 3) + 0.5)}%" data-act="move${i}" aria-label="Переместить в ячейку ${i + 1}">+</button>`;
      return `<div class="nw-board ${free ? 'free' : ''}" style="--rows:${rows}">${l === 8 ? '<div class="nw-split">А<br>Б</div>' : ''}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${wire}${packet}</svg>${nodes}${spots}</div>`;
    }
    function lab() {
      const l = level(),
        s = state(),
        free = l === 7,
        [t, task, , , , , hint] = levels[l],
        n = s.nodes[sel],
        near = n ? adjacent(s, sel) : [];
      const ip = (i) =>
        `<label>IP-адрес · ${name(i)}<input class="ui-field" data-ip="${i}" spellcheck="false" maxlength="15" value="${esc(s.nodes[i].ip)}" aria-invalid="${!!result && !!ipError(s, i)}"></label>`;
      const select = (key, label) =>
        `<label>${label}<select class="ui-field" data-end="${key}">${endpoints(s)
          .map((i) => `<option value="${i}" ${s[key] === i ? 'selected' : ''}>${name(i)}</option>`)
          .join('')}</select></label>`;
      const pick = n
        ? `<div class="nw-note"><b>${name(sel)}</b> – занято портов ${near.length} из ${ports[n.type]}<p>${near.map(name).join(', ') || 'Нет подключений'}</p>${free && host(n.type) ? ip(sel) : ''}${free ? btn('remove', 'Убрать устройство') : ''}</div>`
        : '';
      const status = result
        ? `<strong class="${result.ok ? 'ui-success' : 'ui-warning'}">${result.ok ? (free ? 'Пакет доставлен' : l === 8 ? 'Все связи исправны' : 'Задание выполнено') : 'Проверьте схему'}</strong>
 ${result.trace.length ? '<p>Путь по кабелям<br>' + result.trace.map(name).join(' → ') + '</p>' : ''}
 ${result.rows
   .filter(
     (r) =>
       !r.ok ||
       !result.trace.length ||
       r.name !== s.nodes[s.from].name + ' → ' + s.nodes[s.to].name ||
       [2, 5, 6, 8].includes(l),
   )
   .map((r) => `<div class="${r.ok ? 'ui-success' : 'ui-error'}">${r.ok ? '✓' : '×'} ${esc(r.name)}</div>`)
   .join('')}`
        : '';
      return `${
        l < 7
          ? '<div class="nw-steps">' +
            tabs(
              'lab',
              levels.slice(0, 7).map((v, i) => (d.labs[i].done ? '✓ ' : '') + (i + 1)),
              l,
            ) +
            '<details class="lesson-notes"><summary>Весь конспект для тетради</summary>' +
            topics.map((a) => '<p><b>' + a[0] + '</b> – ' + a[5] + '</p>').join('') +
            '</details></div>'
          : ''
      }
 <div class="nw-layout"><div class="nw-goal"><h2>${t}</h2>${d.passed[l] && !s.done ? '<small class="ui-caption">Ранее выполнено. Текущая схема изменена.</small>' : ''}<p>${task}</p></div>
 ${board(s, l)}
 <div class="nw-side ui-stack">
 ${free ? `<div class="nw-pair">${select('from', 'Откуда')}${select('to', 'Куда')}</div><div class="ui-row"><select class="ui-field" aria-label="Оборудование" data-tool>${[6, 1, 7, 8, 2, 9, 0, 3, 4].map((i) => '<option value="' + i + '">' + devices[i] + '</option>').join('')}</select>${btn('add', 'Добавить')}</div>` : l === 6 ? ip(2) : ''}
 <div class="ui-row">${btn('send', l === 8 ? 'Проверить проект' : 'Отправить пакет', true)}${undo ? btn('undo', 'Отменить') : ''}</div>
 <div role="status" class="nw-status">${esc(msg)}${status}</div>
 ${pick}
 ${result?.ok && !free ? btn(l === 8 ? 'mode4' : l === 6 ? 'mode2' : 'lab' + (l + 1), l === 8 ? 'К проверке →' : l === 6 ? 'К проекту →' : 'Дальше →') : ''}
 ${l === 8 ? '<label>Обоснуйте выбор схемы. Сколько свободных портов осталось? Как добавить роутер?<textarea class="ui-field" maxlength="650" data-note>' + esc(s.note) + '</textarea></label>' + btn('submit', 'Сохранить обоснование') : ''}
 <p class="ui-caption">${l === 0 ? 'Адреса уже настроены. Проверяем путь по кабелям. ' : ''}${sel !== null ? 'Выберите второй узел для соединения или снятия кабеля.' : 'Выберите два устройства для соединения. Нажмите на кабель, чтобы снять его.'}</p>
 <details class="ui-hint"><summary>Подсказка</summary>${hint}</details>
 </div></div>
 <div class="nw-paper"><h3>Соединения</h3>${s.edges.map(([a, b]) => name(a) + ' – ' + name(b)).join('<br>')}<p>${esc(s.note)}</p></div>
 <div class="nw-footer ui-row">${btn('reset', 'Сбросить задание') + btn('print', 'Печать схемы')}${free ? btn('keep', 'Сохранить схему') + d.saved.map((_, i) => btn('open' + i, 'Схема ' + (i + 1)) + btn('delete' + i, 'Удалить № ' + (i + 1))).join('') : ''}
 <details><summary>Как работает модель</summary><p>Проверяем путь по кабелям. Адреса и маршруты уже настроены, кроме задания на адрес и редактируемых узлов конструктора. Здесь используется сеть 192.168.1.0/24. Кабели образуют дерево. Порты на рисунке ограничены выбранными моделями. В конструкторе точка доступа – проводной узел, экран пропускает трафик. Радиосвязь, фильтрация и работа внешних сайтов не моделируются.</p></details></div>`;
    }
    function test() {
      const [question, answers, , why] = quiz[d.q],
        t = d.tests[d.q],
        done = d.tests.every((t) => t.ok);
      return `<div class="ui-stack ui-copy">${tabs(
        'quiz',
        quiz.map((_, i) => (d.tests[i].ok ? '✓ ' : '') + (i + 1)),
        d.q,
      )}
 <article class="ui-card ui-stack"><h2>${question}</h2>${answers.map((a, i) => `<label class="ui-choice"><input type="radio" name="nw-choice" value="${i}" ${t.answer === i ? 'checked' : ''} ${t.ok ? 'disabled' : ''}>${a}</label>`).join('')}
 <div role="status" class="nw-status">${t.checked ? (t.ok ? 'Верно. ' : 'Проверьте ответ. ') + why : msg}</div>
 <div class="ui-row">${!t.ok ? btn('check', 'Проверить', true) : !done ? btn('next', 'Дальше →', true) : '<b>Решены все задания. С первой попытки – ' + d.tests.filter((t) => t.tries === 1).length + ' из ' + quiz.length + '</b>'}${btn('retry', 'Пройти ещё раз')}</div></article></div>`;
    }
    const modes = ['Оборудование', 'Практика', 'Проект', 'Конструктор', 'Проверка'];
    function draw(focus, write = true) {
      box.innerHTML =
        '<select class="ui-field nw-mobile" aria-label="Раздел занятия">' +
        modes
          .map(
            (m, i) => '<option value="' + i + '" ' + (i === d.mode ? 'selected' : '') + '>' + m + '</option>',
          )
          .join('') +
        '</select>' +
        tabs('mode', modes, d.mode) +
        (d.mode === 0 ? theory(d.k, alt) : d.mode === 4 ? test() : lab()) +
        '<div class="nw-footer ui-row">' +
        btn('all', 'Сбросить всё') +
        (legacy ? btn('legacy', 'Восстановить старую схему') : '') +
        '<span class="ui-caption">' +
        (active ? 'Личный кабинет' : 'Гостевая работа в этой вкладке') +
        '</span></div>';
      if (write) save();
      root.querySelector('.nw-warning').textContent = warn;
      if (focus) {
        const target = box.querySelector('[data-act="' + focus + '"]');
        if (target?.getClientRects().length) target.focus({ preventScroll: true });
        else if (focus.startsWith('mode')) box.querySelector('.nw-mobile').focus({ preventScroll: true });
      }
      if (msg || result || focus === 'check' || focus === 'next')
        requestAnimationFrame(() => {
          const el = box.querySelector('.nw-status');
          if (!el || !el.textContent) return;
          const r = el.getBoundingClientRect();
          if (r.top < 0 || r.bottom > innerHeight) el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        });
    }
    function confirm(text, apply) {
      confirmStudyChange(text, 'Подтвердить', () => {
        clear();
        apply();
        draw();
      });
    }
    box.onclick = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      if (ignore && b.matches('.nw-node')) {
        ignore = false;
        return;
      }
      const a = b.dataset.act,
        i = +a.replace(/^\D+/, '');
      const l = level(),
        s = state(),
        t = d.tests[d.q];
      let focus = a;
      if (a === 'print') {
        window.print();
        return;
      }
      if (a.startsWith('mode')) {
        clear();
        d.mode = i;
      } else if (a.startsWith('topic')) {
        clear();
        d.k = i;
      } else if (a.startsWith('alt')) alt = !!i;
      else if (a.startsWith('lab')) {
        clear();
        d.l = i;
      } else if (a.startsWith('quiz')) {
        clear();
        d.q = i;
      } else if (a === 'all')
        return confirm(
          'Сбросить все черновики, сохранённые схемы и ответы занятия? История в кабинете останется.',
          () => {
            d = initial();
            legacy = false;
          },
        );
      else if (a === 'legacy')
        return confirm(
          'Заменить текущую практику и конструктор старыми гостевыми схемами этого браузера?',
          () => {
            try {
              const old = JSON.parse(localStorage.getItem('sborka.network.v1'));
              const labs = d.labs.slice();
              old.states.slice(0, 8).forEach((v, j) => {
                const copy = fresh(j);
                copy.edges = v.edges;
                if (j === 6) copy.nodes[2].ip = v.ip;
                if (j === 7) {
                  copy.from = v.from;
                  copy.to = v.to;
                  fix(copy);
                }
                copy.done = v.done;
                labs[j] = copy;
              });
              d = load(JSON.stringify({ ...d, labs, mode: 1 }));
              legacy = false;
            } catch {
              warn = 'Старое сохранение не удалось прочитать.';
            }
          },
        );
      else if (a === 'reset')
        return confirm('Вернуть исходную схему этого задания?', () => (d.labs[l] = fresh(l)));
      else if (a === 'retry')
        return confirm('Начать проверку заново?', () => {
          d.q = 0;
          d.tests = initial().tests;
        });
      else if (a === 'undo' && undo) {
        d.labs[l] = undo;
        clear();
      } else if (a.startsWith('node')) {
        msg = '';
        result = null;
        if (sel === null || sel === i) sel = sel === i ? null : i;
        else {
          const [x, y] = pair(sel, i),
            index = s.edges.findIndex(([a, b]) => x === a && y === b);
          sel = null;
          if (index >= 0) {
            change();
            s.edges.splice(index, 1);
          } else if (!(msg = issue(s, x, y))) {
            change();
            s.edges.push([x, y]);
          }
        }
      } else if (a.startsWith('cut')) {
        change();
        s.edges.splice(i, 1);
        focus = 'send';
      } else if (a === 'send') {
        sel = null;
        msg = '';
        result = assess(s, l);
        if (l !== 7) {
          s.done = result.ok;
          if (s.done) d.passed[l] = true;
          record(
            levels[l][0],
            s.edges.map(([a, b]) => s.nodes[a].name + ' – ' + s.nodes[b].name).join(', ') +
              (l === 6 ? ' IP ' + s.nodes[2].ip : '') +
              (result.ok
                ? ''
                : ' / ' +
                  result.rows
                    .filter((r) => !r.ok)
                    .map((r) => r.name)
                    .join(', ')),
            s.done,
          );
        }
      } else if (a === 'submit') {
        result = assess(s, l);
        s.done = result.ok;
        if (s.done) d.passed[l] = true;
        if (!result.ok) msg = 'Сначала исправьте подключения. ';
        else if (!s.note.trim()) msg = 'Запишите обоснование. ';
        else {
          record('Обоснование проекта', s.note, null);
          msg = active
            ? 'Обоснование добавлено в историю ответов для ручной проверки. '
            : 'Обоснование сохранено в этой вкладке. Покажите его учителю. ';
        }
      } else if (a === 'add') {
        const type = +box.querySelector('[data-tool]').value;
        const pos = Array.from({ length: 12 }, (_, i) => i).find(
          (i) => !ids(s).some((j) => s.nodes[j].pos === i),
        );
        if (pos === undefined) msg = 'Все 12 мест заняты.';
        else {
          change();
          let num = 1,
            ip = 10;
          while (ids(s).some((i) => s.nodes[i].name === devices[type] + ' ' + num)) num++;
          while (ids(s).some((i) => s.nodes[i].ip === '192.168.1.' + ip)) ip++;
          const id = Math.max(-1, ...ids(s)) + 1;
          s.nodes[id] = { name: devices[type] + ' ' + num, ip: '192.168.1.' + ip, type, pos };
          fix(s);
          focus = 'node' + id;
        }
      } else if (a === 'remove' && sel !== null) {
        const x = sel;
        change();
        delete s.nodes[x];
        s.edges = s.edges.filter((e) => !e.includes(x));
        fix(s);
        focus = 'add';
      } else if (a.startsWith('move') && sel !== null) {
        const x = sel;
        change();
        s.nodes[x].pos = i;
        focus = 'node' + x;
      } else if (a === 'keep') {
        result = null;
        if (d.saved.length >= 6) msg = 'Сохранено шесть схем. Удалите ненужную.';
        else {
          d.saved.push(structuredClone(s));
          msg = 'Сохранена схема № ' + d.saved.length;
        }
      } else if (a.startsWith('open'))
        return confirm(
          'Открыть схему вместо текущего черновика?',
          () => (d.labs[7] = structuredClone(d.saved[i])),
        );
      else if (a.startsWith('delete'))
        return confirm('Удалить схему № ' + (i + 1) + '?', () => d.saved.splice(i, 1));
      else if (a === 'check') {
        if (t.answer === null) msg = 'Выберите один вариант.';
        else {
          t.tries++;
          t.checked = true;
          t.ok = t.answer === quiz[d.q][2];
          record(quiz[d.q][0], quiz[d.q][1][t.answer], t.ok);
          if (t.ok) focus = 'next';
        }
      } else if (a === 'next') {
        clear();
        do {
          d.q = (d.q + 1) % quiz.length;
        } while (d.tests[d.q].ok);
        focus = 'quiz' + d.q;
      }
      draw(focus);
      if (a.startsWith('topic') && innerWidth <= 900)
        box.querySelector('article').scrollIntoView({ block: 'start' });
      else if (/^(topic|mode|lab|quiz|next)/.test(a) && box.getBoundingClientRect().top < 0)
        box.scrollIntoView({ block: 'start' });
    };
    box.oninput = (e) => {
      const el = e.target,
        s = state();
      if (el.matches('[data-ip]')) {
        undo = null;
        box.querySelector('[data-act=undo]')?.remove();
        s.nodes[+el.dataset.ip].ip = el.value;
        s.done = false;
        result = null;
        msg = '';
        el.removeAttribute('aria-invalid');
        box.querySelector('.nw-status').replaceChildren();
        box.querySelector('.nw-board').outerHTML = board(s, level());
        box.querySelector('[data-act="lab6"]')?.replaceChildren('7');
        box.querySelector('.nw-side [data-act="mode2"]')?.remove();
      } else if (el.matches('[data-note]')) {
        s.note = el.value;
        if (undo) undo.note = s.note;
        box.querySelector('.nw-status').replaceChildren();
      } else if (el.matches('[name=nw-choice]')) {
        const t = d.tests[d.q];
        t.answer = +el.value;
        t.checked = false;
        msg = '';
        box.querySelector('.nw-status').replaceChildren();
      } else return;
      save();
    };
    box.onchange = (e) => {
      const el = e.target;
      if (el.matches('.nw-mobile')) {
        clear();
        d.mode = +el.value;
        draw();
        box.querySelector('.nw-mobile').focus();
        return;
      }
      if (el.matches('[data-end]')) {
        state()[el.dataset.end] = +el.value;
        result = null;
        msg = '';
        draw();
        box.querySelector('[data-end="' + el.dataset.end + '"]').focus();
      }
    };
    box.onpointerdown = (e) => {
      const node = e.target.closest('.nw-node');
      if (!node || d.mode !== 3 || e.button !== 0) return;
      ignore = false;
      node.setPointerCapture(e.pointerId);
      drag = { node, x: e.clientX, y: e.clientY, id: +node.dataset.act.slice(4) };
    };
    box.onpointermove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 6) {
        drag.moved = true;
        drag.node.style.translate = dx + 'px ' + dy + 'px';
      }
    };
    box.onpointercancel = () => {
      if (drag) drag.node.style.translate = '';
      drag = null;
    };
    box.onpointerup = (e) => {
      if (!drag) return;
      const { node, moved, id } = drag;
      drag = null;
      if (!moved) return;
      ignore = true;
      setTimeout(() => (ignore = false), 100);
      node.style.translate = '';
      const r = node.parentElement.getBoundingClientRect(),
        x = Math.floor((3 * (e.clientX - r.left)) / r.width),
        y = Math.floor((4 * (e.clientY - r.top)) / r.height);
      if (x < 0 || x > 2 || y < 0 || y > 3) return;
      const s = state(),
        pos = 3 * y + x,
        j = ids(s).find((i) => s.nodes[i].pos === pos);
      change();
      if (j !== undefined) s.nodes[j].pos = s.nodes[id].pos;
      s.nodes[id].pos = pos;
      draw('node' + id);
    };
    draw(null, false);
  }
  function page(train = false) {
    return (
      crumb(
        train
          ? [['Тренажёры', '#/train'], ['Конструктор сетей']]
          : [
              ['10 класс', '#/class/10'],
              ['Компьютерные сети', '#/class/10/lessons/computer-networks'],
              [title],
            ],
      ) +
      `<section class="net-lab grade-10" data-lesson><h1>${title}</h1><div class="nw-warning ui-warning" role="status"></div><div class="nw-content"></div></section>`
    );
  }
  function card() {
    return `<a class="sl-card" href="#${route}"><strong>${title}</strong>${icon('arrow')}</a>`;
  }
  return { title, route, page, card, mount, fresh, issue, path, assess, load };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = networkLab;
