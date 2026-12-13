const soundLesson = (() => {
  const route = '/class/10/lessons/sound';
  const names = ['Оцифровка','Объём звука','MIDI','Видео','Проверка'];
  const logo = `<svg class="sl-logo" viewBox="0 0 84 84" aria-hidden="true">
    <rect width="84" height="84" rx="23" fill="#cbb9f7"/>
    <path d="M0 55Q25 37 44 58T84 45V62Q84 84 62 84H22Q0 84 0 62" fill="#ab95e6"/>
    <g transform="rotate(-9 42 42)" fill="#31264c">
      <path d="M29 56V23l34-5v33h-6V31l-22 3v22Z"/>
      <ellipse cx="25" cy="56" rx="10" ry="8"/><ellipse cx="53" cy="51" rx="10" ry="8"/>
    </g><path fill="#fff5ce" d="M17 16l2.6 7.4L27 26l-7.4 2.6L17 36l-2.6-7.4L7 26l7.4-2.6ZM66 54l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
  </svg>`;
  function card(title) {
    return `<a class="sl-card" href="#${route}">${logo}<strong>${safe(title)}</strong>
      <svg class="sl-wave" viewBox="0 0 180 72" aria-hidden="true">${[10,18,32,14,24,46,68,42,20,12,22,44,28,16,30,54,34,14,8].map((h,i)=>`<rect x="${i*9+5}" y="${36-h/2}" width="5" height="${h}" rx="2.5"/>`).join('')}</svg>${icon('arrow')}</a>`;
  }
  const note = text => `<aside><strong>${icon('book')} В тетрадь</strong>${text}</aside>`;
  const select = (id,label,items,value) => `<label>${label}<select id="${id}">${items.map(item=>{
    const [v,name]=Array.isArray(item)?item:[item,item];
    return `<option value="${v}" ${v===value?'selected':''}>${name}</option>`;
  }).join('')}</select></label>`;
  const fmt = n => n.toLocaleString('ru-RU',{maximumFractionDigits:4});
  const play = label => `<button data-play="${label}"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M2 1L13 7 2 13Z"/></svg>${label}</button>`;
  function page(title) {
    return crumb([['10 класс','#/class/10'],['Уроки']])+`<div class="sl">
      <h1>${safe(title)}</h1>
      <div class="sl-tabs">${names.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('')}</div>
      <section>
        <h2>Как записать волну числами?</h2>
        <p>Меняй частоту дискретизации и разрядность. Сравни звучание.</p>
        <div class="sl-lab">
          <div class="sl-row"><span class="sl-key">Исходная волна</span><span class="sl-key digital">Кодированные отсчёты</span><span>Время, 4 мс</span></div>
          <svg id="signal" preserveAspectRatio="none" viewBox="0 0 800 180" role="img" aria-label="Зависимость амплитуды от времени"></svg>
          <div class="sl-grid"><label>Частота <output id="freq"></output><input id="rate" type="range" min="2" max="24" value="4"></label>
          <label>Разрядность <output id="bits"></output><input id="depth" type="range" min="2" max="16" value="3"></label></div>
          <p id="samples"></p><details><summary>Как выглядят первые четыре отсчёта в памяти?</summary><code id="binary"></code></details><div class="sl-row">${play('Оригинал')}${play('После оцифровки')}</div>
        </div>
        ${note(`<p><b>Оцифровка</b> — преобразование аналогового сигнала в цифровой код.</p>
          <p><b>Дискретизация</b> — измерение сигнала через равные интервалы времени. Частота <i>f</i> — число отсчётов в секунду. Интервал <i>T</i> = 1 / <i>f</i>.</p>
          <p><b>Квантование</b> — замена измеренного значения ближайшим допустимым уровнем. Разрядность <i>i</i> — число бит на отсчёт. Число уровней <i>N</i> = 2<sup>i</sup>.</p>`)}
        <details><summary>Как звук попадает в наушники?</summary>Микрофон → АЦП → цифровая запись → ЦАП → наушники. АЦП переводит сигнал в код, ЦАП выполняет обратное преобразование.</details>
      </section>
      <section hidden>
        <h2>Сколько весит минута музыки?</h2>
        ${note(`<p>Объём звука без сжатия и заголовка в битах</p><div class="sl-equation">I = f · i · t · k</div>
          <div class="sl-grid"><span><i>f</i> — частота дискретизации, Гц</span><span><i>i</i> — разрядность, бит</span>
          <span><i>t</i> — время, с</span><span><i>k</i> — число каналов</span></div>
          <p>1 кГц = 1 000 Гц. Моно — 1 канал, стерео — 2.</p>`)}
        <p>Переключи стерео на моно. Как изменится объём?</p>
        <div class="sl-lab">
          <div class="sl-grid">
          ${select('hz','Частота, кГц',[8,11,22,44,[44.1,'44,1'],48,96],44)}
          ${select('size','Разрядность, бит',[8,16,24],16)}
          ${select('seconds','Время, с',[1,4,8,16,30,60,120,180],60)}
          ${select('channels','Каналы',[[1,'Моно'],[2,'Стерео']],2)}</div>
          <div id="volume" aria-live="polite"></div>
        </div>
        <p>Биты делим на 8, байты на 1024, Кбайты ещё раз на 1024.</p>
      </section>
      <section hidden>
        <h2>Одна мелодия, два тембра</h2>
        <p>Сыграй те же ноты другим инструментом.</p>
        <div class="sl-lab">
          <div class="sl-score">${['До','Ми','Соль','Си','Ля','Соль','Ми','До'].map((n,i)=>`<span style="margin-bottom:${[0,2,4,6,5,4,2,0][i]*12}px">${n}</span>`).join('')}</div>
          <div class="sl-row">${play('Флейта')}${play('Синтезатор')}</div>
        </div>
        ${note(`<p><b>WAV</b> часто хранит несжатые отсчёты. <b>MP3</b> и <b>AAC</b> сжимают звук с потерями.</p>
        <p><b>MIDI</b> хранит команды для синтезатора. Они задают ноты, длительность, громкость и инструмент.</p>`)}
        <details><summary>Можно ли записать голос в MIDI?</summary>Можно передать мелодию пения. Для сохранения голоса и слов нужна аудиозапись.</details>
      </section>
      <section hidden>
        <h2>Из чего состоит видео?</h2>
        <p>Сравни движение при 5 и 25 кадрах в секунду.</p>
        <div class="sl-lab">
          <div class="sl-stage"><div id="ball"></div></div>
          <div class="sl-grid">${select('fps','Кадров в секунду',[5,10,24,25,30,60],25)}
          ${select('resolution','Размер кадра',['320×240','720×576','1280×720','1920×1080'],'720×576')}</div>
          <div class="sl-row"><button id="motion">Запустить</button><span>10 с, 24 бита на пиксель</span></div>
          <p>Стерео, 48 кГц, 16 бит</p><div id="total" aria-live="polite"></div>
        </div>
        ${note(`<p><b>Видео</b> — последовательность кадров, с которой синхронизируют звук.</p>
        <p>Число кадров = частота кадров · время в секундах.</p>
        <p>Объём кадра в битах = ширина · высота · глубина цвета.</p>
        <p>Объём без сжатия = объём кадра · число кадров + объём звука.</p>`)}
        <details><summary>Почему фильм помещается на телефоне?</summary>Кодек H.264 сжимает видео, сохраняя опорные кадры и изменения между кадрами. Контейнер MP4 объединяет видео, звук и субтитры.</details>
      </section>
      <section hidden><h2>Проверь себя</h2><p>Все данные без сжатия и служебной информации.</p>
        <div id="exercise" class="sl-lab"></div>
      </section>
      <p role="status" id="sound-status"></p>
      <div class="sl-row sl-end"><small>Поляков, Ерёмин, § 17</small><button id="forward"></button></div>
    </div>`;
  }
  const tasks = [
    ['Сколько уровней даёт кодирование тремя битами?',8,'уровней','Возведи 2 в степень, равную разрядности.','2³ = 8'],
    ['Моно, 8 кГц, 8 бит, 16 с. Найди объём записи.',125,'Кбайт','Переведи частоту в герцы, биты в байты, байты в Кбайты.','8 000 · 8 · 16 · 1 / 8 / 1024 = 125'],
    ['Стерео, 48 кГц, 16 бит. Сколько секунд звучит запись объёмом 375 Кбайт?',2,'с','Переведи объём в биты и раздели на объём одной секунды.','375 · 1024 · 8 / (48 000 · 16 · 2) = 2'],
    ['Моно, 8 кГц, 16 с. Объём записи 375 Кбайт. Найди разрядность.',24,'бит','Раздели объём в битах на число отсчётов.','375 · 1024 · 8 / (8 000 · 16) = 24'],
    ['Моно, 16 бит, 64 с. Объём записи 1375 Кбайт. Найди частоту дискретизации.',11,'кГц','Найди число отсчётов за секунду. Переведи герцы в килогерцы.','1 375 · 1024 · 8 / (16 · 64) / 1 000 = 11'],
    ['Видео без звука, 320 × 240, 24 бита на пиксель, 25 кадров в секунду. Сколько Кбайт займут 2 секунды?',11250,'Кбайт','Умножь объём одного кадра на 50.','320 · 240 · 24 · 25 · 2 / 8 / 1024 = 11 250']
  ];
  let audio, source, timer;
  function stop(){
    clearInterval(timer);
    if(source){source.stop();source=null;}
  }
  function mount(main){
    stop();
    const root=main.querySelector('.sl');
    if(!root)return;
    const el=id=>root.querySelector('#'+id);
    const val=id=>Number(el(id).value);
    const tabs=[...root.querySelectorAll('[data-step]')];
    const panels=[...root.querySelectorAll('section')];
    function step(n,scroll=true){
      stop();
      el('motion').textContent='Запустить';
      el('ball').style.left='0%';
      el('sound-status').textContent='';
      panels.forEach((p,i)=>p.hidden=i!==n);
      tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
      el('forward').innerHTML=n===4?'К материалам класса':names[n+1]+icon('arrow');
      el('forward').onclick=()=>{if(n===4) location.hash='/class/10';else step(n+1);};
      if(scroll){tabs[n].focus({preventScroll:true});root.scrollIntoView({block:'start'});}
    }
    tabs.forEach((b,i)=>b.onclick=()=>step(i));
    step(0,false);

    function wave(t,pitch=440,bright=false){
      const x=2*Math.PI*t*pitch;
      return .6*Math.sin(x)+.24*Math.sin(2*x)+.13*Math.sin((bright?5:3)*x);
    }
    const quant=(x,top)=>Math.round((x+1)*top/2)*2/top-1;
    function draw(){
      const rate=val('rate'), bits=val('depth'), count=rate*4, levels=2**bits;
      el('freq').value=rate+' кГц';
      el('bits').value=bits+' бит';
      el('samples').textContent=`Отсчётов за 4 мс — ${count}. Уровней — ${fmt(levels)}.`;
      const y=x=>90-80*x;
      el('binary').textContent=Array.from({length:4},(_,j)=>{
        const level=Math.round((wave(j/(rate*1000))+1)*(levels-1)/2);
        return level.toString(2).padStart(bits,'0');
      }).join(' ');
      let grid='',path='',stairs='',points='';
      for(let j=0;j<=8;j++)grid+=`M${100*j} 0v180`;
      const rows=Math.min(15,levels-1);
      for(let j=0;j<=rows;j++)grid+=`M0 ${10+j*160/rows}h800`;
      for(let j=0;j<=800;j++)path+=(j?'L':'M')+j+' '+y(wave(j/200000));
      for(let j=0;j<count;j++){
        const x=j*800/count, h=y(quant(wave(j/(rate*1000)),levels-1));
        stairs+=(j?'V'+h:'M0 '+h)+'H'+(j+1)*800/count;
        points+=`<circle cx="${x}" cy="${h}" r="${count>60?2.5:4}"/>`;
      }
      el('signal').innerHTML=`<g fill="none"><path d="${grid}" stroke="#3b3b48"/><path d="${path}" stroke="#cab5ff" stroke-width="3"/><path d="${stairs}" stroke="#8ce1ca" stroke-width="2"/></g><g fill="#8ce1ca">${points}</g>`;
    }
    function volume(){
      const f=val('hz')*1000,i=val('size'),t=val('seconds'),k=val('channels'),bits=f*i*t*k;
      el('volume').innerHTML=`<p>${[f,i,t,k].map(fmt).join(' · ')} = ${fmt(bits)} бит</p>
        <p>${fmt(bits/8)} байт = ${fmt(bits/8192)} Кбайт</p><strong>≈ ${fmt(bits/8388608)} Мбайт</strong>`;
    }
    function video(){
      const [w,h]=el('resolution').value.split('×').map(Number),frames=val('fps')*10;
      const mb=8388608, picture=w*h*24*frames, sound=48000*16*10*2;
      el('total').innerHTML=`<p>Кадров — ${frames}. Изображение ≈ ${fmt(picture/mb)} Мбайт.</p>
        <p>Звук ≈ ${fmt(sound/mb)} Мбайт.</p><strong>Всего ≈ ${fmt((picture+sound)/mb)} Мбайт</strong>`;
    }
    for(const input of root.querySelectorAll('select,input'))input.oninput=()=>{
      if(input.type==='range'){stop();el('sound-status').textContent='';draw();}
      else if(['fps','resolution'].includes(input.id))video();
      else volume();
    };
    draw();volume();video();
    el('motion').onclick=()=>{
      if(el('motion').textContent==='Остановить'){stop();el('motion').textContent='Запустить';return;}
      const start=performance.now();
      el('motion').textContent='Остановить';
      timer=setInterval(()=>{
        const elapsed=(performance.now()-start)/1000, fps=val('fps');
        const t=Math.floor(elapsed*fps)/fps;
        el('ball').style.left=(50-50*Math.cos(Math.PI*t))+'%';
        if(elapsed>=10){stop();el('motion').textContent='Запустить';}
      },10);
    };
    root.querySelectorAll('[data-play]').forEach(button=>button.onclick=async()=>{
      stop();
      const mode=button.dataset.play, sampled=mode==='После оцифровки';
      const pitches=[261.63,329.63,392,493.88,440,392,329.63,261.63];
      const rate=sampled?val('rate')*1000:48000, top=2**val('depth')-1;
      try{
        audio??=new AudioContext();
        const playbackRate=48000;
        const buffer=audio.createBuffer(1,playbackRate*2,playbackRate),data=buffer.getChannelData(0);
        for(let j=0;j<data.length;j++){
          const t=Math.floor(j*rate/playbackRate)/rate, u=t%.25;
          const pitch=(sampled||mode==='Оригинал')?440:pitches[Math.floor(4*t)];
          const a=mode==='Флейта' ? .8*Math.sin(2*Math.PI*u*pitch):wave(u,pitch,mode==='Синтезатор');
          data[j]=.24*(sampled?quant(a,top):a)*Math.min(1,u*100,(.25-u)*50);
        }
        source=audio.createBufferSource();
        source.buffer=buffer;source.connect(audio.destination);
        const playing=source;
        el('sound-status').textContent='Звучит образец «'+mode+'»';
        playing.onended=()=>{if(playing===source){source=null;el('sound-status').textContent='';}};
        await audio.resume();
        if(source===playing)playing.start();
      }catch{el('sound-status').textContent='Не удалось включить звук. Проверь разрешения браузера.';}
    });
    let index=0,score=0;
    const box=el('exercise');
    function question(){
      if(index===tasks.length){
        box.innerHTML=`<h3>С первой попытки — ${score} из ${tasks.length}</h3><button>Пройти ещё раз</button>`;
        box.querySelector('button').onclick=()=>{score=index=0;question();};return;
      }
      const [q,answer,unit,hint,solution]=tasks[index];
      let first=true;
      box.innerHTML=`<small>Задание ${index+1} из ${tasks.length}</small><h3>${q}</h3>
        <form class="sl-row"><label><input aria-label="Ответ в единицах ${unit}" inputmode="numeric" required autocomplete="off"> ${unit}</label><button>Проверить</button></form>
        <p role="status"></p>`;
      const form=box.querySelector('form'), field=form.querySelector('input'), msg=box.querySelector('p');
      form.onsubmit=e=>{
        e.preventDefault();
        if(field.disabled){index++;question();return;}
        const value=field.value.replace(/\s/g,'');
        if(!/^\d+$/.test(value)){msg.textContent='Введи целое число.';return;}
        if(Number(value)!==answer){first=false;msg.textContent='Попробуй ещё раз. '+hint;field.select();return;}
        if(first)score++;
        field.disabled=true;
        msg.textContent='Верно! '+solution+' '+unit;
        form.querySelector('button').textContent=index===tasks.length-1?'Итог':'Дальше';
        form.querySelector('button').focus();
      };
    }
    question();
  }
  return {route,card,page,mount};
})();
