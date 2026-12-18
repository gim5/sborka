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
    [9,'Выполнение программы','Предскажи результат и выполни команды по шагам.','9/lessons/oge6','#94d5ff'],
    [10,'Оцифровка звука','Удвой частоту и сравни число отсчётов за 4 мс.','10/lessons/sound','#a8e7c2']
  ];
  const sub = title => crumb([['О проекте','#/about'],[title]]);
  function about(){
    return crumb([['О проекте']])+`<section class="project">
      <div class="intro"><div><h1>Сборка</h1><p>Информатика для 7–11 классов. Здесь можно разобрать тему вместе с учителем, проверить себя и наверстать пропущенный урок.</p></div><img src="class-art/keyboard.webp" alt=""></div>
      <h2>Попробуйте на уроке</h2><div class="examples">${examples.map(([grade,title,task,path,color])=>
        `<a href="#/class/${path}" style="--accent:${color}"><strong>${grade} класс ↗</strong><b>${title}</b><span>${task}</span></a>`).join('')}</div>
      <details><summary>Ученику</summary><p>Выбери класс и тему, открой «Уроки». Сначала запиши свой ответ в тетрадь. Затем проверь его на сайте. Если ответ неверный, прочитай подсказку и попробуй ещё раз.</p></details>
      <details><summary>Учителю</summary><p>Откройте пример на доске. Попросите класс записать прогноз и объяснить его в парах. Измените один параметр, сравните результаты и предложите похожее задание без подсказки.</p><p>Для самостоятельной работы подойдёт <a href="#/class/9/lessons/oge6-final">проверка по алгоритмам</a>, для закрепления темы звука – <a href="#/ege/sound">задача о передаче файла</a>.</p><a href="#/about/results">Сводка анкет</a></details>
      <details><summary>Как «Сборку» используют в гимназии</summary><p>С начала ноября 2026 года со «Сборкой» работают все классы с 7-го по 11-й. В 7-х и 8-х классах материалы используют и другие учителя информатики. Ссылки на уроки и домашние задания ученики получают через MAX.</p><p>По наблюдениям автора, ученики охотнее разбирают новые темы и лучше усваивают материал. Готовые модели позволяют проводить уроки без отдельной презентации.</p></details>
      <details><summary>Автор проекта</summary><p>Серов Максим Денисович<br>Учитель МБОУ г. Мурманска «Гимназия №5»</p></details>
      <div class="actions"><a class="action" href="#/about/survey">Оставить отзыв</a><a href="#/about/sources">Источники и безопасность</a></div>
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
    <h2>Обратная связь</h2><p>Анкета создаёт файл на вашем устройстве. Сайт не отправляет ответы учителю. Передавайте файл только согласованным способом. Сервис передачи может показать имя отправителя. Для анонимного опроса используйте бумажный бланк без подписи.</p>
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
    ['/about',{title:'О проекте',page:about}],
    ['/about/sources',{title:'Источники и безопасность',page:sources}],
    ['/about/survey',{title:'Анкета',page:survey,mount:mountSurvey}],
    ['/about/results',{title:'Сводка анкет',page:results,mount:mountResults}]
  ]);
})();
