const dictionaryLesson = (() => {
  const title = 'Словари (ассоциативные массивы, отображения)';
  const route = '/class/11/lessons/dictionaries';
  const back = '#/class/11/lessons/python';
  const tabs = ['Контакт','Ключи','Операции','Частоты','Практика','Проверка'];
  const notes = [
    'Словарь (dict) хранит пары «ключ – значение». Ключи уникальны. Значения могут повторяться и иметь любой тип.',
    'Ключ должен быть хешируемым. Подойдут строка, число или кортеж из хешируемых элементов. Список и словарь не подойдут.',
    'd = {} создаёт пустой словарь. d[k] = v добавляет пару или заменяет значение. del d[k] удаляет пару.',
    'k in d проверяет наличие ключа. Если ключа нет, d[k] вызовет KeyError, d.get(k, 0) вернёт 0, а d.setdefault(k, 0) ещё и добавит пару.',
    'Для подсчёта частот начни с пустого словаря. Для каждого символа c выполняй d[c] = d.get(c, 0) + 1.'
  ];
  const note = i => `<aside><strong>В тетрадь</strong>${notes[i]}</aside>`;
  const theory = [
    ['Что проверяет "Мира" in d?', '', ['Есть ли такой ключ','Есть ли такое значение'],[0],'Вспомни, что стоит в квадратных скобках.','Оператор in перебирает ключи словаря.'],
    ['Какие объекты могут быть ключами?', '', ['"11А"','[1, 2]','(1, 2)','(1, [2])'],[0,2],'Проверь также элементы внутри кортежа.','Строка и кортеж чисел хешируемы. Список внутри кортежа мешает вычислить его хеш.'],
    ['Какая запись соответствует PEP 8?', '', ['d = {"x": 1, "y": 2}','d = {"x" : 1,"y" : 2}','d = {"x": 1 "y": 2}'].map(x=>`<code>${x}</code>`),[0],'Проверь запятые и пробелы.','Второй вариант работает, но нарушает стиль. В третьем пропущена запятая.']
  ];
  const practice = [
    ['Что выведет программа?<pre>d = {"a": 4}\nd["a"] = 7\nd["b"] = 7\nprint(len(d))</pre>','',2,'','Считай разные ключи.','Ключ a обновился, b добавился.'],
    ['Что выведет программа?<pre>d = {}\nd.get("x", 5)\nd.setdefault("x", 3)\nd.setdefault("x", 8)\nprint(d["x"])</pre>','',3,'','Какой вызов впервые создал ключ?','get не меняет словарь. Первый setdefault записал 3, второй сохранил его.'],
    ['Чему равно d["А"] + len(d) после подсчёта частот в слове КАРАКАС?','',7,'','Сложи число букв А и число разных букв.','Три буквы А и четыре ключа – К, А, Р, С.']
  ];
  function card() {
    return `<a class="sl-card" href="#${route}">
      <svg class="sl-logo" viewBox="0 0 80 80" fill="none" stroke="#d3bfff" stroke-width="4" aria-hidden="true">
      <path d="M22 10H12v22l-6 8 6 8v22h10M58 10h10v22l6 8-6 8v22H58"/>
      <path stroke="#97e3ce" stroke-linecap="round" d="M24 28h8m16 0h8M24 52h8m16 0h8M40 25v1m0 5v1m0 17v1m0 5v1"/>
      </svg><strong>${title}</strong>${icon('arrow')}</a>`;
  }
  const commands = [
    ['p["name"]', 'Юпитер'],
    ['p["size"]', 'KeyError – ключа size пока нет.'],
    ['"size" in p', 'False'],
    ['p.get("size", 0)', '0 – состав словаря не изменился.'],
    ['p.setdefault("size", 11)', '11 – добавлена новая пара.',{size:11}],
    ['p.setdefault("size", 9)', '11 – ключ уже есть.'],
    ['p["size"] = 12', 'Значение заменено.',{size:12}],
    ['del p["size"]', 'Пара удалена.',{}]
  ];
  function page() {
    return crumb([['11 класс','#/class/11'],['Python',back],['Урок']])+`
    <div class="sl dict" data-lesson><h1>${title}</h1>
    <div class="sl-tabs">${tabs.map(t=>`<button data-tab>${t}</button>`).join('')}</div>
    <section><h2>Куда пропал номер телефона?</h2>
      <p>Программа берёт номер из <code>a[1]</code>. Что она покажет, если перед номером добавить фамилию?</p>
      <div class="sl-lab"><div class="sl-grid">
        <div><b>Список</b><pre data-list></pre></div>
        <div><b>Словарь</b><pre data-map></pre></div>
      </div><button data-toggle>Добавить фамилию</button><p role="status"></p></div>
      <p>В списке индекс задаёт позицию. В словаре ключ обозначает поле. Такую связь ключей со значениями называют отображением. Другое название структуры – ассоциативный массив.</p>
      ${note(0)}
    </section>
    <section hidden><h2>Как устроена пара?</h2>
      <pre>person = {
    <b>"name"</b>: "Мира",
    <b>"age"</b>: 17,
    <b>"marks"</b>: [5, 4],
}</pre>
      <p><b>Ключ</b> стоит слева от двоеточия, <code>значение</code> – справа. Пары разделяют запятыми. По PEP 8 пробел ставят после двоеточия. Короткую запись можно оставить в одной строке.</p>
      <div class="sl-lab"><h3>Можно ли использовать это как ключ?</h3>
      <div data-keys></div></div>
      ${note(1)}
      <details><summary>Почему список не подходит?</summary><p>Для быстрого поиска Python вычисляет хеш ключа. Он должен оставаться постоянным. Содержимое списка можно менять, и Python не вычисляет для него хеш. Как значение список подходит – например, person["marks"][0] вернёт 5.</p></details>
    </section>
    <section hidden><h2>Что изменится в словаре?</h2>
      <p>Прогнозируй результат каждой команды. Выполняй их по одной в интерактивной оболочке. После ошибки можно продолжать.</p>
      <div class="sl-lab"><b>Состояние словаря</b><pre data-state></pre>
      <b>Следующая команда</b><pre data-command></pre>
      <div class="sl-row"><button data-step>Выполнить</button><button data-reset>Сначала</button></div><p role="status"></p></div>
      ${note(2)}${note(3)}
      <details><summary>Как обойтись без get?</summary><pre>if "size" not in p:
    print(0)
else:
    print(p["size"])</pre><p>В Python 3.7 и новее словарь сохраняет порядок вставки. Замена значения не перемещает ключ. Выражение p[0] ищет ключ 0.</p></details>
    </section>
    <section hidden><h2>Сколько раз встретилась каждая буква?</h2>
      <p>Ключом станет буква. Что нужно записать при первой встрече? А при повторной?</p>
      <div class="sl-lab"><label>Слово <input data-word maxlength="18" value="БАНАН"></label>
      <div data-letters></div><pre data-count></pre><div class="sl-row"><button data-next>Шаг</button><button data-again>Сначала</button></div><p role="status"></p></div>
      <details><summary>Разобрать программу</summary><pre>d = {}
for c in input():
    d[c] = d.get(c, 0) + 1
print(d)</pre><p>В слове БАНАН первая А получает 0 + 1. Вторая А получает 1 + 1. В итоге три ключа, а сумма всех значений равна пяти.</p></details>
      ${note(4)}
    </section>
    <section hidden><h2>Голосование</h2>
      <p>Каждый голос записан одной заглавной латинской буквой. Вводится строка длиной от 1 до 1000 символов. Выведи одно число – сколько голосов получил лидер. При ничьей выведи тот же максимум один раз.</p>
      <p>Для <code>ABBACA</code> ответ <code>3</code>. За A проголосовали трижды, за B дважды, за C один раз.</p>
      <p>В тетради составь таблицу частот для ABBA. В редакторе напиши программу со словарём и проверь её.</p>
      <details><summary>Подсказка</summary><p>Метод d.values() даёт все значения. Найди наибольшее с помощью max.</p></details>
      <textarea rows="7" spellcheck="false" aria-label="Программа на Python"></textarea>
      <div class="sl-row"><button data-run>Проверить программу</button><button data-stop hidden>Остановить</button></div>
      <pre role="status">Здесь появятся результаты проверки.</pre>
    </section>
      <section hidden><h2>Проверка</h2><div class="sl-picker">
        ${[theory,practice].map((group,g)=>{
          const name = g?'Практика':'Теория';
          return `<div class="sl-set"><b>${name}</b><div class="sl-numbers">${group.map((_,i)=>`<button aria-label="${name}, задание ${i+1}">${i+1}</button>`).join('')}</div></div>`;
        }).join('')}</div>
      <details class="lesson-notes"><summary>Весь конспект для тетради</summary>${notes.map((_,i)=>note(i)).join("")}</details>
      <div data-quiz class="sl-lab"></div>
      </section>
      <button id="forward"></button></div>`;
  }

  function mount(main) {
    const root = main.querySelector('.dict');
    const find = s=>root.querySelector(s);
    const buttons = [...root.querySelectorAll('[data-tab]')];
    const panels = [...root.querySelectorAll('section')];
    const forward = find('#forward');
    function open(i,scroll=true) {
      buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
      panels.forEach((p,j)=>p.hidden=i!==j);
      forward.innerHTML = (tabs[i+1]||'К урокам темы')+icon('arrow');
      forward.onclick = ()=>tabs[i+1]?open(i+1):location.hash=back;
      if(scroll) {
        buttons[i].focus({preventScroll:true});
        root.scrollIntoView();
      }
    }
    buttons.forEach((b,i)=>b.onclick=()=>open(i));
    open(0,false);
    const status = (i,text)=>panels[i].querySelector('[role=status]').textContent=text;
    const format = obj=>JSON.stringify(obj,null,4);
    function contact(extra) {
      const d = {name:'Мира',...(extra?{surname:'Орлова'}:{}),phone:'555-01'};
      const a = Object.values(d);
      find('[data-list]').textContent = `a = ${format(a)}\n\na[1] → ${a[1]}`;
      find('[data-map]').textContent = `d = ${format(d)}\n\nd["phone"] → ${d.phone}`;
      const toggle = find('[data-toggle]');
      toggle.textContent=extra?'Убрать фамилию':'Добавить фамилию';
      toggle.onclick=()=>contact(!extra);
      status(0,extra?'Телефон теперь на позиции 2. Ключ phone остался прежним.':'Оба обращения возвращают телефон.');
    }
    contact(false);
    const keys = [
      ['17',true,'Число хешируемо.'],
      ['[2, 5]',false,'Список не хешируется.'],
      ['(2, 5)',true,'Оба элемента кортежа хешируемы.'],
      ['(2, [5])',false,'Внутри кортежа есть список.']
    ];
    keys.forEach(([key,valid,why])=>{
      const row=document.createElement('div');
      row.innerHTML=`<div class="sl-row"><code>${key}</code><button>Да</button><button>Нет</button></div><p role="status"></p>`;
      row.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
        row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
        row.querySelector('p').textContent=((i===0)===valid?'Верно. ':'Проверь ещё раз. ')+why;
      });
      find('[data-keys]').append(row);
    });
    let step, planet;
    function draw() {
      find('[data-state]').textContent='p = '+format(planet);
      find('[data-command]').textContent=commands[step]?.[0]||'Все команды выполнены';
      find('[data-step]').disabled=step===commands.length;
    }
    find('[data-reset]').onclick=()=>{
      step=0;
      planet={name:'Юпитер'};
      status(2,'');
      draw();
    };
    find('[data-reset]').click();
    find('[data-step]').onclick=()=>{
      const [cmd,result,fields]=commands[step++];
      if(fields) planet={name:'Юпитер',...fields};
      status(2,cmd+' → '+result);
      draw();
    };
    const word=find('[data-word]');
    let letters, pos, counts;
    function trace() {
      find('[data-letters]').replaceChildren(...letters.map((c,i)=>{
        const span=document.createElement('span');
        span.textContent=c;
        span.className=i===pos-1?'current':i<pos?'read':'';
        return span;
      }));
      find('[data-count]').textContent='d = '+JSON.stringify(counts).replaceAll('":','": ').replaceAll(',"',', "');
      find('[data-next]').disabled=pos===letters.length;
    }
    function reset() {
      letters=Array.from(word.value.replace(/\s/g,''));
      counts={};
      pos=0;
      status(3,letters.length?'Пробелы пропускаем. Регистр учитываем.':'Введи слово.');
      trace();
    }
    word.oninput=find('[data-again]').onclick=reset;
    reset();
    find('[data-next]').onclick=()=>{
      const c=letters[pos++];
      const old=counts[c]||0;
      counts[c]=old+1;
      status(3,`Буква ${c}: ${old} + 1 = ${counts[c]}`+(pos===letters.length?`. Разных символов: ${Object.keys(counts).length}.`:''));
      trace();
    };
    const run=find('[data-run]'), stop=find('[data-stop]'), editor=find('textarea');
    const cases=['ABBACA','Z','ABBA','ABCD','ZZZZZ','BCBCBCC'];
    let cancel;
    function finish(text) {
      run.disabled=editor.readOnly=false;
      stop.hidden=true;
      status(4,text);
      window.removeEventListener('hashchange',stop.onclick);
    }
    stop.onclick=()=>{ cancel?.(); finish('Запуск остановлен.'); };
    run.onclick=async()=>{
      if(!editor.value.trim()) return status(4,'Напиши программу в редакторе.');
      run.disabled=editor.readOnly=true;
      status(4,'Загрузка Python…');
      try {
        const {execute}=await import('../trainers/python/runner.js');
        if(!root.isConnected) return;
        stop.hidden=false;
        window.addEventListener('hashchange',stop.onclick);
        cancel=execute(editor.value,cases.map(s=>s+'\n'),({results,error,running})=>{
          if(error) return finish(error);
          if(running) status(4,'Выполняется проверка…');
          if(!results) return;
          for(const [i,r] of results.entries()) {
            if(r.kind) return finish(`${r.kind}, строка ${r.line}: ${r.detail}`);
            const s=cases[i];
            const expected=Math.max(...Array.from(new Set(s),c=>s.split(c).length-1));
            if(r.output.trim()!==String(expected)) return finish(`Ввод: ${s}\nОжидалось: ${expected}\nПолучено: ${r.output.trim().slice(0,150)||'нет вывода'}\nПроверь, что выводишь наибольшую частоту один раз после цикла.`);
          }
          finish('Все 6 тестов пройдены. Объясни, почему при ничьей достаточно одного максимума.');
        });
      } catch { finish('Не удалось загрузить Python. Повтори запуск.'); }
    };
    mountLessonQuiz(root,theory,practice);
  }
  return {title,route,card,page,mount};
})();
