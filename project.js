const guestMirror = location.hostname === 'gim5.github.io' && location.pathname.startsWith('/sborka/');
if (guestMirror) {
  const note = document.createElement('aside');
  note.className = 'shell ui-caption guest-notice';
  note.style.cssText = 'text-align:center;padding:8px 0;color:var(--muted)';
  note.innerHTML = 'Гостевая версия. Прогресс не передаётся в <a style="color:var(--grade8-link);text-decoration:underline" href="https://bazis5.ru/it/">личный кабинет</a>.';
  document.querySelector('main')?.before(note);
}
const projectPages = (() => {
  const scale = ['Да','Скорее да','Скорее нет','Нет','Не пробовал(а)'];
  const questions = [
    ['Удобно ли находить нужную тему?',scale],
    ['Помогают ли модели понять новый материал?',scale],
    ['Помогает ли проверка в тренажёрах исправлять ошибки?',scale],
    ['Повторяешь ли ты материал дома на «Сборке»?',['Часто','Иногда','Нет']],
    ['Изучаешь ли ты пропущенные уроки на сайте?',['Да','Иногда','Нет','Уроков не пропускал(а)']],
    ['Какой раздел полезнее всего?',['Уроки','Практические работы','Тренажёры','Подготовка','Python','Пока не знаю']]
  ];
  const examples = [
    [7,'Виртуальный компьютер','Останови учебную ОС и проверь, запустится ли редактор.','7/practice/programs-and-data','#ffabc5'],
    [9,'ОГЭ № 6. Анализ программы','Ветвление, вычисления и параметр A.','9/lessons/algorithms-and-programs','#94d5ff'],
    [10,'Оцифровка звука','Удвой частоту и сравни число отсчётов за 4 мс.','10/lessons/sound','#a8e7c2']
  ];
  const sub = title => crumb([['О проекте','#/about'],[title]]);
  const feedbackLink = '<a class="action" href="https://forms.yandex.ru/cloud/6b25985b28697b9ae75e9839" target="_blank" rel="noopener noreferrer">Оставить отзыв</a>';
  function about(){
    return crumb([['О проекте']])+`<section class="project">
      <div class="intro"><div><h1>Сборка</h1><p>Информатика для 7–11 классов. Здесь можно разобрать тему вместе с учителем, проверить себя и наверстать пропущенный урок.</p></div><img src="class-art/keyboard.webp" alt=""></div>
      <h2>Попробуйте на уроке</h2><div class="examples">${examples.map(([grade,title,task,path,color])=>
        `<a href="#/class/${path}" style="--accent:${color}"><strong>${grade} класс ↗</strong><b>${title}</b><span>${task}</span></a>`).join('')}</div>
      <details><summary>Ученику</summary><p>Выбери класс и тему, открой «Уроки». Сначала запиши свой ответ в тетрадь. Затем проверь его на сайте. Если ответ неверный, прочитай подсказку и попробуй ещё раз.</p></details>
      <details><summary>Учителю</summary><p>Попросите учеников записать прогноз, проверить его на модели и объяснить расхождение в парах.</p>
        <a href="#/about/teacher">Сценарии занятий и проведение пробника</a></details>
      <details><summary>Как «Сборку» используют в гимназии</summary>
        <p>С ноября 2026 года Максим Серов использует «Сборку» на каждом уроке информатики в 9–11 классах. Коллеги работают с ней в 7-х и 8-х классах. На доске или проекторе учитель открывает урок на весь экран. Дома ученик может повторить те же шаги и обратиться к подсказкам.</p>
        <p>Сайт в активной разработке. Новые уроки, практические работы и тренажёры появляются по мере изучения тем и разбора затруднений учеников.</p></details>
      <details><summary>Что нового</summary>
        <p><strong>19 декабря 2026</strong><br>В <a href="#/class/8">8 классе</a> появились пять тем. В меню «Ещё» можно открыть задания ВПР по каждой из них. В <a href="#/vpr/8">банке</a> 447 заданий по 12 темам.</p>
        <p><strong>18 декабря 2026</strong><br>В <a href="#/class/11/lessons/files">уроке по файлам</a> можно сравнить способы чтения данных. В <a href="#/class/11/lessons/dictionaries">уроке о словарях</a> появилась практика от чтения по ключу до самостоятельной программы.</p>
        <p><strong>16 декабря 2026</strong><br>Открыт <a href="#/vpr/7">банк ВПР для 7 класса</a> с заданиями по темам.</p></details>
      <details><summary>Автор проекта</summary><p>Серов Максим Денисович<br>Учитель МБОУ г. Мурманска «Гимназия № 5»</p></details>
      <div class="actions"><a class="action" href="#/about/teacher">Учителю</a>${feedbackLink}<a href="#/about/survey">Локальная анкета</a><a href="#/about/sources">Источники и безопасность</a></div>
    </section>`;
  }
  function teacher(){
    return sub('Учителю')+`<section class="project">
      <h1>Как провести занятие</h1>
      <p>Для показа на доске или через проектор откройте урок и нажмите «На весь экран». Для работы дома скопируйте адрес открытого урока и укажите, на каком задании остановиться.</p>
      <h2>Оцифровка звука за 45 минут</h2>
      <p>10 класс. К концу урока ученик объясняет, что определяет число отсчётов, а что определяет число уровней сигнала.</p>
      <p><strong>5 минут. Прогноз.</strong> За 4 мс при частоте 8 кГц получили 32 отсчёта. Сколько их будет при 16 кГц? Попросите записать ответ без подсказок.</p>
      <p><strong>7 минут. Эксперимент.</strong> Откройте <a href="#/class/10/lessons/sound">модель звука</a>. Меняйте только частоту. Сравните 32 и 64 отсчёта. Затем измените только разрядность. Что стало видно по вертикали?</p>
      <p><strong>8 минут. Обсуждение в парах.</strong> Один ученик объясняет роль частоты, второй показывает, почему при 8 битах доступно 2<sup>8</sup> = 256 уровней. Попросите поменяться ролями.</p>
      <p><strong>10 минут. Самопроверка.</strong> Во вкладке «Проверка» выберите задание из практики. Расчёты выполните в тетради. При ошибке сначала сверьте единицы измерения.</p>
      <p><strong>10 минут. Применение.</strong> В <a href="#/ege/sound">тренажёре передачи звука</a> определите объём записи. Обсудите, как изменится время передачи при удвоении объёма и той же скорости канала.</p>
      <p><strong>5 минут. Проверка на бумаге.</strong> Монофоническая запись без сжатия длится 10 секунд. Частота 8 кГц, глубина 8 бит. Сколько байт занимают данные без заголовка? Что изменится при удвоении частоты? Сколько уровней останется?</p>
      <details><summary>Ответы и оценивание</summary><p>8 000 · 8 · 10 = 640 000 бит, или 80 000 байт. При удвоении частоты получим 160 000 байт. Число уровней останется равным 256. По одному баллу за каждый ответ. Если ученик удвоил число уровней, вернитесь к эксперименту с разрядностью.</p></details>
      <details><summary>Если ученик пропустил занятие</summary><p>Отправьте ссылку на урок и вопрос для прогноза. Ученик проверяет прогноз на модели, решает одну задачу и отмечает, на каком шаге понадобилась подсказка. На следующем уроке предложите объяснить этот шаг на новом примере.</p></details>
      <details><summary>Короткая практика для 7–9 классов</summary>
        <p><a href="#/class/7/practice/programs-and-data">7 класс. Виртуальный компьютер</a>. Остановите учебную ОС. Попросите предсказать, откроется ли редактор, и проверить предположение.</p>
        <p><a href="#/vpr/8/sections/topic-1">8 класс. Системы счисления</a>. Один ученик переводит число в десятичную систему, второй проверяет обратным переводом. Обсудите, какие разряды дали вклад в сумму.</p>
        <p><a href="#/class/9/lessons/algorithms-and-programs">ОГЭ № 6. Анализ программы</a>. Проведите три занятия. На доске разберите один пример, затем попросите учеников записать правило и решить похожую задачу в тетради.</p>
        <ol><li>Ветвление. Сравните вывод для двух пар и поменяйте ветви местами. <a href="#/class/9/lessons/oge6/11">Работа 1</a></li>
        <li>Вычисления. Покажите разницу между div и mod. Перед проверкой разберите отрицательное делимое. <a href="#/class/9/lessons/oge6-math/calc1">Работа 2</a></li>
        <li>Параметр A. Отберите пары, сдвиньте границу и проверьте оба конца промежутка. <a href="#/class/9/lessons/oge6-parameter/par1">Работа 3</a></li></ol>
        <p>В каждой работе три задачи. Ученик сдаёт ответы вместе на последней карточке. После проверки обсудите ошибки и выберите задачи банка для закрепления.</p></details>
      <details><summary>Как провести пробник ЕГЭ в 11 классе</summary><p>Откройте <a href="#/ege/variant/setup">настройки пробника</a>, выберите задания и нажмите «Сохранить и создать ссылку». Отправьте группе ссылку для учеников. Сохраните копию варианта, если будете работать за другим компьютером.</p><p>После сдачи попросите учеников скачать файлы результатов и передать их согласованным способом. Откройте нужный пробник через <a href="#/ege/variant/personal">«Личные варианты»</a>. В разделе «Результаты группы» выберите файлы JSON и нажмите «Импортировать». Таблица сохраняется в этом браузере. На общий экран выводите только обезличенные примеры.</p></details>
      <details><summary>Как подготовить интерактивное задание с ИИ</summary><p>Возьмите собственное задание и выберите один параметр, который ученик сможет менять. Пример запроса для учителя:</p><blockquote>Создай модель оцифровки сигнала длительностью 4 мс. Разреши менять частоту с 8 до 16 кГц при неизменной разрядности. Сначала попроси прогноз, после ответа покажи отсчёты. При ошибке предложи проверить единицы измерения.</blockquote><p>До урока вручную проверьте оба значения, пустой ввод и неверный ответ. Уберите подсказки, которые сразу раскрывают решение. Не включайте в запрос реальные данные учеников. Для добавления модели на сайт нужна проверка и публикация разработчиком.</p></details>
      <details><summary>Как собрать отзывы</summary><p>Для общего опроса отправьте ученикам ссылку на Яндекс Форму. ${feedbackLink}</p><p>Для опроса без отправки на сервер откройте <a href="#/about/survey">анкету с выгрузкой в файл</a>. Полученные файлы загрузите в <a href="#/about/results">сводку анкет</a>. Ответы из Яндекс Форм обрабатываются отдельно. При передаче файла может быть видно имя отправителя.</p></details>
    </section>`;
  }
  function sources(){
    return sub('Источники и безопасность')+`<section class="project"><h1>Источники и безопасность</h1>
    <h2>Учебные материалы</h2><ul>
    <li>Кодирование звука и видео – К. Ю. Поляков, Е. А. Ерёмин, «Информатика», 10 класс, § 17.</li>
    <li>Звук и каналы связи – <a href="https://urokru.site/ege-sound-channel.html">исходное условие задачи</a>.</li>
    <li>Практикум Python – курс <a href="https://stepik.org/course/58852/syllabus">«Поколение Python» на Stepik</a>.</li>
    <li>Среди источников банков заданий – <a href="https://inf7-vpr.sdamgia.ru/">РЕШУ ВПР</a> и <a href="https://oge.sdamgia.ru/">РЕШУ ОГЭ</a>. Перед повторным использованием проверьте условия соответствующего источника.</li></ul>
    <h2>На школьном компьютере</h2><p>Три примера на странице проекта открываются без регистрации. В «Виртуальном компьютере» учебные файлы и ход работы хранятся в текущей вкладке. Не вводите личные данные. После занятия нажмите «Начать заново» и закройте вкладку.</p>
    <h2>Обратная связь</h2><p>Кнопка «Оставить отзыв» открывает Яндекс Форму в новой вкладке. Не указывайте имя и контакты.</p><p><a href="#/about/survey">Локальная анкета</a> создаёт файл на вашем устройстве. Сайт не отправляет ответы учителю. Передавайте файл только согласованным способом. Сервис передачи может показать имя отправителя. Для анонимного опроса используйте бумажный бланк без подписи.</p>
    <p>При открытии внешних ссылок действуют правила соответствующих сервисов.</p></section>`;
  }
  function survey(){
    return sub('Анкета')+`<section class="project"><h1>Сборка глазами учеников</h1>
    <p>Участие добровольное. Выбери один ответ в каждой группе. Не указывай имя, класс и контакты. Файл останется на устройстве, пока ты сам не передашь его учителю.</p>
    <form>${questions.map(([q,options],i)=>`<fieldset><legend>${i+1}) ${q}</legend>${options.map((o,j)=>`<label><input required type="radio" name="q${i}" value="${j}">${o}</label>`).join('')}</fieldset>`).join('')}
    <fieldset><legend>7) Что изменить или добавить?</legend><textarea aria-label="Предложение" maxlength="400" rows="3" placeholder="По желанию, без личных данных"></textarea></fieldset>
    <div class="actions"><button class="action">Скачать ответы</button><button type="reset" class="action">Очистить</button></div><p role="status"></p></form></section>`;
  }
  function mountSurvey(root){
    const form=root.querySelector('.project form'), status=form.querySelector('[role=status]');
    let id=crypto.randomUUID();
    form.onreset=()=>{id=crypto.randomUUID();status.textContent='';};
    form.onsubmit=e=>{
      e.preventDefault();
      const data=new FormData(form);
      const record={version:1,id,answers:questions.map((_,i)=>Number(data.get('q'+i))),note:form.querySelector('textarea').value.trim()};
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([JSON.stringify(record)],{type:'application/json'}));
      a.download='sborka-'+record.id.slice(0,8)+'.json';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      status.textContent='Передай скачанный файл учителю. На общем компьютере очисти форму и удали файл после передачи.';
    };
  }
  function results(){
    return sub('Сводка анкет')+`<section class="project"><h1>Сводка анкет</h1><p>Выберите все файлы ответов за один опрос сразу. Новый выбор заменяет предыдущую сводку. Обработка идёт в браузере. Повторные копии одного файла учитываются один раз.</p><label>Файлы анкет<input type="file" multiple accept=".json"></label><div role="status"></div></section>`;
  }
  function mountResults(root){
    const input=root.querySelector('.project input'), out=root.querySelector('.project [role=status]');
    input.onchange=async()=>{
      const rows=new Map();
      let bad=0, duplicates=0;
      input.disabled=true;
      for(const file of input.files){
        try{
          if(file.size>8192) throw Error();
          const r=JSON.parse(await file.text());
          if(r.version!==1 || typeof r.id!=='string' || !/^[0-9a-f-]{36}$/.test(r.id) ||
            typeof r.note!=='string'||r.note.length>400||!Array.isArray(r.answers)||r.answers.length!==questions.length||
            !r.answers.every((v,i)=>Number.isInteger(v)&&v>=0&&v<questions[i][1].length)) throw Error();
          if(rows.has(r.id)) duplicates++; else rows.set(r.id,r);
        }catch{bad++;}
      }
      input.disabled=false;
      out.replaceChildren();
      function line(tag,txt){const el=document.createElement(tag);el.textContent=txt;out.append(el);}
      line('h2',`Принято – ${rows.size}, копий – ${duplicates}, неподходящих файлов – ${bad}`);
      if(!rows.size)return;
      questions.forEach(([q,options],i)=>{
        line('h2',q);
        options.forEach((opt,j)=>{
          const n=[...rows.values()].filter(r=>r.answers[i]===j).length;
          line('p',opt+' – '+n+' ('+(100*n/rows.size).toLocaleString('ru-RU',{maximumFractionDigits:1})+' %)');
        });
      });
      line('h2','Предложения');
      for(const r of rows.values())if(r.note)line('p',r.note);
    };
  }
  return new Map([
    ['/cabinet',{
      title:'Личный кабинет',
      page:()=>guestMirror
        ? '<h1>Гостевая версия</h1><a class="return" href="https://bazis5.ru/it/#/cabinet">Открыть кабинет на Базисе</a>'
        : '<div id="learner-page">Загрузка…</div>',
      mount:()=>queueMicrotask(()=>window.dispatchEvent(new Event('learner-page')))
    }],
    ['/about',{title:'О проекте',page:about}],
    ['/about/teacher',{title:'Учителю',page:teacher}],
    ['/about/sources',{title:'Источники и безопасность',page:sources}],
    ['/about/survey',{title:'Анкета',page:survey,mount:mountSurvey}],
    ['/about/results',{title:'Сводка анкет',page:results,mount:mountResults}]
  ]);
})();


// Отдельное пространство хранения для текущего входа. Никогда не загружаем гостевые записи.
// GitHub Pages serves only guest materials, even while a legacy URL redirects.
if (!guestMirror) window.sborkaStudy = (() => {
  const sessionKey = 'bazis.it.session.v1', cacheKey = 'bazis.it.tab.v1';
  let ticket = '', cache;
  try {
    ticket = sessionStorage.getItem(sessionKey) || '';
    cache = JSON.parse(sessionStorage.getItem(cacheKey));
  } catch {}
  const mathKey = 'bazis.math.v1';
  function preserveMath() {
    const math = JSON.parse(sessionStorage.getItem(mathKey));
    if (math?.dirty && cache?.owner && math.token === ticket && cache.ticket === ticket) {
      sessionStorage.setItem('bazis.math.pending.' + cache.owner,
        JSON.stringify({state:math.state, revision:math.revision}));
    }
    sessionStorage.removeItem(mathKey);
  }
  function preserve() {
    if (!cache?.owner || cache.ticket !== ticket) return;
    if (cache.batch || cache.checks.length || Object.keys(cache.changed).length) {
      const {batch,checks,changed} = cache;
      const state = Object.fromEntries(Object.keys(changed).map(k => [k,cache.state[k]]));
      sessionStorage.setItem('bazis.pending.' + cache.owner,JSON.stringify({batch,checks,changed,state}));
    }
  }
  if (!ticket || !cache?.owner || cache.ticket !== ticket || !(cache.until > Date.now())) {
    try { preserve(); preserveMath(); } catch {}
    ticket = '';
    cache = null;
    try { sessionStorage.removeItem(sessionKey); sessionStorage.removeItem(cacheKey); } catch {}
  }
  let timer, writing, send, expiry;
  if (ticket) expiry = setTimeout(() => {
    window.sborkaStudy.suspend();
    location.reload();
  },cache.until-Date.now());
  const notify = text => {
    const node = document.querySelector('#study-state');
    if (node) node.textContent = text;
    const button = document.querySelector('.cab-entry');
    if (button) {
      button.title = text;
      button.dataset.sync = text.startsWith('Сохранено') ? 'ok' : 'wait';
    }
  };
  function persist() {
    try { sessionStorage.setItem(cacheKey,JSON.stringify(cache)); }
    catch { notify('Недостаточно места в браузере. Оставь вкладку открытой.'); }
  }
  function queue() {
    notify('Сохраняем…');
    persist();
    clearTimeout(timer);
    timer = setTimeout(flush,650);
  }
  const dirty = () => cache && (cache.batch || cache.checks.length || Object.keys(cache.changed).length);
  async function drain() {
    while (dirty() && ticket && send) {
      if (!cache.batch) {
        const slots = [], checks = [];
        const batch = crypto.randomUUID();
        const encoder = new TextEncoder();
        // Count UTF-8 bytes once per record, including the JSON separators.
        let remaining = 1200000 - encoder.encode(JSON.stringify({batch,slots,checks})).length;
        const append = (list,item) => {
          const cost = encoder.encode(JSON.stringify(item)).length + (list.length ? 1 : 0);
          if (cost > remaining) return false;
          list.push(item);
          remaining -= cost;
          return true;
        };
        for (const slot of Object.keys(cache.changed).slice(0,3)) {
          const [value,previous] = cache.state[slot];
          if (!append(slots,{slot,value,previous})) break;
        }
        for (const item of cache.checks.slice(0,80)) {
          if (!append(checks,item)) break;
        }
        if (!slots.length && !checks.length) throw Error('oversize');
        for (const {slot} of slots) delete cache.changed[slot];
        cache.checks.splice(0,checks.length);
        cache.batch = {batch,slots,checks};
        persist();
      }
      const {batch,slots} = cache.batch;
      const result = await send(ticket,cache.batch);
      if (!result) throw Error('expired');
      if (!cache || cache.batch?.batch !== batch) return false;
      if (result.duplicate) {
        const stored = await send(ticket,null);
        if (!stored || cache?.batch?.batch !== batch) return false;
        result.conflicts = slots.filter(s=>stored.state[s.slot]?.[1] !== batch).map(s=>s.slot);
      }
      for (const {slot} of slots) {
        if (result.conflicts.includes(slot)) cache.conflict = true;
        else cache.state[slot][1] = batch;
      }
      cache.batch = null;
      persist();
    }
    if (ticket) notify(cache.conflict ? 'Есть более новая версия на другом устройстве. Войди заново, чтобы открыть её.' : 'Сохранено');
    return true;
  }
  window.addEventListener('beforeunload',event=>{
    if(ticket && dirty()){event.preventDefault();event.returnValue=''}
  });
  function flush() {
    if (!ticket || !send) return Promise.resolve(!dirty());
    if (!writing) writing = drain().catch(error=>{
      notify(error.message==='expired' ? 'Сеанс истёк. Войди заново.' : 'Не сохранено. Проверь сеть и нажми «Обновить».');
      return false;
    }).finally(()=>{ writing = null; });
    return writing;
  }
  window.addEventListener('online',flush);
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) flush(); });
  const storage = {
    getItem(slot) { return ticket ? cache.state[slot]?.[0] ?? null : localStorage.getItem(slot); },
    setItem(slot,value) {
      if (!ticket) return localStorage.setItem(slot,value);
      if (slot.startsWith('draft:')) window.sborkaStudy.remember();
      if (this.getItem(slot) === value) return;
      cache.state[slot] = [value,cache.state[slot]?.[1] || null];
      cache.changed[slot] = true;
      queue();
    },
    removeItem(slot) {
      if (!ticket) return localStorage.removeItem(slot);
      this.setItem(slot,null);
    }
  };
  return {
    storage, flush,
    get active() { return Boolean(ticket); },
    connect(fn) { send = fn; if(ticket) flush(); },
    async login(value, active = () => true) {
      const initial = await send(value,null);
      if (!active()) return;
      if (!initial) throw Error('expired');
      const next = {ticket:value,until:Date.now()+7190000,state:initial.state,changed:{},checks:[],batch:null};
      if (!initial.owner) throw Error('expired');
      next.owner=initial.owner;
      const key='bazis.pending.'+initial.owner;
      const saved=JSON.parse(sessionStorage.getItem(key));
      if(saved){
        next.batch=saved.batch;next.checks=saved.checks;next.changed=saved.changed;
        for(const entry of saved.batch?.slots||[])next.state[entry.slot]=[entry.value,entry.previous];
        Object.assign(next.state,saved.state);
      }
      sessionStorage.setItem(cacheKey,JSON.stringify(next));
      sessionStorage.setItem(sessionKey,value);
      sessionStorage.removeItem(key);
    },
    suspend() { try { preserve(); } catch {} this.logout(); },
    logout() {
      clearTimeout(expiry);
      try { preserveMath(); } catch { sessionStorage.removeItem(mathKey); }
      ticket = ''; cache = null; clearTimeout(timer);
      sessionStorage.removeItem(sessionKey);
      sessionStorage.removeItem(cacheKey);
    },
    remember() {
      if (!ticket || !location.hash.startsWith('#/') || location.hash === '#/cabinet') return;
      storage.setItem('resume',JSON.stringify([location.hash,document.title.replace(/ – Сборка$/, '')]));
    },
    record(area,id,answer,correct) {
      if (!ticket || answer == null || String(answer).trim()==='') return;
      this.remember();
      cache.checks.push({activity:(area+':'+id).slice(0,190),answer:String(answer).slice(0,8000),correct:correct===null ? null : !!correct});
      queue();
    }
  };
})();

// Кабинет загружается независимо от каталога и гостевых тренажёров.
if (!guestMirror) import('./accounts/cabinet.mjs?v=2d1a32a8f426').catch(error => console.error('Кабинет недоступен', error));

const picker = document.querySelector('.site-picker');
if (picker) {
  if (guestMirror) picker.querySelector('a:last-child').href = 'https://gim5.github.io/axiom/?guest=1';
  document.addEventListener('click', event => {
    if (!picker.contains(event.target) || event.target.closest('a')) picker.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
}
