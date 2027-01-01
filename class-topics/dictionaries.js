const dictionaryLesson = (() => {
  const title = 'Словари';
  const route = '/class/11/lessons/dictionaries';
  const back = '#/class/11/lessons/python';
  const tabs = ['Знакомство', 'Операции', 'Поиск', 'Частоты', 'Практика', 'Проверка'];
  const storageKey = 'sborka.dictionaries.v2';
  const notes = [
    `<b>Словарь</b> (<code>dict</code>) хранит пары «ключ – значение». Ключи уникальны, значения могут повторяться.
    <pre>d = {"имя": "Мира", "возраст": 17}
print(d["имя"])  # Мира</pre>Слева от двоеточия стоит ключ, справа – значение. Пары разделяют запятыми.`,
    `<b>Операции</b><pre>d = {}                # создать
d["имя"] = "Мира"     # добавить
d["имя"] = "Оля"      # заменить
print(len(d))         # 1 пара
del d["имя"]          # удалить</pre>Повторная запись по тому же ключу меняет значение. Число пар остаётся прежним.`,
    `<b>Поиск</b><pre>d = {"возраст": 17}
print("имя" in d)       # False
print(d.get("имя", "–"))  # –
print(d.get("возраст", 0))  # 17</pre>Оператор <code>in</code> проверяет ключи. Пусть <code>k</code> – ключ. Если его нет, <code>d[k]</code> вызовет <code>KeyError</code>. Метод <code>get</code> вернёт запасное значение. Словарь останется прежним.`,
    `<b>Подсчёт частот</b><pre>d = {}
for c in input():
    d[c] = d.get(c, 0) + 1
print(d)</pre>Ввод <code>БАНАН</code> даёт <code>{"Б": 1, "А": 2, "Н": 2}</code>.
    <p><code>c</code> – текущий символ, <code>d[c]</code> – его счётчик. Для нового символа начинаем с нуля.</p>`,
    `<b>Ключи и значения</b><pre>d = {"A": 4, "B": 2, "C": 1}
len(d)           # 3 ключа
max(d)           # "C"
max(d.values())  # 4 голоса
sum(d.values())  # 7 голосов</pre>Метод <code>values()</code> даёт значения. Для поиска максимума словарь должен быть непустым.`
  ];
  const note = i => `<aside><strong>В тетрадь</strong>${notes[i]}</aside>`;
  const fold = (label,html) => `<details><summary>${label}</summary>${html}</details>`;
  function card() {
    return `<a class="sl-card" href="#${route}">
      <svg class="sl-logo" viewBox="0 0 80 80" fill="none" stroke="#d3bfff" stroke-width="4" aria-hidden="true">
      <path d="M22 10H12v22l-6 8 6 8v22h10M58 10h10v22l6 8-6 8v22H58"/>
      <path stroke="#97e3ce" stroke-linecap="round" d="M24 28h8m16 0h8M24 52h8m16 0h8M40 25v1m0 5v1m0 17v1m0 5v1"/>
      </svg><strong>${title}</strong>${icon('arrow')}</a>`;
  }

  function frequencies(word) {
    const d = {};
    for (const c of word) d[c] = (d[c] ?? 0) + 1;
    return d;
  }

  const exercises = {
    read: {
      title:'Получи значение', task:'Допиши команду. Выведи возраст из словаря с помощью print.',
      starter:'d = {"имя": "Мира", "возраст": 17}\n', rows:3,
      tests:[''], expected:() => [{имя:'Мира',возраст:17}, '17'],
      hint:'В квадратных скобках укажи ключ в кавычках. Передай полученное значение в print.'
    },
    edit: {
      title:'Измени контакт', task:'Создай пустой словарь d. Добавь ключ «имя» со значением «Мира» и ключ «возраст» со значением 16. Исправь возраст на 17. Выведи число пар.',
      rows:6, tests:[''], expected:() => [{имя:'Мира',возраст:17}, '2'],
      hint:'Запиши новое число по тому же ключу. Для подсчёта пар используй len.'
    },
    find: {
      title:'Исправь ошибку', task:'Вводится название поля. Выведи его значение. Если поля нет, выведи 0. Сохрани обе пары.',
      starter:'d = {"возраст": 17, "класс": 11}\nk = input()\nprint(d[k])', rows:4,
      tests:['рост','возраст','класс','имя'], expected:k => [{возраст:17,класс:11},String(({возраст:17,класс:11})[k] ?? 0)],
      hint:'Переменная k уже содержит название поля. Передай её в get без кавычек.'
    },
    count: {
      title:'Почини счётчик', task:'Исправь программу. Собери в d частоты всех символов строки и выведи число разных символов. Учитывай пробелы и регистр.',
      starter:'d = {}\nfor c in input():\n    d[c] += 1\nprint(len(d))', rows:5,
      tests:['БАНАН','Ш','А А','мама','РрР','ТОПОТ'], expected:s => [frequencies(s),String(new Set(s).size)],
      hint:'Что лежит в d перед первой буквой? Сначала задай начальное значение для нового ключа.'
    },
    vote: {
      title:'Голосование', task:'Каждый голос – заглавная латинская буква. Вводится строка от 1 до 1000 букв. Составь словарь частот d. Выведи число голосов лидера. При ничьей выведи максимум один раз.',
      example:'AAAABBC → 4', paper:'В тетради составь таблицу для AAAABBBBC. Сколько кандидатов разделили первое место? Сколько голосов получил каждый?',
      tests:['AAAABBC','AAAABBBBC','ABCD','Z','ZZZZZ','BCBCBCC','A'.repeat(999)+'B'],
      expected:s => { const d = frequencies(s); return [d,String(Math.max(...Object.values(d)))]; },
      hint:'Ключи обозначают кандидатов. Их голоса хранятся в значениях. Среди каких чисел нужно искать максимум?'
    },
    final: {
      title:'Частота первой буквы', task:'Вводится строка длиной от 1 до 1000 заглавных латинских букв. Собери в d частоты всех букв. Выведи, сколько раз встретилась первая буква строки.',
      example:'ABBBCAD → 2', paper:'В тетради запиши первую букву и её частоту для BAAABC. Программу напиши самостоятельно.',
      tests:['ABBBCAD','BAAABC','Q','PPPPP','DFGH','ZZXZZX','A'+'B'.repeat(999)],
      expected:s => [frequencies(s),String(frequencies(s)[s[0]])],
      hint:'Сохрани строку до цикла. Её первый символ станет ключом при чтении готового словаря.'
    }
  };

  function editor(id) {
    const job = exercises[id];
    return `<div class="dict-editor sl-lab" data-job="${id}">
      <div>${id==='vote'||id==='count'?'':`<h3>${job.title}</h3>`}<p>${job.task}</p>
        ${job.example ? `<pre>${job.example}</pre><p class="sl-paper">${job.paper}</p>` : ''}
        ${id==='final'?'':fold('Подсказка',job.hint)}
        <small>Проверяются словарь <code>d</code> и вывод программы.</small>
      </div>
      <div><textarea rows="${job.rows||7}" aria-label="Python – ${job.title}" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>
        <div class="sl-row">${job.tests[0] ? '<label>Ввод <input type="text" autocomplete="off"></label>' : ''}
        <button data-run>Запустить</button><button data-test>Проверить</button><button data-stop hidden>Остановить</button></div>
        <p role="status"></p></div></div>`;
  }

  const steps = [
    ['d = {}', 'Сколько пар в пустом словаре?', ['0','1'], 0, {}, 'Фигурные скобки без пар создают пустой словарь.'],
    ['d["имя"] = "Мира"', 'Что сделает команда?', ['Добавит пару','Вызовет ошибку'], 0, {имя:'Мира'}, 'Для нового ключа присваивание создаёт пару.'],
    ['print(d["имя"])', 'Что появится на экране?', ['имя','Мира'], 1, {имя:'Мира'}, 'По ключу «имя» получаем значение «Мира».'],
    ['d["возраст"] = 16', 'Сколько пар станет в словаре?', ['1','2'], 1, {имя:'Мира',возраст:16}, 'Появится второй ключ «возраст».'],
    ['d["возраст"] = 17', 'Что произойдёт с числом 16?', ['Заменится на 17','Останется в новой паре'], 0, {имя:'Мира',возраст:17}, 'Один ключ хранит одно текущее значение.'],
    ['print(len(d))', 'Что выведет программа?', ['3','2'], 1, {имя:'Мира',возраст:17}, 'Было три присваивания элементам, но только два разных ключа.'],
    ['del d["возраст"]', 'Какой ключ останется?', ['имя','возраст'], 0, {имя:'Мира'}, 'del удаляет пару целиком.']
  ];

  const questions = [
    ['Что выведет программа?', 'd = {"имя": "Мира"}\nprint("Мира" in d)', ['True','False'], 1,
      'С какой стороны двоеточия находится «Мира»?', 'Оператор in проверяет ключи. Здесь единственный ключ – «имя».'],
    ['Какая команда изменит оценку Оли?', 'd = {"Оля": 3}\nk = "Оля"', ['d[k] = 5','d["k"] = 5','d[3] = 5'], 0,
      'Сравни имя переменной и строку в кавычках.', 'В k хранится строка «Оля». Ключ «k» создал бы другую пару.'],
    ['Какая строка выведет 0 и сохранит словарь без изменений?', 'd = {"А": 2}', ['print(d["Б"])','print(len(d))','print(d.get("Б", 0))'], 2,
      'Ключа «Б» нет. Укажи запасное значение.', 'get возвращает ноль для отсутствующего ключа и не добавляет пару.'],
    ['Что выведет программа?', 'd = {"a": 4}\nd["a"] = 7\nd["b"] = 7\nprint(len(d))', null, 2,
      'Выпиши разные ключи.', 'Значение a обновилось, b добавилось. Одинаковые значения допустимы.'],
    ['Что выведет программа?', 'd = {}\nfor c in "МОЛОКО":\n    d[c] = d.get(c, 0) + 1\nprint(d["О"])', null, 3,
      'Следи только за счётчиком буквы О.', 'Буква О стоит на втором, четвёртом и шестом местах.'],
    ['Что выведет программа?', 'd = {"A": 2, "B": 5, "C": 1}\nprint(max(d.values()))', null, 5,
      'Выпиши числа справа от двоеточий.', 'Среди значений 2, 5 и 1 наибольшее – 5.']
  ];

  function page() {
    return `
    <div class="sl dict" data-lesson><h1><a class="ui-button secondary icon-only" aria-label="К урокам Python" href="${back}">←</a> ${title}</h1>
    <div data-position class="ui-caption"></div>
    <div class="sl-tabs">${tabs.map(t=>`<button data-tab>${t}</button>`).join('')}</div>
    <section><h2>Куда пропал номер телефона?</h2>
      <p>Что вернёт <code>a[1]</code>, если перед телефоном вставить фамилию? А <code>d["телефон"]</code>?</p>
      <div class="sl-lab"><div class="sl-grid">
        <div><b>Список</b><pre data-list></pre></div>
        <div><b>Словарь</b><pre data-map></pre></div>
      </div><div class="sl-row"><button data-toggle>Добавить фамилию</button><p role="status"></p></div></div>
      <p>Индекс указывает позицию, ключ – название поля. Ключи выбирает программист. Подойдут строки и числа.</p>
      <p>Чтобы увидеть значение в программе, передай его в <code>print()</code>.</p>
      ${note(0)}${editor('read')}
      ${fold('Доп – какие ключи допустимы?',`<p>Словарь также называют отображением или ассоциативным массивом. Для быстрого поиска Python вычисляет хеш ключа. Он должен оставаться постоянным.</p>
      <p>Строки, числа и кортежи из хешируемых элементов подходят. Список можно менять, и Python его не хеширует. Список допустим как значение.</p><div data-keys></div>`)}
    </section>
    <section hidden><h2>Добавить или заменить?</h2>
      <p>Запиши прогноз в тетради. Выбери ответ, чтобы выполнить команду.</p>
      <div class="sl-lab" data-ops>
        <div class="sl-grid"><div><b>Словарь</b><pre data-state></pre></div><div><b>Команда</b><pre data-command></pre></div></div>
        <p data-prompt></p><div class="sl-row" data-choices></div><p role="status"></p>
        <div class="sl-row"><button data-next hidden>Дальше</button><button data-reset>Сначала</button></div>
      </div>
      ${note(1)}${editor('edit')}
    </section>
    <section hidden><h2>Что делать, если ключа нет?</h2>
      <p>В контакте указан только возраст. Что произойдёт при запросе роста?</p>
      <div class="sl-lab" data-lookup>
        <pre>d = {"возраст": 17}</pre>
        <div class="sl-row"><b>Ключ</b><button>рост</button><button>возраст</button></div>
        <p>Предскажи результат каждой команды. Нажми на неё для проверки.</p>
        <div data-commands></div><p role="status"></p>
      </div>
      <p>В программе необработанная ошибка <code>KeyError</code> остановит выполнение. Здесь каждая команда выполняется отдельно.</p>
      ${note(2)}${editor('find')}
      ${fold('Доп – чем отличается setdefault?',`<pre>d = {}
print(d.get("x", 5))         # 5
print(d)                     # {}
print(d.setdefault("x", 3))  # 3
print(d.setdefault("x", 8))  # 3</pre>Первый вызов <code>setdefault</code> добавляет отсутствующий ключ. Повторный возвращает записанное значение.`)}
    </section>
    <section hidden><h2>Сколько раз встретилась каждая буква?</h2>
      <div class="sl-modes">${['Один счётчик','Все буквы','Запись с get','Максимум'].map(t=>`<button data-mode>${t}</button>`).join('')}</div>
      <div data-part>
        <p>Сколько раз встречается буква А? Проследи, когда изменится <code>k</code>.</p>
        <pre>k = 0
for c in "БАНАН":
    if c == "А":
        k += 1
print(k)</pre>
        <p>Как посчитать все буквы, если мы заранее не знаем, какие из них встретятся?</p>
        <p>Заведём для каждой буквы свой счётчик в словаре. Ключ – буква, значение – число её появлений. Это число называют <b>частотой</b>.</p>
      </div>
      <div data-part hidden>
        <p>Для новой буквы создай счётчик со значением 0. Затем увеличь его на 1. При повторе сразу прибавь 1.</p><p><code>d[c]</code> использует текущий символ из переменной <code>c</code>. Запись <code>d["c"]</code> всегда обращается к одной латинской букве c.</p>
        <pre>d = {}
for c in input():
    if c not in d:
        d[c] = 0
    d[c] += 1
print(d)</pre>
      </div>
      <div data-part hidden>
        <p>Получим прежний счётчик через <code>get</code>. Если ключа ещё нет, начнём с нуля.</p>
        <pre>old = d.get(c, 0)
d[c] = old + 1</pre>
        <p>Объединим две команды. Сначала вычисляется правая часть, затем результат записывается по ключу <code>c</code>.</p>
        ${note(3)}
      </div>
      <div data-trace class="sl-lab" hidden>
        <div class="sl-row"><label>Строка <input data-word maxlength="18" value="БАНАН" autocomplete="off"></label>
          <button data-again>Сначала</button><small>Пробел обозначен знаком ␣. Регистр учитывается.</small></div>
        <div data-letters></div><pre data-count></pre>
        <form class="sl-row"><label><span data-ask></span> <input aria-label="Новое значение счётчика" inputmode="numeric" autocomplete="off"></label><button>Шаг</button></form>
        <p role="status"></p>
        <table hidden><thead><tr><th>Шаг</th><th>Символ</th><th>Ключ был?</th><th>Было</th><th>Стало</th></tr></thead><tbody></tbody></table>
      </div>
      <div data-part hidden>
        <p>За A отдали четыре голоса, за B – два, за C – один. Сколько кандидатов? Сколько голосов получил лидер?</p>
        <div class="sl-lab" data-max><pre>d = {"A": 4, "B": 2, "C": 1}</pre>
        <p>При переборе словаря получаем ключи. Для работы с числами вызови <code>d.values()</code>.</p>
        <div data-commands></div></div>
        ${note(4)}
      </div>
    </section>
    <section hidden><h2>Практика</h2>
      <div class="sl-modes"><button data-task>Почини счётчик</button><button data-task>Голосование</button></div>
      <details class="lesson-notes"><summary>Весь конспект для тетради</summary>${notes.map(html=>`<div>${html}</div>`).join('')}</details>
      <div data-work>${editor('count')}</div><div data-work hidden>${editor('vote')}</div>
    </section>
    <section hidden><h2>Шесть заданий и программа</h2>
      <div class="sl-picker">${['Теория','Практика'].map((name,g)=>`<div class="sl-set"><b>${name}</b>
      <div class="sl-numbers">${[1,2,3].map(n=>`<button data-q="${g*3+n-1}" aria-label="${name}, задание ${n}">${n}</button>`).join('')}</div></div>`).join('')}
      <button data-q="6">Программа</button></div>
      <div data-quiz class="sl-lab"></div>
      <div data-final hidden>${editor('final')}</div>
      <button data-advance hidden></button>
    </section>
    <div class="sl-row sl-end"><button id="forward"></button><button data-clear aria-label="Сбросить урок" title="Сбросить урок">↻</button></div></div>`;
  }

  function mount(main) {
    const root = main.querySelector('.dict');
    const find = s=>root.querySelector(s);
    const all = s=>[...root.querySelectorAll(s)];
    const panels = all('section');
    let state = {};
    try { state = JSON.parse((window.sborkaStudy?.storage ?? localStorage).getItem(storageKey)) || {}; } catch {}
    const save = () => { try { (window.sborkaStudy?.storage ?? localStorage).setItem(storageKey,JSON.stringify(state)); } catch {} };
    const forward = find('#forward');
    const select = (buttons,i) => buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
    function updateForward() {
      const i=state.tab;
      const next=i===3 ? all('[data-mode]')[state.mode+1] : i===4 ? all('[data-task]')[state.task+1] : null;
      forward.innerHTML=(next?.textContent||tabs[i+1]||'К урокам темы')+icon('arrow');
      forward.onclick=()=>{
        if(next) {
          next.click();
          next.focus({preventScroll:true});
          root.scrollIntoView();
        } else if(tabs[i+1])open(i+1);
        else location.hash=back;
      };
    }
    function open(i,scroll=true) {
      root.querySelector('[data-position]').textContent=(i+1)+' из '+tabs.length;
      select(all('[data-tab]'),i);
      panels.forEach((panel,j)=>panel.hidden=i!==j);
      state.tab=i;
      save();
      updateForward();
      if(scroll) {
        all('[data-tab]')[i].focus({preventScroll:true});
        root.scrollIntoView();
      }
    }
    all('[data-tab]').forEach((b,i)=>b.onclick=()=>open(i));
    function group(buttons,show) {
      buttons.forEach((b,i)=>b.onclick=()=>{select(buttons,i);show(i);});
    }
    function contact(extra) {
      const d = {имя:'Мира',...(extra?{фамилия:'Орлова'}:{}),телефон:'555-01'};
      const a = Object.values(d);
      find('[data-list]').textContent = `a = ${JSON.stringify(a,null,2)}\n\na[1] → ${a[1]}`;
      find('[data-map]').textContent = `d = ${JSON.stringify(d,null,2)}\n\nd["телефон"] → ${d.телефон}`;
      const toggle = find('[data-toggle]');
      toggle.textContent=extra?'Убрать фамилию':'Добавить фамилию';
      toggle.onclick=()=>contact(!extra);
      panels[0].querySelector('[role=status]').textContent=extra?'Телефон теперь имеет индекс 2. Ключ остался прежним.':'Оба обращения возвращают телефон.';
    }
    contact(false);
    function options(container,labels,choose) {
      container.replaceChildren(...labels.map((label,j)=>{
        const btn=document.createElement('button');
        btn.textContent=label;
        btn.onclick=()=>choose(j,btn);
        return btn;
      }));
    }
    const keys = [
      ['17',true,'Число подходит.'],['[2, 5]',false,'Список можно менять. Он не подходит.'],
      ['(2, 5)',true,'Числа внутри кортежа подходят.'],['(2, [5])',false,'Внутри кортежа есть изменяемый список.']
    ];
    find('[data-keys]').innerHTML='<p>Можно ли использовать объект как ключ?</p>';
    keys.forEach(([key,valid,why])=>{
      const row=document.createElement('div');
      row.className='sl-row';
      row.innerHTML=`<code>${key}</code><div class="sl-row"></div><p role="status"></p>`;
      options(row.querySelector('div'),['Да','Нет'],j=>{
        window.sborkaStudy?.record('dict','Ключ '+key,j===0?'Да':'Нет',(j===0)===valid);
        feedback(row,(j===0)===valid,why);
      });
      find('[data-keys]').append(row);
    });
    function feedback(box,ok,text) {
      const msg=box.querySelector('[role=status]');
      msg.className=ok?'right':'wrong';
      msg.textContent=(ok?'Верно! ':'Проверь ещё раз. ')+text;
    }

    const format=d=>'{'+Object.entries(d).map(([k,v])=>JSON.stringify(k)+': '+JSON.stringify(v)).join(', ')+'}';
    const ops=find('[data-ops]');
    function operation(i) {
      const [cmd,prompt,labels,answer,after,why] = steps[i];
      const next=find('[data-next]');
      next.hidden=true;
      ops.querySelector('[role=status]').textContent='';
      find('[data-state]').textContent=i?'d = '+format(steps[i-1][4]):'Словарь ещё не создан';
      find('[data-command]').textContent=cmd;
      find('[data-prompt]').textContent=prompt;
      options(find('[data-choices]'),labels,(j,btn)=>{
        window.sborkaStudy?.record('dict','Операция '+(i+1),labels[j],j===answer);
        if(j!==answer) {
          feedback(ops,false,why);
          btn.className='wrong';
          return;
        }
        feedback(ops,true,why);
        btn.className='right';
        ops.querySelectorAll('[data-choices] button').forEach(b=>b.disabled=true);
        find('[data-state]').textContent='d = '+format(after);
        next.hidden=i===steps.length-1;
        next.onclick=()=>operation(i+1);
      });
    }
    find('[data-reset]').onclick=()=>operation(0);
    operation(0);

    function commands(box,rows) {
      const area=box.querySelector('[data-commands]');
      area.replaceChildren(...rows.map(([cmd,result])=>{
        const row=document.createElement('div');
        row.className='sl-row';
        row.innerHTML='<button></button><span role="status"></span>';
        const btn=row.querySelector('button');
        btn.textContent=cmd;
        btn.onclick=()=>row.querySelector('span').textContent=result;
        return row;
      }));
    }
    const lookup=find('[data-lookup]');
    const fields=[...lookup.querySelectorAll('button')];
    group(fields,i=>{
      const key='"'+fields[i].textContent+'"';
      commands(lookup,[
        [`d[${key}]`,i?'17':'KeyError – такого ключа нет.'],
        [`${key} in d`,i?'True – ключ есть.':'False – ключа нет.'],
        [`d.get(${key}, 0)`,i?'17 – значение из словаря.':'0 – запасное значение. Ключ не добавлен.']
      ]);
    });
    fields[0].click();
    commands(find('[data-max]'),[
      ['len(d)','3 кандидата'],['max(d)','C – последняя буква по алфавиту'],
      ['max(d.values())','4 голоса у лидера'],['sum(d.values())','7 голосов всего']
    ]);


    const trace=find('[data-trace]');
    const word=find('[data-word]');
    const form=trace.querySelector('form');
    const guess=form.querySelector('input');
    const tbody=trace.querySelector('tbody');
    const visible=c=>c===' '?'␣':c;
    let letters, pos, counts;
    function drawTrace() {
      find('[data-letters]').replaceChildren(...letters.map((c,i)=>{
        const span=document.createElement('span');
        span.textContent=visible(c);
        span.className=i===pos?'current':i<pos?'read':'';
        return span;
      }));
      find('[data-count]').textContent='d = '+format(counts);
      form.hidden=pos===letters.length;
      find('[data-ask]').textContent=form.hidden?'':`Новый счётчик «${visible(letters[pos])}»`;
      trace.querySelector('table').hidden=!pos;
      guess.value='';
    }
    function reset() {
      letters=Array.from(word.value);
      pos=0;
      counts={};
      tbody.replaceChildren();
      trace.querySelector('[role=status]').textContent=letters.length?'':'Введи строку.';
      drawTrace();
    }
    word.oninput=find('[data-again]').onclick=reset;
    form.onsubmit=e=>{
      e.preventDefault();
      const c=letters[pos];
      if(c===undefined)return;
      const old=counts[c]??0;
      window.sborkaStudy?.record('dict','Частота '+(pos+1),guess.value,Number(guess.value)===old+1);
      if(!/^\d+$/.test(guess.value.trim())||Number(guess.value)!==old+1){
        feedback(trace,false,old?`Было ${old}. Увеличь это число на один.`:'Ключа ещё нет. Начни с нуля и прибавь один.');
        guess.select();
        return;
      }
      counts[c]=old+1;
      const row=tbody.insertRow();
      for(const value of [++pos,visible(c),old?'Да':'Нет',old,old+1])row.insertCell().textContent=value;
      drawTrace();
      feedback(trace,true,`${visible(c)} → ${old} + 1 = ${old+1}.`+(form.hidden?` Разных символов – ${Object.keys(counts).length}.`:''));
      if(!form.hidden)guess.focus({preventScroll:true});
    };
    reset();
    const modes=all('[data-mode]');
    group(modes,i=>{
      all('[data-part]').forEach((el,j)=>el.hidden=i!==j);
      trace.hidden=i!==1&&i!==2;
      state.mode=i;
      updateForward();
      save();
    });
    modes[state.mode??0].click();
    group(all('[data-task]'),i=>{
      all('[data-work]').forEach((el,j)=>el.hidden=i!==j);
      state.task=i;
      updateForward();
      save();
    });
    all('[data-task]')[state.task??0].click();

    // The program is the last question and follows the same attempt and reset rules.
    const quiz=find('[data-quiz]');
    const nums=all('[data-q]');
    const advance=find('[data-advance]');
    const last=questions.length;
    const complete=()=>nums.every((_,j)=>state.solved[j]);
    function paintQuiz() {
      nums.forEach((b,j)=>{
        b.classList.toggle('sl-done',!!state.solved[j]);
        if(state.solved[j])b.setAttribute('aria-description','Решено');
        else b.removeAttribute('aria-description');
        if(state.q===j)b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
      });
      advance.hidden=!state.solved[state.q];
      advance.textContent=complete()?'Итог':'Дальше';
    }
    function record(i,ok) {
      if(!ok)state.errors[i]=true;
      state.solved[i]=ok;
      save();
      paintQuiz();
    }
    function show(i) {
      state.q=i;
      save();
      paintQuiz();
      find('[data-final]').hidden=i!==last;
      quiz.hidden=i===last;
      if(i===last)return;
      if(i>last) {
        const score=nums.filter((_,j)=>!state.errors[j]).length;
        quiz.innerHTML=`<h3>Проверка завершена</h3><p>Программа прошла тесты. С первой попытки – ${score} из ${nums.length}.</p><button>Пройти ещё раз</button>`;
        quiz.querySelector('button').onclick=()=>{
          state.solved={};state.errors={};state.drafts={};
          clearFinal();
          show(0);
        };
        return;
      }
      const [question,code,choices,answer,hint,why]=questions[i];
      quiz.innerHTML=`<form><h3>${question}</h3><pre>${code}</pre>
        ${choices?'<p>Выбери один ответ.</p>'+choices.map((v,j)=>`<label class="sl-option"><input type="radio" name="answer" value="${j}"><code>${v}</code></label>`).join(''):
        '<p class="sl-paper">Реши в тетради. На сайте введи только число.</p><label>Ответ <input inputmode="numeric" name="answer" autocomplete="off"></label>'}
        <p role="status"></p><button>Проверить</button></form>`;
      const f=quiz.querySelector('form');
      const field=f.elements.namedItem('answer');
      field.value=state.drafts[i]??'';
      f.oninput=()=>{
        state.drafts[i]=field.value;
        save();
        f.querySelector('[role=status]').textContent='';
      };
      function solved() {
        feedback(quiz,true,why);
        f.querySelectorAll('input').forEach(input=>input.disabled=true);
        f.querySelector('button').hidden=true;
      }
      if(state.solved[i])solved();
      else if(state.errors[i])feedback(quiz,false,hint);
      f.onsubmit=e=>{
        e.preventDefault();
        const value=field.value.trim();
        if(!/^\d+$/.test(value))return feedback(quiz,false,choices?'Выбери ответ.':'Введи целое число.');
        const ok=Number(value)===answer;
        window.sborkaStudy?.record('dict',i+1,value,ok);
        record(i,ok);
        if(ok){solved();advance.focus();}
        else feedback(quiz,false,hint);
      };
    }
    nums.forEach((b,i)=>b.onclick=()=>show(i));
    advance.onclick=()=>{
      if(complete())show(nums.length);
      else {
        let i=state.q;
        do {i=(i+1)%nums.length;} while(state.solved[i]);
        show(i);
      }
      find('.sl-picker').scrollIntoView({block:'nearest'});
    };
    state.solved??={};
    state.errors??={};
    state.drafts??={};
    state.jobs??={};
    let clearFinal;
    let cancel;
    for(const box of all('[data-job]')) {
      const id=box.dataset.job;
      const job=exercises[id];
      const code=box.querySelector('textarea');
      const input=box.querySelector('input');
      const run=box.querySelector('[data-run]');
      const test=box.querySelector('[data-test]');
      const stop=box.querySelector('[data-stop]');
      const status=box.querySelector('[role=status]');
      const data=state.jobs[id]??={};
      code.value=data.source??job.starter??'';
      if(input)input.value=data.input??job.tests[0];
      if(data.passed)feedback(box,true,'Словарь и вывод проверены.');
      if(id==='final')clearFinal=()=>{
        cancel?.();
        code.value='';
        input.value=job.tests[0];
        status.textContent='';
        data.source='';data.input=input.value;data.passed=false;
      };
      box.oninput=e=>{
        data.source=code.value;
        if(input)data.input=input.value;
        if(e.target===code){
          data.passed=false;
          if(id==='vote'||id==='count')markTasks();
          if(id==='final'){state.solved[last]=false;paintQuiz();}
        }
        status.textContent='';
        save();
      };
      function busy(value) {
        code.readOnly=run.disabled=test.disabled=value;
        if(input)input.readOnly=value;
        stop.hidden=!value;
      }
      async function launch(check) {
        if(!code.value.trim())return feedback(box,false,'Напиши программу.');
        cancel?.();
        busy(true);
        status.className='';
        status.textContent='Загрузка Python…';
        let abort;
        function finish(message) {
          window.removeEventListener('hashchange',stopRun);
          cancel=null;
          busy(false);
          if(message)status.textContent=message;
        }
        function stopRun(){
          abort?.();
          finish('Запуск остановлен.');
        }
        stop.onclick=cancel=stopRun;
        window.addEventListener('hashchange',stopRun);
        try {
          const {execute}=await import('../trainers/python/runner.js');
          if(cancel!==stopRun)return;
          if(!root.isConnected)return stopRun();
          const tests=check?job.tests:[input?.value??''];
          const source=code.value+(check?inspectDictionary:'');
          abort=execute(source,tests.map(s=>s+'\n'),({running,results,error})=>{
            if(error)return finish(error);
            if(running)status.textContent=check?'Проверяем…':'Выполняем…';
            if(!results)return;
            finish();
            if(!check){
              const r=results[0];
              status.className=r.kind?'wrong':'';
              status.textContent=r.kind?explainError(r,id):r.output.trimEnd()||'Нет вывода. Используй print().';
              return;
            }
            const issue=diagnose(id,results);
            data.passed=!issue;
            window.sborkaStudy?.record('dict',id,code.value,data.passed);
            if(id==='final')record(last,data.passed);
            if(id==='vote'||id==='count')markTasks();
            feedback(box,data.passed,issue||`Словарь и вывод проверены.${tests.length>1?' Пройдено тестов – '+tests.length+'.':''}`);
            save();
          });
        } catch { if(cancel===stopRun)finish('Не удалось загрузить Python. Повтори запуск.'); }
      }
      lessonUI.editor(code,run);
      run.onclick=()=>launch(false);
      test.onclick=()=>launch(true);
    }
    function markTasks(){
      all('[data-task]').forEach((b,i)=>b.classList.toggle('right',!!state.jobs[['count','vote'][i]].passed));
    }
    markTasks();
    show(state.q??0);
    open(state.tab??0,false);
    find('[data-clear]').onclick=()=>{
      if(!confirm('Стереть код и ответы только в уроке «Словари»?'))return;
      cancel?.();
      try {(window.sborkaStudy?.storage ?? localStorage).removeItem(storageKey);} catch {}
      location.reload();
    };
  }


  // Append a small probe only for tests. The original source and its line numbers stay intact.
  const marker='__sborka_dict__';
  const inspectDictionary=`
import json as _sb_json
def _sb_read(value):
    if not isinstance(value, dict):
        return None
    if not all(isinstance(k, str) and type(v) in (str, int) for k, v in value.items()):
        return False
    return dict(value)
print("${marker}" + _sb_json.dumps(_sb_read(globals().get("d"))))
`;

  function explainError(r,id) {
    const hints={
      KeyError:id==='find'?'Такого поля нет. Как получить запасное значение?':
        'Такого ключа пока нет. Проверь, что происходит при первом обращении.',
      NameError:'Проверь имя переменной. Строковый ключ запиши в кавычках.',
      IndentationError:'Проверь отступы внутри цикла и условия.',
      SyntaxError:'Проверь скобки, кавычки и двоеточия.',
      EOFError:'Проверь количество вызовов input().',
      TypeError:'Проверь тип ключа и значения.'
    };
    return `Строка ${r.line} – ${r.kind}. ${hints[r.kind]||r.detail}`;
  }
  function diagnose(id,results) {
    const job=exercises[id];
    for(const [i,r] of results.entries()) {
      const s=job.tests[i];
      const prefix=s?`Ввод «${s.length>30?s.slice(0,20)+'… ('+s.length+' букв)':s}»\n`:'';
      if(r.kind)return prefix+explainError(r,id);
      const boundary=r.output.lastIndexOf(marker);
      const actual=r.output.slice(0,boundary).trim();
      const [expected,answer]=job.expected(s);
      let d;
      if(boundary>=0){
        try {d=JSON.parse(r.output.slice(boundary+marker.length));} catch {}
      }
      if(d==null)return prefix+'К концу программы сохрани словарь в переменной d.';
      if(d===false)return prefix+'Проверь типы данных. Ключи должны быть строками, счётчики – целыми числами.';
      const key=Object.keys(expected).find(k=>d[k]!==expected[k]);
      if(key!==undefined||Object.keys(d).length!==Object.keys(expected).length){
        if(id==='edit'||id==='read'||id==='find')return prefix+'Сверь названия полей и значения с условием. '+job.hint;
        if(Object.hasOwn(d,'c')&&!s.includes('c'))return prefix+'Ключ "c" – одна и та же буква. Для текущего символа используй переменную без кавычек.';
        return prefix+(key===undefined?'В словаре есть лишние ключи.':`Проверь счётчик символа «${key===' '?'␣':key}». Увеличивай его при каждом повторе.`);
      }
      if(actual===answer)continue;
      let hint=job.hint;
      if(!actual)hint='Добавь print() для вывода ответа.';
      else if(id==='vote'){
        if(actual===String(Object.keys(d).length))hint='len(d) считает кандидатов. Сравни числа голосов в d.values().';
        else if(Object.hasOwn(d,actual))hint='Ты вывел букву. max(d) сравнивает ключи. Нужен максимум среди значений.';
        else if(actual===String(s.length))hint='Это общее число голосов. Найди наибольший счётчик.';
        else hint='Выведи одно число после цикла, даже если лидеров несколько.';
      }
      return prefix+`Ожидалось ${answer}, получено ${actual.slice(0,100)||'пусто'}.\n${hint}`;
    }
    return '';
  }
  return {title,route,card,page,mount};
})();
