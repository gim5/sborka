const soundLesson = (() => {
  const title = 'Кодирование звуковой и видеоинформации';
  const topicUrl = '#/class/10/lessons/data-encoding';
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
  function card() {
    return `<a class="sl-card" href="#${route}">${logo}<strong>${safe(title)}</strong>
      <svg class="sl-wave" viewBox="0 0 180 72" aria-hidden="true">${[10,18,32,14,24,46,68,42,20,12,22,44,28,16,30,54,34,14,8].map((h,i)=>`<rect x="${i*9+5}" y="${36-h/2}" width="5" height="${h}" rx="2.5"/>`).join('')}</svg>${icon('arrow')}</a>`;
  }
  const note = text => `<aside><strong>${icon('book')} В тетрадь</strong>${text}</aside>`;
  const select = (id,label,items,value) => `<label>${label}<select id="${id}">${items.map(item=>{
    const [v,name]=Array.isArray(item)?item:[item,item];
    return `<option value="${v}" ${v===value?'selected':''}>${name}</option>`;
  }).join('')}</select></label>`;
  // Both arguments are lesson constants or formatted numbers, never student input.
  function fraction(top,bottom){
    return `<span class="sl-frac" role="math" aria-label="Числитель ${top}, знаменатель ${bottom}"><span>${top}</span><span>${bottom}</span></span>`;
  }
  function conversion(bits,exponent,unit){
    const value=bits/2**exponent;
    const sign=Number.isInteger(value*10000)?'=':'≈';
    return `<span class="sl-conversion">${fraction(fmt(bits),'2'+({3:'³',13:'¹³',23:'²³'})[exponent])}<span>${sign} ${fmt(value)}&nbsp;${unit}</span></span>`;
  }
  const fmt = n => n.toLocaleString('ru-RU',{maximumFractionDigits:4});
  const play = label => `<button data-play="${label}"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M2 1L13 7 2 13Z"/></svg>${label}</button>`;
  function page() {
    return crumb([['10 класс','#/class/10'],['Кодирование данных',topicUrl],['Урок']])+`<div class="sl" data-lesson data-sound-lesson>
      <h1>${safe(title)}</h1>
      <div class="sl-tabs">${names.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('')}</div>
      <section>
        <h2>Как записать волну числами?</h2>
        <p>Сначала выбери, <b>когда</b> измерять сигнал. Затем реши, <b>какое значение</b> записать.</p>
        <div class="sl-lab">
          <div class="sl-modes">
            <button data-mode="0">1. По времени</button><button data-mode="1">2. По уровню</button><button data-mode="2">3. В памяти</button>
          </div>
          <p id="guide" aria-live="polite"></p>
          <div class="sl-row"><span class="sl-key">Исходная волна</span><span class="sl-key digital" id="legend"></span></div>
          <div class="sl-axes">Амплитуда ↑</div>
          <svg id="signal" preserveAspectRatio="none" viewBox="0 0 800 180" role="img" aria-label="Зависимость амплитуды от времени"></svg>
          <div class="sl-time"><span>0</span><span>1</span><span>2</span><span>3</span><span>4 мс →</span></div>
          <div class="sl-grid"><label>Частота f <output id="freq"></output><input id="rate" type="range" min="2" max="24" value="4"></label>
          <label>Разрядность i <output id="bits"></output><input id="depth" type="range" min="2" max="16" value="3"></label></div>
          <p id="samples"></p>
          <div id="encoded" hidden><p>Первые четыре кода</p><code id="binary"></code>
            <div class="sl-row">${play('Оригинал')}${play('После оцифровки')}</div>
          </div>
          <button id="mode-next"></button>
        </div>
        <div id="contrast"></div>
        ${note(`<p><b>Оцифровка</b> – преобразование аналогового сигнала в цифровой код. Так можно записать любой звук.</p>
          <p><b>По времени – когда измерять?</b> Через равные интервалы T берут значения сигнала (отсчёты). Частота дискретизации f – число отсчётов за секунду в одном канале. <span class="sl-nowrap">T = ${fraction('1','f')}</span>.</p>
          <p><b>По уровню – какое значение сохранить?</b> Квантование заменяет амплитуду ближайшим допустимым уровнем. Разрядность звуковой карты (глубина кодирования) i – число бит на один отсчёт одного канала.</p>
          <p><b>N = 2<sup>i</sup></b> уровней. Выбираем минимальное i, при котором 2<sup>i</sup> ≥ N. Например, для 16 уровней нужны 4 бита.</p>
          <p>В памяти хранятся двоичные коды уровней. Если удерживать каждое значение до следующего отсчёта, получится ступенчатое приближение сигнала.</p>`)}
        <h3>Почему для музыки часто хватает 44,1 кГц?</h3>
        ${note(`<p>Человек слышит звуки примерно до 20 кГц. Для восстановления сигнала частота дискретизации должна превышать удвоенную верхнюю частоту звука.</p>
        <p>44,1 кГц &gt; 2 · 20 кГц. Дальнейшее увеличение f увеличивает объём, а разница на слух обычно мала.</p>`)}
        <p>44,1 кГц здесь означает 44 100 измерений в секунду. Высота самой ноты от этого не меняется.</p>
        <details><summary>Как звук попадает в наушники?</summary>Микрофон → АЦП → цифровая запись → ЦАП → наушники. АЦП переводит сигнал в код, ЦАП выполняет обратное преобразование.</details>
      </section>
      <section hidden>
        <h2>Сколько весит минута музыки?</h2>
        ${note(`<p>Объём звука без сжатия и заголовка в битах</p><div class="sl-equation">I = f · i · t · k</div>
          <div class="sl-grid"><span><i>f</i> – частота дискретизации, Гц</span><span><i>i</i> – разрядность, бит</span>
          <span><i>t</i> – время, с</span><span><i>k</i> – число каналов</span></div>
          <p>Моно – 1 канал, стерео – 2, квадро – 4.</p>
          <p>1 кГц = 1 000 Гц. 1 мин = 60 с.</p>
          <p><b>Перевод единиц</b></p>
          <p>1 байт = 8 бит = 2³ бит.<br>
          1 Кбайт = 2¹⁰ байт = 2¹⁰ · 2³ бит = 2¹³ бит.<br>
          1 Мбайт = 2²⁰ байт = 2²⁰ · 2³ бит = 2²³ бит.</p>
          <p>2¹⁰ = 1 024. Из бит в Кбайты дели на 2¹³, из бит в Мбайты – на 2²³. Для обратного перевода умножай на ту же степень двойки.</p>
          <p><b>Время</b> <span class="sl-nowrap">t = ${fraction('I','f · i · k')}</span>. Сначала переведи объём в биты. Чтобы получить минуты, раздели секунды на 60.</p>
          <p><b>Выбор режима.</b> Подставь каждую пару f и i. Сравни объёмы в одинаковых единицах, округляй только в конце.</p>`)}
        <p>Переключи стерео на моно. Как изменится объём?</p>
        <div class="sl-lab">
          <div class="sl-grid">
          ${select('hz','Частота, кГц',[8,11,16,22,32,44,[44.1,'44,1'],48,64,96],44)}
          ${select('size','Разрядность, бит',[4,5,6,8,16,24],16)}
          ${select('seconds','Время, с',[1,4,8,16,30,40,60,120,128,180,240,256],60)}
          ${select('channels','Каналы',[[1,'Моно'],[2,'Стерео'],[4,'Квадро']],2)}</div>
          <div id="volume" aria-live="polite"></div>
        </div>
        <h3>Разбери три примера</h3>
        <details><summary>Даны уровни и время в минутах</summary>
          <p>Моно, 16 кГц, 64 уровня, 2 мин 8 с.</p>
          <p>2⁶ = 64, поэтому i = 6 бит. Время t = 2 · 60 + 8 = 128 с.</p>
          <p>I = 16 000 · 6 · 128 · 1 = 12 288 000 бит.</p>
          <p>${fraction('12 288 000','2²³')} ≈ 1,46 Мбайт.</p></details>
        <details><summary>Как найти длительность?</summary>
          <p>Квадро, 8 кГц, 16 бит, 12 Мбайт.</p>
          <p>t = ${fraction('12 · 2²³','8 000 · 16 · 4')} = 196,608 с.</p>
          <p>${fraction('196,608','60')} ≈ 3,28 мин. Ближайшее целое – 3 мин.</p></details>
        <details><summary>Как подобрать режим по размеру файла?</summary>
          <p>Стерео, 2 мин, 16 бит. Размер около 10 Мбайт с округлением до десятков. Частота 16 или 48 кГц?</p>
          <p>${fraction('16 000 · 16 · 120 · 2','2²³')} ≈ 7,32 Мбайт.</p>
          <p>Для 48 кГц объём втрое больше, около 21,97 Мбайт. До 10 Мбайт округляется только первый результат.</p></details>
      </section>
      <section hidden>
        <h2>Одна мелодия, два тембра</h2>
        <p>Сыграй те же ноты другим инструментом.</p>
        <div class="sl-lab">
          <div class="sl-score">${['До','Ми','Соль','Си','Ля','Соль','Ми','До'].map((n,i)=>`<span style="margin-bottom:${[0,2,4,6,5,4,2,0][i]*12}px">${n}</span>`).join('')}</div>
          <div class="sl-row">${play('Флейта')}${play('Синтезатор')}</div>
        </div>
        ${note(`<p>Инструментальную мелодию можно <b>оцифровать</b> или записать <b>командами MIDI</b>.</p>
        <p><b>WAV</b> часто хранит несжатые отсчёты. <b>MP3</b> и <b>AAC</b> сжимают звук с потерями. BMP и PCX хранят изображения.</p>
        <p><b>Инструментальное кодирование (MIDI, .mid)</b> сохраняет ноты, длительность, громкость и номер инструмента. Файл мал, нотная запись сохраняется точно. Голос и шум так не записать.</p>
        <p>Синтезатор должен знать тембр инструмента. В аппаратном синтезаторе образцы звуков хранятся в памяти звуковой карты. Поэтому одни ноты на разных устройствах могут звучать по-разному.</p>`)}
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
        ${note(`<p><b>Видео</b> – последовательность кадров, с которой синхронизируют звук.</p>
        <p><b>Высокая чёткость</b> – HD 1280 × 720 и Full HD 1920 × 1080 пикселей. 768 × 576 – стандартная чёткость.</p>
        <p><b>Форматы видео</b> – WMV, MPG (MPEG), MP4, AVI, MOV, WebM.</p>
        <p>Число кадров = частота кадров · время в секундах.</p>
        <p>Объём кадра в битах = ширина · высота · глубина цвета.</p>
        <p>Объём без сжатия = объём кадра · число кадров + объём звука.</p>`)}
        <details><summary>Почему фильм помещается на телефоне?</summary>Кодек H.264 сжимает видео, сохраняя опорные кадры и изменения между кадрами. Контейнер MP4 объединяет видео, звук и субтитры.</details>
      </section>
      <section hidden><h2>Проверь себя</h2>
        <div class="sl-picker" role="group" aria-label="Выбор задания">
          ${[theory,tasks].map((items,part)=>{
            const label=part?'Практика':'Теория';
            return `<div class="sl-set"><b>${label}</b><div class="sl-numbers">
              ${items.map((_,i)=>`<button type="button" aria-label="${label}, задание ${i+1}">${i+1}</button>`).join('')}
            </div></div>`;
          }).join('')}
        </div>
      <details class="lesson-notes"><summary>Весь конспект для тетради</summary><div id="all-notes"></div></details>
        <p class="sl-paper">${icon('book')}<span>Задачи из практики решай в тетради. На сайте введи только ответ.</span></p>
        <div id="exercise" class="sl-lab"></div>
      </section>
      <p role="status" id="sound-status"></p>
      <div class="sl-row sl-end"><small>Поляков, Ерёмин, § 17</small><button id="forward"></button></div>
    </div>`;
  }
  const theory = [
    ['Что происходит при оцифровке шума дождя?', ['Измеряют амплитуду через равные интервалы','Определяют названия инструментов','Кодируют уровни двоичными числами'],[0,2],'Любой звук можно представить кодами измеренных значений. Удержание значений даёт ступеньки.'],
    ['Какие файлы могут содержать запись голоса?', ['MID','MP3','PCX','WAV'],[1,3],'MP3 и WAV хранят звук. MID задаёт команды, PCX хранит изображение.'],
    ['Что изменится при переходе с 44,1 на 88,2 кГц при прочих равных?', ['Объём удвоится','Высота ноты удвоится','Для слуха улучшение может быть незаметным'],[0,2],'Частота измерений удвоилась. Для звука до 20 кГц уже хватает 44,1 кГц.'],
    ['Почему файл MIDI обычно невелик?', ['В нём команды исполнения','В нём все звуковые волны инструментов','Готовые тембры предоставляет синтезатор'],[0,2],'Ноты и параметры занимают мало места. Синтезатор создаёт звучание.'],
    ['Как сохранить мелодию фортепиано?', ['Записать звучание микрофоном и оцифровать','Сохранить ноты и параметры исполнения в MIDI','Сохранить фотографию клавиатуры'],[0,1],'Первый способ сохраняет звучание, второй – команды исполнения.'],
    ['Как называется число бит на один отсчёт канала?', ['Частота','Разрядность','Интервал'],[1],'Разрядность, или глубина кодирования, определяет число доступных уровней.'],
    ['Выбери размеры кадра высокой чёткости.', ['1920 × 1080','768 × 576','1280 × 720','320 × 240'],[0,2],'HD – 1280 × 720, Full HD – 1920 × 1080.'],
    ['Какие расширения относятся к видео?', ['MPG','MP3','WMV','WAV','MP4'],[0,2,4],'MPG, WMV и MP4 используют для видео. WAV и MP3 предназначены для звука.'],
    ['Где аппаратный синтезатор звуковой карты хранит образцы инструментов?', ['В нотах файла MID','В памяти звуковой карты','В названии файла'],[1],'Файл задаёт инструмент, а образцы для воспроизведения находятся в памяти карты.']
  ];
  const tasks = [
    ['Моно, 8 кГц, 16 бит, 24 с. Определи объём.',375,'Кбайт','Раздели число бит на 2¹³.',fraction('8 000 · 16 · 24','2¹³')+' =&nbsp;375'],
    ['Моно, 16 кГц, 24 бита, 2 мин. Округли объём до целых Мбайт.',5,'Мбайт','В двух минутах 120 секунд. Округли только итог.',fraction('16 000 · 24 · 120','2²³')+' ≈&nbsp;5,49, после округления 5'],
    ['Моно, 32 кГц, 32 уровня, 2 мин 8 с. Минимальное число бит на отсчёт. Округли до целых Мбайт.',2,'Мбайт','32 уровня – это 2⁵. Переведи время в секунды.',fraction('32 000 · 5 · 128','2²³')+' ≈&nbsp;2,44, после округления 2'],
    ['Квадро, 16 кГц, 24 бита. Объём 36 Мбайт. Округли время до целых минут.',3,'мин','Переведи объём в биты. Учти четыре канала.',fraction('36 · 2²³','16 000 · 24 · 4 · 60')+' ≈&nbsp;3,28, после округления 3'],
    ['Стерео, 3 мин. Объём после округления до десятков – 30 Мбайт. Выбери режим. 1) 16 кГц, 16 бит. 2) 32 кГц, 16 бит. 3) 32 кГц, 24 бита. 4) 48 кГц, 24 бита.',3,'номер режима','Подставь каждую пару в формулу при t = 180 с и k = 2.','Объёмы в Мбайтах ≈ 10,99, 21,97, 32,96 и 49,44. Подходит 3-й'],

    ['Сколько уровней даёт кодирование тремя битами?',8,'уровней','Возведи 2 в степень, равную разрядности.','2³ = 8'],
    ['Моно, 8 кГц, 8 бит, 16 с. Найди объём записи.',125,'Кбайт','Переведи частоту в герцы, биты в байты, байты в Кбайты.',fraction('8 000 · 8 · 16 · 1','2¹³')+' =&nbsp;125'],
    ['Стерео, 48 кГц, 16 бит. Сколько секунд звучит запись объёмом 375 Кбайт?',2,'с','Переведи объём в биты и раздели на объём одной секунды.',fraction('375 · 2¹³','48 000 · 16 · 2')+' =&nbsp;2'],
    ['Моно, 8 кГц, 16 с. Объём записи 375 Кбайт. Найди разрядность.',24,'бит','Раздели объём в битах на число отсчётов.',fraction('375 · 2¹³','8 000 · 16')+' =&nbsp;24'],
    ['Моно, 16 бит, 64 с. Объём записи 1375 Кбайт. Найди частоту дискретизации.',11,'кГц','Найди число отсчётов за секунду. Используй 16 = 2⁴ и 64 = 2⁶. Переведи герцы в килогерцы.',fraction('1 375 · 2¹³','2⁴ · 2⁶ · 1 000')+' = '+fraction('1 375 · 2³','1 000')+' =&nbsp;11'],
    ['Видео без звука, 320 × 240, 24 бита на пиксель, 25 кадров в секунду. Сколько Кбайт займут 2 секунды?',11250,'Кбайт','Умножь объём одного кадра на 50.',fraction('320 · 240 · 24 · 25 · 2','2¹³')+' =&nbsp;11&nbsp;250']
  ];
  let audio, source, timer;
  function stop(){
    clearInterval(timer);
    if(source){source.stop();source=null;}
  }
  function mount(main){
    stop();
    const root=main.querySelector('[data-sound-lesson]');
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
      el('forward').innerHTML=n===4?'К урокам темы':names[n+1]+icon('arrow');
      el('forward').onclick=()=>{if(n===4) location.hash=topicUrl;else step(n+1);};
      if(scroll){root.querySelector('.lesson-notes').open=false;tabs[n].focus({preventScroll:true});root.scrollIntoView({block:'start'});}
    }
    tabs.forEach((b,i)=>b.onclick=()=>step(i));
    step(0,false);
    // On a projector each part of the notebook has its own page.
    const notebook=el('all-notes');
    const picker=document.createElement('div');
    picker.className='notebook-tabs';
    notebook.before(picker);
    panels.slice(0,4).forEach((panel,index)=>{
      const part=document.createElement('div');
      panel.querySelectorAll('aside').forEach(aside=>{
        const copy=aside.cloneNode(true);
        copy.querySelector('strong').remove();
        part.append(copy);
      });
      notebook.append(part);
      const tab=document.createElement('button');
      tab.textContent=names[index];
      tab.onclick=()=>{
        [...picker.children].forEach(b=>b.setAttribute('aria-pressed',b===tab));
        [...notebook.children].forEach(page=>page.classList.toggle('current',page===part));
      };
      picker.append(tab);

      // The first tab also has a worked example following its definitions.
      const first=panel.querySelector('aside');
      first.classList.add('note-part');
      if(index===0){
        for(let child=first.nextElementSibling;child;child=child.nextElementSibling)
          child.classList.add('note-part');
      }
      const button=document.createElement('button');
      button.className='view-notes';
      button.type='button';
      function showNotes(open){
        panel.classList.toggle('show-notes',open);
        button.setAttribute('aria-expanded',open);
        button.textContent=open?'К опыту':'В тетрадь';
      }
      showNotes(false);
      button.onclick=()=>showNotes(button.getAttribute('aria-expanded')==='false');
      panel.querySelector('h2').after(button);
    });
    picker.firstElementChild.click();
    let mode=0;
    const modes=[...root.querySelectorAll('[data-mode]')];
    function changeMode(n){
      stop();
      el('sound-status').textContent='';
      mode=n;
      modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
      el('rate').disabled=n===1;
      el('depth').disabled=n===0;
      el('encoded').hidden=n!==2;
      el('guide').textContent=[
        'Увеличь f с 4 до 8 кГц. Смотри по горизонтали. За те же 4 мс измерений станет вдвое больше.',
        'Поменяй i с 3 на 2 бита. Смотри по вертикали. Уровней станет 4 вместо 8. Моменты измерений останутся прежними.',
        'Ступенька держится до следующего измерения. Меняй оба параметра и сравни звучание.'
      ][n];
      el('legend').textContent=['Отсчёты на волне','Ближайшие уровни','Ступенчатый сигнал'][n];
      el('mode-next').textContent=['К квантованию','Посмотреть коды','Повторить опыт'][n];
      draw();
    }
    modes.forEach((b,i)=>b.onclick=()=>changeMode(i));
    el('mode-next').onclick=()=>{
      if(mode===2){el('rate').value=4;el('depth').value=3;}
      changeMode((mode+1)%3);
    };
    el('contrast').innerHTML=`<h3>Проверь разницу</h3>`+[
      ['Нужно вдвое больше измерений за секунду. Что увеличить?',0,'Частота f задаёт число измерений за секунду.'],
      ['Нужно вдвое больше уровней без изменения числа отсчётов. Что увеличить на единицу?',1,'С каждым дополнительным битом число уровней удваивается.']
    ].map(([q,answer,why])=>`<div class="sl-check"><p>${q}</p><div class="sl-row"><button>Частоту f</button><button>Разрядность i</button></div><p role="status" data-correct="${answer}" data-reason="${why}"></p></div>`).join('');
    root.querySelectorAll('.sl-check').forEach(check=>{
      const msg=check.querySelector('[role=status]');
      check.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
        const correct = i===Number(msg.dataset.correct);
        msg.dataset.result = correct ? 'correct' : 'incorrect';
        msg.textContent=(correct?'Верно! ':'Попробуй ещё раз. ')+msg.dataset.reason;
      });
    });

    function wave(t,pitch=440,bright=false){
      const x=2*Math.PI*t*pitch;
      return .6*Math.sin(x)+.24*Math.sin(2*x)+.13*Math.sin((bright?5:3)*x);
    }
    const quant=(x,top)=>Math.round((x+1)*top/2)*2/top-1;
    function draw(){
      const rate=val('rate'), bits=val('depth'), count=rate*4, levels=2**bits;
      el('freq').value=rate+' кГц';
      el('bits').value=bits+' бит';
      el('samples').textContent=`Отсчётов за 4 мс – ${count}. Интервал – ${fmt(1/rate)} мс.${mode?' Уровней – '+fmt(levels)+'.':''}`;
      const y=x=>90-80*x;
      el('binary').textContent=Array.from({length:4},(_,j)=>{
        const level=Math.round((wave(j/(rate*1000))+1)*(levels-1)/2);
        return level.toString(2).padStart(bits,'0');
      }).join(' ');
      let grid='',path='',stairs='',points='';
      if(mode && bits<=5)for(let j=0;j<levels;j++)grid+=`M0 ${10+j*160/(levels-1)}h800`;
      if(mode===0)grid='M0 90h800';
      for(let j=0;j<=800;j++)path+=(j?'L':'M')+j+' '+y(wave(j/200000));
      for(let j=0;j<count;j++){
        const x=j*800/count, h=y(quant(wave(j/(rate*1000)),levels-1));
        stairs+=(j?'V'+h:'M0 '+h)+'H'+(j+1)*800/count;
        const measured=y(wave(j/(rate*1000)));
        if(!mode)grid+=`M${x} 180V${measured}`;
        if(mode===1)points+=`<path d="M${x} ${measured}V${h}" stroke="#f7be87" stroke-width="2"/><circle cx="${x}" cy="${measured}" fill="#cab5ff" r="3"/>`;
        points+=`<circle cx="${x}" cy="${mode?h:measured}" r="${count>60?2.5:4}"/>`;
      }
      el('signal').innerHTML=`<g fill="none"><path d="${grid}" stroke="#565966"/><path d="${path}" stroke="#cab5ff" stroke-width="3"/><path d="${mode===2?stairs:''}" stroke="#8ce1ca" stroke-width="2"/></g><g fill="#8ce1ca">${points}</g>`;
    }
    function volume(){
      const f=val('hz')*1000,i=val('size'),t=val('seconds'),k=val('channels'),bits=f*i*t*k;
      el('volume').innerHTML=`<p>${[f,i,t,k].map(fmt).join(' · ')} = ${fmt(bits)}&nbsp;бит</p>
        <div class="sl-conversions">${conversion(bits,3,'байт')}${conversion(bits,13,'Кбайт')}${conversion(bits,23,'Мбайт')}</div>`;
    }
    function video(){
      const [w,h]=el('resolution').value.split('×').map(Number),frames=val('fps')*10;
      const picture=w*h*24*frames, sound=48000*16*10*2;
      el('total').innerHTML=`<p>Кадров – ${frames}.</p>
        <div class="sl-conversions">
          <div>Изображение${conversion(picture,23,'Мбайт')}</div>
          <div>Звук${conversion(sound,23,'Мбайт')}</div>
          <div>Всего${conversion(picture+sound,23,'Мбайт')}</div>
        </div>`;
    }
    for(const input of root.querySelectorAll('select,input'))input.oninput=()=>{
      if(input.type==='range'){stop();el('sound-status').textContent='';draw();}
      else if(['fps','resolution'].includes(input.id))video();
      else volume();
    };
    changeMode(0);volume();video();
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
    const box=el('exercise');
    const buttons=[...root.querySelectorAll('.sl-numbers button')];
    const total=buttons.length;
    const cards=new Map();
    const solved=new Set();
    let score=0;

    function show(index){
      buttons.forEach((button,i)=>{
        if(i===index)button.setAttribute('aria-current','step');
        else button.removeAttribute('aria-current');
      });
      if(index===total){
        box.innerHTML=`<h3>С первой попытки – ${score} из ${total}</h3><button>Пройти ещё раз</button>`;
        box.querySelector('button').onclick=()=>{
          cards.clear();
          solved.clear();
          score=0;
          buttons.forEach(b=>{b.classList.remove('sl-done');b.removeAttribute('aria-description');});
          show(0);
        };
        return;
      }
      // Keep each form intact so drafts, hints and first attempts survive navigation.
      if(!cards.has(index))cards.set(index,makeCard(index));
      const card=cards.get(index);
      box.replaceChildren(card);
      if(solved.has(index))card.querySelector('button').textContent=solved.size===total?'Итог':'Дальше';
    }

    function next(index){
      if(solved.size===total)return show(total);
      let i=(index+1)%total;
      while(solved.has(i))i=(i+1)%total;
      show(i);
    }

    function makeCard(index){
      const card=document.createElement('div');
      const isTheory=index<theory.length;
      const [q,options,correctOptions,reason]=isTheory?theory[index]:[];
      const [problem,answer,unit,tip,solution]=isTheory?[]:tasks[index-theory.length];
      const hint=isTheory?reason:tip;
      if(isTheory){
        const many=correctOptions.length>1;
        card.innerHTML=`<h3>${q}</h3>
          <p>${many?'Выбери все верные ответы.':'Выбери один ответ.'}</p>
          <form>${options.map((option,i)=>`<label class="sl-option"><input type="${many?'checkbox':'radio'}" name="answer" value="${i}">${option}</label>`).join('')}
          <p role="status"></p><button>Проверить</button></form>`;
      }else{
        card.innerHTML=`<h3>${problem}</h3>
          <p>Не учитывай сжатие и служебные данные.</p>
          <form class="sl-row"><label><input aria-label="Ответ в единицах ${unit}" inputmode="numeric" required autocomplete="off"> ${unit}</label><button>Проверить</button></form>
          <p role="status"></p>`;
      }
      const form=card.querySelector('form'), msg=card.querySelector('[role=status]');
      const submit=form.querySelector('button');
      let first=true;
      form.onsubmit=e=>{
        e.preventDefault();
        if(solved.has(index))return next(index);
        msg.dataset.result = 'incorrect';
        let correct;
        if(isTheory){
          const selected=[...form.querySelectorAll(':checked')].map(input=>Number(input.value));
          if(!selected.length){msg.textContent='Выбери ответ.';return;}
          correct=selected.length===correctOptions.length && selected.every(i=>correctOptions.includes(i));
        }else{
          const field=form.querySelector('input');
          const value=field.value.replace(/\s/g,'');
          if(!/^\d+$/.test(value)){msg.textContent='Введи целое число.';return;}
          correct=Number(value)===answer;
          if(!correct)field.select();
        }
        window.sborkaStudy?.record('quiz','Кодирование звука '+(index+1),isTheory?[...form.querySelectorAll(':checked')].map(b=>Number(b.value)+1).join(', '):form.querySelector('input').value,correct);
        if(!correct){
          first=false;
          msg.textContent='Попробуй ещё раз. '+hint;
          return;
        }
        msg.dataset.result = 'correct';
        solved.add(index);
        if(first)score++;
        buttons[index].classList.add('sl-done');
        buttons[index].setAttribute('aria-description','Решено');
        form.querySelectorAll('input').forEach(input=>input.disabled=true);
        if(isTheory)msg.textContent='Верно! '+hint;
        else msg.innerHTML='Верно! '+solution+(unit==='номер режима'?' режим':'&nbsp;'+unit);
        submit.textContent=solved.size===total?'Итог':'Дальше';
        submit.focus();
      };
      return card;
    }
    buttons.forEach((button,i)=>button.onclick=()=>show(i));
    show(0);
  }
  return {title,route,card,page,mount};
})();
