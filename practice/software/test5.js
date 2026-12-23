const base = 'https://nvcthqzzmmsibgxtydyk.supabase.co/rest/v1/';
const apikey = 'sb_publishable_J-S1OvN7j77lGQmT-cC76w_7koB7SQA';
const panel = document.querySelector('section');
const message = document.querySelector('#message');
const key = 'software5-v1';
let state = JSON.parse(sessionStorage.getItem(key) || '{}');

function add(parent, tag, text, click) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (click) node.onclick = click;
  parent.append(node);
  return node;
}

async function send(finish) {
  panel.inert = true;
  message.textContent = finish ? 'Проверяем работу…' : 'Загружаем задания…';
  try {
    const response = await fetch(base + 'rpc/' + (finish ? 'finish_software5' : 'start_software5'), {
      method: 'POST', headers: {apikey, 'Content-Type':'application/json'},
      body: JSON.stringify(finish ? {ticket:state.token, answers:state.answers} : {}),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw Error();
    const data = await response.json();
    state = finish ? {result:data} : {...data, answers:{}, index:0, started:Date.now()};
    render();
  } catch {
    message.textContent = 'Нет связи с сервером. Проверь интернет и повтори отправку.';
  } finally {
    panel.inert = false;
  }
}

function complete(q) {
  const value = state.answers[q.id];
  if (q.type === 'single') return !!value;
  if (q.type === 'multiple') return value?.length === 2;
  return Object.values(value || {}).filter(Boolean).length === q.options.length;
}

function render() {
  sessionStorage.setItem(key, JSON.stringify(state));
  panel.replaceChildren();
  message.textContent = '';
  window.scrollTo(0,0);
  const {questions, index, answers, result} = state;
  if (result) {
    add(panel,'output','Оценка «' + result.grade + '»');
    add(panel,'p','Баллы — ' + result.score + ' из 10');
    add(panel,'a','Вернуться в 7 класс').href = '../../#/class/7';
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
  const nav = add(panel,'nav','');
  questions.forEach((q,i)=>{
    const button = add(nav,'button',i+1,()=>go(i));
    if (i===index) button.setAttribute('aria-current','step');
  });
  const status = add(panel,'p','');
  function save() {
    questions.forEach((q,i)=>nav.children[i].classList.toggle('done',!!complete(q)));
    status.textContent = 'Заполнено заданий — ' + questions.filter(complete).length + ' из 10';
    sessionStorage.setItem(key,JSON.stringify(state));
  }
  save();
  const q = questions[index];
  add(panel,'h2',q.prompt);
  if (q.root) add(panel,'strong',q.root);
  if (['single','multiple'].includes(q.type)) {
    const multi = q.type==='multiple';
    if (multi) add(panel,'p','Выбери ровно два ответа.');
    for (const opt of q.options) {
      const label = add(panel,'label',opt.text);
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
    add(panel,'p','Используй каждый вариант один раз.');
    const order=q.type==='ordering';
    const items=q.items || q.options.map((_,i)=>({id:i,text:'Шаг '+(i+1)}));
    const value=answers[q.id] ||= order?[]:{};
    const selects=items.map(item=>{
      const select=add(add(panel,'label',item.text),'select','');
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
  const footer=add(panel,'footer','');
  add(footer,'button','Назад',()=>go(index-1)).disabled=index===0;
  if (index<9) add(footer,'button','Далее →',()=>go(index+1)).className='primary';
  else add(footer,'button','Сдать тест',()=>{
    const missing=questions.flatMap((item,i)=>complete(item)?[]:[i+1]);
    const warning=missing.length?'Не заполнены задания № '+missing.join(', ')+'. Они принесут 0 баллов. ':'';
    if (confirm(warning+'Сдать работу? Изменить ответы после сдачи нельзя.')) send(true);
  }).className='primary';
}
render();
