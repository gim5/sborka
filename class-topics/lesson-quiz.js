function mountLessonQuiz(root, theory, practice) {
  const buttons = [...root.querySelectorAll('.sl-numbers button')];
  const box = root.querySelector('[data-quiz]');
  const solved = new Set();
  const hub = window.sborkaStudy;
  const slot = 'quiz:'+location.hash.split('?')[0];
  const saved = hub?.active && JSON.parse(hub.storage.getItem(slot));
  let score = Number(saved?.score)||0;
  const cards = buttons.map((_,i)=>{
    const isTheory = i<theory.length;
    const [q,figure,data,key,hint,why] = isTheory?theory[i]:practice[i-theory.length];
    const many = isTheory && key.length>1;
    const form = document.createElement('form');
    form.innerHTML = `${isTheory?'':'<p class="sl-paper">Задачи из практики решай в тетради. На сайте введи только ответ.</p>'}
      <h3>${q}</h3>
      ${figure ? `<div class="sl-grid">${figure}<div>` : ''}
      ${isTheory?`<p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>
        ${data.map((opt,j)=>`<label class="sl-option"><input type="${many?'checkbox':'radio'}" name="answer" value="${j}">${opt}</label>`).join('')}`:
        `<p><label>Ответ <input inputmode="decimal" autocomplete="off"> ${key}</label></p>`}
      <p role="status"></p><button>Проверить</button>
      ${figure ? '</div></div>' : ''}`;
    const msg = form.querySelector('p[role]');
    let first = true;
    form.onsubmit = e=>{
      e.preventDefault();
      if(solved.has(i)) {
        if(solved.size===buttons.length) return show(buttons.length);
        let next = (i+1)%buttons.length;
        while(solved.has(next)) next = (next+1)%buttons.length;
        return show(next);
      }
      let ok;
      if(isTheory) {
        const values = [...form.querySelectorAll(':checked')].map(b=>Number(b.value));
        if(!values.length) { msg.textContent='Выбери ответ.'; return; }
        ok = values.length===key.length && values.every(v=>key.includes(v));
      } else {
        const value = form.querySelector('input').value.replace(/\s/g,'').replace(',','.');
        if(!/^\d+(\.\d+)?$/.test(value)) { msg.textContent='Введи число без единиц измерения.'; return; }
        ok = Number(value)===data;
      }
      window.sborkaStudy?.record('quiz',location.hash.split('?')[0]+':'+(i+1),isTheory?[...form.querySelectorAll(':checked')].map(b=>Number(b.value)+1).join(', '):form.querySelector('input').value,ok);
      if(!ok) { first=false; msg.textContent='Попробуй ещё раз. '+hint; return; }
      solved.add(i);
      if(first) score++;
      if (hub?.active) hub.storage.setItem(slot,JSON.stringify({solved:[...solved],score}));
      form.querySelectorAll('input').forEach(field=>field.disabled=true);
      msg.textContent='Верно! '+why;
      buttons[i].classList.add('sl-done');
      buttons[i].setAttribute('aria-description','Решено');
      form.querySelector('button').textContent=solved.size===buttons.length?'Итог':'Дальше';
      form.querySelector('button').focus();
    };
    if (saved?.solved?.includes(i)) {
      solved.add(i);
      buttons[i].classList.add('sl-done');
      form.querySelectorAll('input').forEach(field=>field.disabled=true);
      msg.textContent='Решено';
      form.querySelector('button').textContent='Дальше';
    }
    return form;
  });
  function show(i) {
    buttons.forEach((b,j)=>{
      if(i===j) b.setAttribute('aria-current','step');
      else b.removeAttribute('aria-current');
    });
    if(i===cards.length) {
      box.innerHTML=`<h3>Проверка завершена</h3><p>С первой попытки – ${score} из ${cards.length}</p><button>Пройти ещё раз</button>`;
      box.querySelector('button').onclick=()=>{
        buttons.forEach(b=>{b.classList.remove('sl-done'); b.removeAttribute('aria-description');});
        if (hub?.active) hub.storage.removeItem(slot);
        mountLessonQuiz(root, theory, practice);
      };
    } else {
      box.replaceChildren(cards[i]);
      if(solved.size===cards.length) cards[i].querySelector('button').textContent='Итог';
    }
    if(!box.closest('[hidden]')) {
      const heading = box.querySelector('h3');
      heading.tabIndex=-1;
      heading.focus({preventScroll:true});
      root.querySelector('.sl-picker').scrollIntoView({block:'start'});
    }
  }
  buttons.forEach((b,i)=>b.onclick=()=>show(i));
  show(0);
}
