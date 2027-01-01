const sieveLesson = (() => {
  const routes = ['/class/11/lessons/sieve', '/class/11/lessons/sieve-41'];
  const title = 'Простые числа и решето Эратосфена';
  const work = 'Практическая работа';
  const practiceTitle = 'Поиск простых чисел';
  const link = i => `<a class="sv-link" href="#${routes[i]}">${i ? work : 'К уроку'} →</a>`;
  function card() {
    return `<div class="sv-entry"><a class="sl-card" href="#${routes[0]}">
      <svg class="sl-logo" viewBox="0 0 84 84" aria-hidden="true">
      ${Array.from({length:9},(_,i)=>`<rect x="${i%3*27+3}" y="${Math.floor(i/3)*27+3}" width="23" height="23" rx="6" fill="${[2,3,5,7].includes(i+1)?'#8ee2cb':'#514762'}"/>`).join('')}
      </svg><strong>${title}</strong>${icon('arrow')}</a>
      <a class="sl-card" href="#${routes[1]}">
        <svg class="sl-logo" viewBox="0 0 84 84" aria-hidden="true">
          <defs>
            <linearGradient id="sv-rim" x2="0" y2="1">
              <stop stop-color="#ffe4a3"/><stop offset=".23" stop-color="#ffac29"/><stop offset="1" stop-color="#ed560a"/>
            </linearGradient>
            <radialGradient id="sv-glass" cx=".35" cy=".2" r=".8">
              <stop stop-color="#edfff8"/><stop offset=".55" stop-color="#8ee6cd"/><stop offset="1" stop-color="#30ac9a"/>
            </radialGradient>
          </defs>
          <g stroke-linecap="round">
            <path d="M50 50L71 71" stroke="#ad390e" stroke-width="16"/>
            <path d="M50 48L71 69" stroke="url(#sv-rim)" stroke-width="14"/>
            <path d="M58 52L72 66" stroke="#ffda87" stroke-width="3"/>
            <circle cx="34" cy="36" r="29" fill="#b53e0d"/>
            <circle cx="34" cy="33" r="29" fill="url(#sv-rim)"/>
            <circle cx="34" cy="33" r="21" fill="url(#sv-glass)" stroke="#c95d18" stroke-width="2"/>
            <path d="M16 19Q23 10 34 9" fill="none" stroke="#fff4cc" stroke-width="3"/>
            <path d="M26 25H42L32 43" fill="none" stroke="#173f46" stroke-width="6" stroke-linejoin="round"/>
          </g>
        </svg>
        <span style="display:grid;gap:5px;min-width:0">
          <small style="color:#ffcb98;font-weight:600">${work}</small>
          <strong>${practiceTitle}</strong>
        </span>${icon('arrow')}
      </a></div>`;
  }
  const tabs = ['Делители','От 2 до N','Решето','Код решета','От L до R','Границы'];
  const practical = [1,3,5];
  const questions = {
    1: 'Запиши, почему при N = 2 программа должна напечатать 2. Что изменится, если убрать + 1 у правой границы range?',
    3: 'Запиши, на каком шаге решета вычёркивается 49. Что случится, если заменить условие k² ≤ N на k² < N при N = 49?',
    5: 'Объясни разницу между результатами для [1, 1] и [2, 2].'
  };
  function page(route) {
    const lab = route===routes[1];
    const heading = lab ? work+' «'+practiceTitle+'»' : title;
    return {title:heading,html:
      `<section class="sv" data-lesson><h1><a class="ui-button secondary icon-only" aria-label="К урокам Python" href="#/class/11/lessons/python">←</a> ${heading}</h1>
      <div class="ui-caption" data-position></div>
      <div class="sv-bar">${lab?'':tabs.map((t,i)=>`<button data-tab="${i}"><small>${practical.includes(i)?'Практика':'Теория'}</small>${t}</button>`).join('')}
      ${link(lab?0:1)}<button data-reset title="Сбросить текущий раздел" aria-label="Сбросить текущий раздел">↻</button></div>
      <div class="sv-body"></div></section>`};
  }
  const lists = (l,r) => {
    const result=[];
    for(let x=Math.max(2,l);x<=r;x++){
      let d=2;
      while(d*d<=x && x%d) d++;
      if(d*d>x) result.push(x);
    }
    return result;
  };
  const button = (id,text) => `<button data-action="${id}">${text}</button>`;
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const note = text => `<aside><b>В тетрадь</b>　${text}</aside>`;
  const code = text => `<pre>${escape(text)}</pre>`;
  const prime = `from math import isqrt

def isPrime(x):
    if x < 2:
        return False
    for d in range(2, isqrt(x) + 1):
        if x % d == 0:
            return False
    return True`;
  const sieve = `from math import isqrt

def sieve(n):
    A = [True] * (n + 1)
    A[0] = A[1] = False
    for k in range(2, isqrt(n) + 1):
        if A[k]:
            for i in range(k*k, n+1, k):
                A[i] = False
    return A`;
  const jobs = {
    1: ['Все простые до N','Функция isPrime уже написана. Перебери числа от 2 до N включительно. Печатай число, только если функция вернула True.',
      prime+'\n\nN = int(input())\n', ['12','1','2','25','29','49']],
    3: ['Вычеркни кратные','Допиши внутренний цикл решета. Выведи все числа от 2 до N, для которых сохранилась отметка True.',
      'from math import isqrt\nN = int(input())\nA = [True] * (N + 1)\nA[0] = A[1] = False\nfor k in range(2, isqrt(N) + 1):\n    if A[k]:\n        pass\n', ['20','1','2','9','47','49','121']],
    5: ['Простые на отрезке','Введены L и R через пробел, 1 ≤ L ≤ R ≤ 10 000. Примени решето и выведи простые числа на отрезке [L, R]. Если их нет, оставь вывод пустым.',
      sieve+'\n\nL, R = map(int, input().split())\n', ['40 50','1 1','2 2','14 16','11 19','49 49','100 127']]
  };
  function mount(main,route) {
    const lab=route===routes[1], key='sborka.sieve.v1.'+(lab?'41':'lesson');
    const root=main.querySelector('.sv'), body=root.querySelector('.sv-body');
    const get=s=>root.querySelector(s);
    let data={}, stop, version=0;
    try { data=JSON.parse((window.sborkaStudy?.storage ?? localStorage).getItem(key)) || {}; } catch {}
    function save(){try {(window.sborkaStudy?.storage ?? localStorage).setItem(key,JSON.stringify(data));} catch {}}
    const field=(id,initial,caption,rows=9)=>`<textarea spellcheck="false" aria-label="${caption}" rows="${rows}" data-id="${id}">${escape(data[id]??initial)}</textarea>`;
    function editor(id,starter,input,caption) {
      return `<section class="sv-editor"><b>${caption}</b>${field('src'+id,starter,caption)}
        <div class="sv-tools"><label>Ввод <input data-id="in${id}" value="${input}" size="8"></label>
        ${button('run'+id,'Запустить')}${lab?'':button('test'+id,'Проверить')}</div>
        <pre role="status" id="out${id}">Вывод</pre></section>`;
    }
    function task(i) {
      const [heading,text,starter,tests]=jobs[i];
      const range=tests[0].split(' ').map(Number);
      return `<div class="sv-pair"><section><h2>${heading}</h2><p>${text}</p>
        ${i===5?'':'<p>Ввод – одно целое число N от 1 до 10 000.</p>'}
        <p>Порядок возрастающий. Разделяй числа пробелами или переносами строк.</p>
        <h3>Пример ввода</h3>${code(tests[0])}<h3>Вывод</h3>${code(lists(range.length===1?2:range[0],range.at(-1)).join(' '))}
        <p>Проверка сравнивает вывод программы. Выбор алгоритма объясни устно.</p>
        ${note(questions[i])}</section>
        ${editor(i,starter,tests[0],'Python')}</div>`;
    }
    function divisors(){
      const x=data.x??49;
      let d=2, factors=[];
      while(d*d<=x){factors.push(d); if(x%d===0) break; d++;}
      return `<div class="sv-pair"><section><h2>Когда можно остановиться?</h2>
      <p>Простое число имеет ровно два натуральных делителя – единицу и само число. У единицы только один делитель.</p>
      <p>Делители образуют пары. Если оба множителя больше √x, их произведение больше x. Значит, у составного числа найдётся делитель от 2 до √x включительно.</p>
      <div class="sv-tools">${[1,2,29,35,49].map(v=>button('x'+v,v)).join('')}</div>
      <p>Проверяем <b>${x}</b></p><div class="sv-tools">${factors.map(v=>`<span class="${x%v?'':'hit'}">${v}</span>`).join('')}</div>
      <p>${x===1?'Единица не является ни простым, ни составным числом.':d*d<=x?`${x} = ${d} · ${x/d}. Делитель найден, проверку прекращаем.`:'Делителей в этом диапазоне нет. Число простое.'}</p></section>
      <section>${code(prime)}<p>isqrt(x) – целая часть квадратного корня. Верхняя граница range не входит в перебор, поэтому добавляем 1.</p>
      <p>Чтобы найти все простые до N, вызывай isPrime для каждого числа из <code>range(2, N + 1)</code>. При N = 5 проверим 2, 3, 4, 5 и пропустим при выводе только 4.</p></section></div>
      ${note('Чтобы проверить x ≥ 2, достаточно проверить делители d, для которых 2 ≤ d и d² ≤ x.')}`;
    }
    function demo(){
      const n=data.n??50, step=data.step??0;
      const bases=lists(2,Math.floor(Math.sqrt(n))), crossed=new Set(), fresh=[];
      for(const p of bases.slice(0,step)){
        for(let i=p*p;i<=n;i+=p){
          if(!crossed.has(i) && p===bases[step-1]) fresh.push(i);
          crossed.add(i);
        }
      }
      const k=bases[step], last=bases[step-1];
      return `<div class="sv-pair"><section><div class="sv-tools"><b>N = ${n}</b>${[16,30,50,100].map(v=>button('n'+v,v)).join('')}</div>
      <div class="sv-board">${Array.from({length:n},(_,i)=>i+1).map(i=>
        `<span class="${i===1?'off':fresh.includes(i)?'fresh':crossed.has(i)?'off':i===k?'focus':!k||i<k?'hit':''}">${i}</span>`).join('')}</div>
      <p>Зелёные – простые, зачёркнутые – исключены. В рамке следующий делитель.</p></section>
      <section><h2>Вычёркиваем сразу группу</h2>
      <p>Индекс в списке A совпадает с числом. Для индексов от 0 до N нужно N + 1 мест. Сначала исключаем 0 и 1.</p>
      ${last?`<p>Для k = ${last} впервые вычеркнули <b>${fresh.join(', ')}</b>.</p>`:''}
      ${k?`<p>Берём k = ${k}. Начинаем с ${k}² = ${k*k}. ${k===2?'Само число 2 оставляем.':`Например, ${2*k} уже вычеркнули на шаге 2. У каждого меньшего кратного, кроме самого k, есть меньший простой делитель.`}</p>
      ${code('for i in range('+k*k+', '+(n+1)+', '+k+'):\n    A[i] = False')}`:
      `<p>Готово. Следующий простой делитель в квадрате больше ${n}. Все составные уже исключены.</p><b>Осталось простых чисел – ${n-1-crossed.size}</b>`}
      <div class="sv-tools">${step?button('back','Назад'):''}${k?button('forward','Вычеркнуть кратные '+k):''}${button('again','Сначала')}</div></section></div>
      ${note('Для каждого оставшегося k, пока k² ≤ N, вычёркиваем k², k² + k, k² + 2k и так далее до N включительно.')}`;
    }
    function interval(){
      const [l,r]=data.interval??[40,50], result=lists(l,r);
      return `<div class="sv-pair"><section><h2>Где начинать решето?</h2>
      <p>Для отрезка [40, 50] нужен делитель 7, хотя он меньше 40. Если начать вычёркивание с 40, число 49 останется в списке.</p>
      <p>Строим решето от 2 до R. Только при выводе ограничиваем перебор числами от L до R.</p>
      <div class="sv-tools">${[[40,50],[1,7],[14,16],[17,17]].map(([a,b])=>button('r'+a+'-'+b,'['+a+', '+b+']')).join('')}</div>
      <div class="sv-tools">${Array.from({length:r-l+1},(_,i)=>`<span class="${result.includes(l+i)?'hit':'off'}">${l+i}</span>`).join('')}</div>
      <p>Вывод　${result.join(' ')||'Пусто – простых чисел нет'}</p></section>
      <section>${code(sieve)}${code('A = sieve('+r+')\nP = [i for i in range('+l+', '+(r+1)+') if A[i]]\nprint(*P)')}</section></div>
      ${note('Обе границы входят в отрезок. В range укажи L и R + 1. Для поиска от 2 до N подставь L = 2 и R = N.')}`;
    }
    const sizes=[10,20,50,100,200,500];
    function labPage(){
      return `<h2>1) Два способа поиска</h2>
      <p>Напиши две программы, которые находят все простые числа от 1 до N включительно. Ввод – одно натуральное N. Для N = 10 обе программы должны найти 2, 3, 5, 7.</p>
      <div class="sv-pair">${editor('a','','10','а) Проверка каждого числа на простоту')}${editor('b','','10','б) Решето Эратосфена')}</div>
      <h2>2) Сравнение числа шагов</h2>
      <p>Добавь счётчик в каждую программу и выведи его отдельно. В первой считай каждую проверку делимости, во второй – каждый проход внутреннего цикла вычёркивания, включая повторные отметки. Обнуляй счётчик перед каждым запуском.</p>
      <p>Для каждого N из таблицы запусти обе программы с одинаковым вводом, сравни найденные числа и внеси значения счётчиков. Вместо шагов можно измерять время работы без ввода и вывода. Используй одну меру для обеих программ. Один шаг перебора и один шаг решета могут занимать разное время.</p>
      <label>Сравнить <select data-id="unit"><option>Шаги</option><option>Время, мс</option></select></label>
      <div class="sv-pair"><table><thead><tr><th>N</th><th>Перебор</th><th>Решето</th></tr></thead><tbody>
      ${sizes.map(n=>`<tr><th>${n}</th>${['a','b'].map(j=>`<td><input data-val="${j+n}" inputmode="decimal" aria-label="${j==='a'?'Перебор':'Решето'}, N = ${n}"></td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="sv-plot"></div></div>
      <label>Ответ – как меняются результаты при увеличении N?${field('compare','','Ответ к заданию 2',3)}</label>
      <h2>3) Сложность алгоритмов</h2>
      <p>Сделай выводы о сложности обоих алгоритмов. Посмотри, во сколько раз выросло число шагов или время при переходе от N = 100 к N = 200. Какой из них требует дополнительной памяти? Обоснуй ответ устройством циклов и результатами измерений.</p>
      <label>Ответ${field('conclusion','','Ответ к заданию 3',4)}</label>`;
    }
    function measurements(){
      const unit=get('select').selectedIndex;
      root.querySelectorAll('[data-val]').forEach(el=>{
        el.dataset.id='measure'+unit+el.dataset.val;
        el.value=data[el.dataset.id]??'';
      });
      plot();
    }
    function plot(){
      const table=[...root.querySelectorAll('[data-val]')];
      const unit=get('select').selectedIndex;
      let error=false;
      const rows=sizes.map((n,i)=>[n,...table.slice(2*i,2*i+2).map(el=>{
        const s=el.value.trim().replace(',','.');
        const bad=!!s && (!/^\d+(\.\d+)?$/.test(s)|| !Number.isFinite(+s)||(!unit&&!Number.isSafeInteger(+s)));
        el.setAttribute('aria-invalid',bad);
        if(bad) error=true;
        return s && !bad ? Number(s) : null;
      })]).filter(row=>!row.includes(null));
      const plot=get('.sv-plot');
      if(error || rows.length<2){
        plot.textContent=error?'Для шагов введи целые неотрицательные числа, для времени – неотрицательные значения в миллисекундах.':'Ответ – график появится, когда заполнишь хотя бы две строки таблицы.';
        return;
      }
      const top=Math.max(...rows.flatMap(row=>row.slice(1)))||1;
      const width=rows.at(-1)[0];
      plot.innerHTML=`<b>${unit?'Время, мс':'Число шагов'}</b>
      <svg viewBox="0 0 450 250" role="img" aria-label="График зависимости результатов от N">
      <path d="M75 15V215H430" stroke="currentColor" fill="none"/>
      ${[0,.5,1].map(t=>`<text x="69" y="${220-t*190}" text-anchor="end">${Number((top*t).toPrecision(4)).toLocaleString('ru-RU',{maximumSignificantDigits:4})}</text><text x="${75+330*t}" y="237" text-anchor="middle">${width*t}</text>`).join('')}
      <text x="428" y="237">N</text>
      ${[1,2].map(j=>{
        const pts=rows.map(row=>[75+330*row[0]/width,215-190*(row[j]/top)]);
        return `<g stroke="${j===1?'#ffc280':'#8de6d1'}"><polyline points="${pts.join(' ')}" fill="none" stroke-width="3" stroke-dasharray="${j===1?'none':'6 4'}"/>${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`;
      }).join('')}</svg><div class="sv-tools"><b>Перебор</b><b>Решето</b></div>`;
    }
    function cancel(){
      version++; stop?.(); stop=null;
      for(const button of root.querySelectorAll('[data-running]')){
        button.removeAttribute('data-running');
        button.textContent='Запустить';
        const test=button.parentElement.querySelector('[data-action^="test"]');
        if(test)test.disabled=false;
      }
    }
    function draw(){
      cancel();
      const i=data.tab??0;
      if(!lab) root.querySelector('[data-position]').textContent=(i+1)+' из '+tabs.length;
      root.querySelectorAll('[data-tab]').forEach((el,j)=>{
        el.setAttribute('aria-pressed',j===i);
        el.classList.toggle('solved',!!data['done'+j]);
      });
      body.innerHTML=lab?labPage():practical.includes(i)?task(i):[divisors,null,demo,null,interval][i]();
      body.querySelectorAll('[data-id]').forEach(el=>{if(data[el.dataset.id]!==undefined) el.value=data[el.dataset.id];});
      if(lab) measurements();
      body.querySelectorAll('.sv-editor textarea').forEach(el=>{
        lessonUI.editor(el,el.closest('.sv-editor').querySelector('[data-action^="run"]'));
      });
    }
    async function run(id,test){
      cancel();
      const token=version;
      const source=get('[data-id=src'+id+']').value;
      const out=get('#out'+id);
      if(!source.trim()){out.textContent='Введи программу.';return;}
      const runButton=get('[data-action="run'+id+'"]');
      runButton.dataset.running='';
      runButton.textContent='Остановить';
      const check=get('[data-action="test'+id+'"]');
      if(check)check.disabled=true;
      const tests=test?jobs[id][3]:[get('[data-id=in'+id+']').value];
      out.textContent='Загрузка Python…';
      try {
        const {execute}=await import('../trainers/python/runner.js');
        if(token!==version)return;
        stop=execute(source,tests.map(s=>s+'\n'),r=>{
          if(token!==version || r.loading || r.running)return;
          cancel();
          if(r.error){out.textContent=r.error;return;}
          if(test) window.sborkaStudy?.record('sieve',id,source,r.results.length===tests.length && r.results.every((res,j)=>{
            const bounds=tests[j].split(' ').map(Number);
            return !res.kind && res.output.trim().replace(/\s+/g,' ')===lists(bounds.length===1?2:bounds[0],bounds.at(-1)).join(' ');
          }));
          for(const [j,res] of r.results.entries()){
            if(res.kind){out.textContent='Строка '+res.line+' – '+res.kind+'\n'+res.detail;return;}
            if(!test){out.textContent=res.output||'Пустой вывод';return;}
            const bounds=tests[j].split(' ').map(Number);
            const expected=lists(bounds.length===1?2:bounds[0],bounds.at(-1)).join(' ');
            if(res.output.trim().replace(/\s+/g,' ')!==expected){
              out.textContent='Проверь ввод '+tests[j]+'. '+(!expected?'Здесь нет простых чисел.': 'Проверь границы перебора и кратные числа.');
              return;
            }
          }
          out.textContent='Верно! Все тесты пройдены.';
          data['done'+id]=true;
          get('[data-tab="'+id+'"]').classList.add('solved');
          save();
        });
      } catch {if(token!==version)return;cancel();out.textContent='Не удалось запустить Python. Попробуй ещё раз.';}
    }
    root.oninput=e=>{
      const el=e.target, id=el.dataset.id;
      if(!id)return;
      data[id]=el.value;
      if(id==='unit')measurements();
      if(el.dataset.val)plot();
      if(el.closest('.sv-editor')){
        cancel();
        el.closest('.sv-editor').querySelector('pre').textContent='Вывод';
        if(id.startsWith('src')&&!lab){
          delete data['done'+data.tab];
          get('[aria-pressed=true]').classList.remove('solved');
        }
      }
      save();
    };
    root.onclick=e=>{
      const b=e.target.closest('button');
      if(!b)return;
      const a=b.dataset.action;
      if(b.hasAttribute('data-running')){
        cancel();
        b.closest('.sv-editor').querySelector('pre').textContent='Выполнение остановлено.';
        return;
      }
      if(b.hasAttribute('data-reset')){
        if(!confirm('Сбросить '+(lab?'практическую работу':'урок')+'? Код и ответы этого раздела будут удалены.'))return;
        data={};
      } else if(b.dataset.tab) data.tab=Number(b.dataset.tab);
      else if(!a)return;
      else if(/^(run|test)/.test(a))return run(a.at(-1),a.startsWith('test'));
      else if(a==='again')data.step=0;
      else if(a==='forward')data.step=(data.step??0)+1;
      else if(a==='back')data.step--;
      else if(a.startsWith('x'))data.x=Number(a.slice(1));
      else if(a.startsWith('n')){data.n=Number(a.slice(1));data.step=0;}
      else if(a.startsWith('r'))data.interval=a.slice(1).split('-').map(Number);
      save();draw();
    };
    draw();
    return cancel;
  }
  return {routes,card,page,mount};
})();
