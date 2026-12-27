const softwareTest = (() => {
  const route = '/class/7/test/5';
  const title = 'Тест №5';
  const key = 'software5-v1';
  let state, panel, message, busy = false;

  function page() {
    return crumb([['7 класс', '#/class/7'], ['Программы и данные'], [title]]) + `
      <div class="bank-page bank-overview software-test">
        <h1>Программное обеспечение компьютера</h1>
        <article class="exercise-card">
          <div class="test5-title">${icon('questions')} Тест №5</div>
          <div data-test5-body></div>
          <div data-test5-alert role="alert"></div>
        </article>
      </div>`;
  }

  function saveAttempt() {
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
  }

  function mount(main) {
    panel = main.querySelector('[data-test5-body]');
    message = main.querySelector('[data-test5-alert]');
    if (!state) {
      try { state = JSON.parse(sessionStorage.getItem(key)) || {}; } catch { state = {}; }
    }
    panel.inert = busy;
    panel.setAttribute('aria-busy', String(busy));
    render();
    if (busy) message.textContent = 'Ждём ответ сервера…';
  }

  const base = 'https://nvcthqzzmmsibgxtydyk.supabase.co/rest/v1/';
  const apikey = 'sb_publishable_J-S1OvN7j77lGQmT-cC76w_7koB7SQA';

  function add(parent, tag, text, click) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (click) node.onclick = click;
    parent.append(node);
    return node;
  }

  async function request(finish, fallback) {
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), fallback ? 15000 : 7000);
    const op = finish ? 'finish' : 'start';
    const args = finish ? {ticket:state.token, answers:state.answers} : {};
    const url = fallback ? new URL('/functions/v1/software5',base) : base+'rpc/'+op+'_software5';
    try {
      const response = await fetch(url,{
        method:'POST', signal:controller.signal,
        headers:fallback ? {'Content-Type':'text/plain'} : {apikey,'Content-Type':'application/json'},
        body:JSON.stringify(fallback ? {op,...args} : args)
      });
      if (!response.ok) throw new Error('HTTP '+response.status);
      const data=await response.json();
      if (finish ? !Number.isInteger(data?.score) || !Number.isInteger(data?.grade)
                 : !data?.token || data.questions?.length!==10) throw new Error('Invalid response');
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async function send(finish) {
    if (busy) return;
    busy = true;
    panel.inert = true;
    panel.setAttribute('aria-busy','true');
    message.textContent = finish ? 'Проверяем работу…' : 'Загружаем задания…';
    let data;
    try {
      try {
        data = await request(finish,false);
      } catch {
        message.textContent = 'Пробуем резервное подключение…';
        data = await request(finish,true);
      }
    } catch (error) {
      const reason = error.message?.startsWith('HTTP') ? ' ('+error.message+')' : '';
      message.textContent = (finish ? 'Не удалось проверить работу' : 'Не удалось загрузить задания') +
        reason + '. Попробуй другую сеть и повтори попытку.' +
        (state.questions ? ' Твои ответы сохранены в этой вкладке.' : '');
      return;
    } finally {
      busy = false;
      panel.inert = false;
      panel.setAttribute('aria-busy','false');
    }
    state = finish ? {result:data} : {...data, answers:{}, index:0, started:Date.now()};
    render();
  }

  function complete(q) {
    const value = state.answers[q.id];
    if (q.type === 'single') return !!value;
    if (q.type === 'multiple') return value?.length === 2;
    return Object.values(value || {}).filter(Boolean).length === q.options.length;
  }

  function render() {
    saveAttempt();
    if (!panel.isConnected) return;
    panel.replaceChildren();
    message.textContent = '';
    panel.classList.remove('test5-active');
    if (window.scrollY > 0) window.scrollTo(0,0);
    const {questions, index, answers, result} = state;
    if (result) {
      add(panel,'output','Оценка «' + result.grade + '»');
      add(panel,'p','Баллы — ' + result.score + ' из 10');
      const actions = add(panel,'div','');
      actions.className='test5-result';
      add(actions,'button','Пройти заново',()=>send(false)).className='primary';
      const back = add(actions,'a','Вернуться в 7 класс');
      back.href = '#/class/7';
      back.className = 'return';
      return;
    }
    if (!questions || Date.now()-state.started >= 86400000) {
      if (questions) add(panel,'p','Срок попытки истёк.');
      add(panel,'p','10 заданий. За каждый полностью верный ответ ты получишь 1 балл. Можно вернуться к любому вопросу до сдачи работы.');
      add(panel,'p','После сдачи ты увидишь баллы и оценку.');
      add(panel,'button','Начать тест',()=>send(false)).className='primary';
      return;
    }
    function go(i) {
      state.index = i;
      render();
    }
    panel.classList.add('test5-active');
    const task = add(panel,'section','');
    task.className='exercise-card test5-task';
    const side = add(panel,'aside','');
    side.className='exercise-card test5-side';
    const status = add(side,'p','');
    status.className='test5-status';
    const progress = add(side,'progress','');
    progress.max=questions.length;
    progress.setAttribute('aria-label','Заполнено заданий');
    const nav = add(side,'nav','');
    nav.className='exercise-index bank-index';
    nav.setAttribute('aria-label','Задания теста');
    questions.forEach((q,i)=>{
      const button = add(nav,'button',i+1,()=>go(i));
      button.className='exercise-step';
      if (i===index) button.setAttribute('aria-current','step');
    });
    function save() {
      questions.forEach((q,i)=>{
        const step = nav.children[i];
        const done = !!complete(q);
        const value = answers[q.id];
        const partial = !done && !!value && Object.values(value).some(Boolean);
        step.classList.toggle('done',done);
        step.classList.toggle('partial',partial);
        step.setAttribute('aria-label', 'Задание ' + (i+1) + ', ' +
          (done ? 'заполнено' : partial ? 'заполнено частично' : 'без ответа'));
      });
      progress.value=questions.filter(complete).length;
      status.textContent = 'Заполнено ' + progress.value + ' из ' + questions.length;
      saveAttempt();
    }
    save();
    const q = questions[index];
    const heading=add(task,'h2',q.prompt);
    heading.tabIndex=-1;
    if (document.activeElement===document.body) heading.focus({preventScroll:true});
    if (q.root) add(task,'strong',q.root);
    if (['single','multiple'].includes(q.type)) {
      const multi = q.type==='multiple';
      if (multi) add(task,'p','Выбери ровно два ответа.');
      for (const opt of q.options) {
        const label = add(task,'label',opt.text);
        const input = document.createElement('input');
        label.prepend(input);
        input.name='choice';
        input.type=multi?'checkbox':'radio';
        input.checked=!!answers[q.id]?.includes(opt.id);
        input.onchange=()=>{
          if (multi) {
            const selected = answers[q.id] || [];
            if (input.checked && selected.length===2) {
              input.checked=false;
              message.textContent='Чтобы изменить выбор, сначала сними одну отметку.';
              return;
            }
            answers[q.id]=input.checked?[...selected,opt.id].sort():selected.filter(id=>id!==opt.id);
          } else answers[q.id]=opt.id;
          message.textContent='';
          save();
        };
      }
    } else {
      add(task,'p','Используй каждый вариант один раз.');
      const order=q.type==='ordering';
      const items=q.items || q.options.map((_,i)=>({id:i,text:'Шаг '+(i+1)}));
      const value=answers[q.id] ||= order?[]:{};
      const selects=items.map(item=>{
        const row=add(task,'label','');
        row.className='test5-pair';
        add(row,'span',item.text);
        const select=add(row,'select','');
        select.add(new Option('Выбери вариант',''));
        for (const opt of q.options) select.add(new Option(opt.text,opt.id));
        select.value=value[item.id] || '';
        select.onchange=()=>{
          if (select.value) value[item.id]=select.value;
          else delete value[item.id];
          refresh();
          save();
        };
        return select;
      });
      function refresh() {
        for (const select of selects) for (const opt of select.options)
          opt.disabled=!!opt.value && !opt.selected && Object.values(value).includes(opt.value);
      }
      refresh();
    }
    const footer=add(task,'div','');
    footer.className='test5-actions';
    add(footer,'button','Назад',()=>go(index-1)).disabled=index===0;
    if (index<9) add(footer,'button','Далее →',()=>go(index+1)).className='primary';
    else add(footer,'button','Сдать тест',()=>{
      const missing=questions.flatMap((item,i)=>complete(item)?[]:[i+1]);
      const warning=missing.length?'Не заполнены задания № '+missing.join(', ')+'. Они принесут 0 баллов. ':'';
      confirmStudyChange(warning+'После сдачи изменить ответы будет нельзя. Сдать работу?', 'Сдать тест', () => send(true));
    }).className='primary';
    add(side,'button','Начать заново',()=>{
      confirmStudyChange('Начать новый вариант и удалить ответы текущей попытки?', 'Начать заново', () => send(false));
    }).className='test5-reset';
  }

  return {route, title, page, mount};
})();
