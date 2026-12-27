// Условные модели и цены. Мощность включает резерв на охлаждение и периферию.
const pcLab = (() => {
  const names = ['Корпус','Материнская плата','Процессор','Оперативная память','Накопитель','Видеокарта','Блок питания'];
  const notes = [
    'Удерживает детали и направляет поток воздуха. В компактный корпус поместится только плата mATX.',
    'Соединяет устройства. Сверьте размер платы с корпусом, сокет с процессором, а тип памяти с модулем ОЗУ.',
    'Выполняет команды программ. Сокет – разъём процессора на плате. В комплект входит кулер.',
    'Хранит данные запущенных программ до выключения питания. DDR4 и DDR5 требуют разных разъёмов.',
    'Хранит систему, программы и файлы даже без питания. Все платы в мастерской поддерживают SSD M.2.',
    'Формирует изображение. Для простых задач можно использовать графику процессора, если она у него есть.',
    'Снабжает детали энергией. Сложите мощности процессора и видеокарты, добавьте 100 Вт на остальные устройства и запас.'
  ];
  const prompts = [
    'Поместится ли плата Nova в корпус Mini?',
    'Какие три характеристики платы нужно сверить перед покупкой?',
    'Можно ли запустить ПК с процессором Plus без видеокарты?',
    'Что произойдёт с несохранённым текстом при отключении питания?',
    'Где хранится операционная система, когда ПК выключен?',
    'Как вывести изображение на экран без отдельной видеокарты?',
    'Хватит ли 450 Вт для Pro и Render с учётом запаса?'
  ];
  const stock = [
    [['Mini','mATX',3],['Tower','ATX и mATX',5]],
    [['Base','mATX / AM4 / DDR4',6],['Nova','ATX / AM5 / DDR5',10],['Nova Mini','mATX / AM5 / DDR5',12]],
    [['Start','AM4 / 4 ядра / 65 Вт / с графикой',7],['Plus','AM4 / 6 ядер / 95 Вт / без графики',9],['Pro','AM5 / 8 ядер / 120 Вт / с графикой',16]],
    [['8 ГБ','DDR4',2],['16 ГБ','DDR4',4],['16 ГБ','DDR5',5],['32 ГБ','DDR5',8]],
    [['256 ГБ','SSD M.2',2],['512 ГБ','SSD M.2',4],['1 ТБ','SSD M.2',7]],
    [['Встроенная','В процессоре / без отдельной карты',0],['Pixel','6 ГБ / 150 Вт',14],['Render','12 ГБ / 300 Вт',27]],
    [['300 Вт','ATX',3],['450 Вт','ATX',5],['650 Вт','ATX',7]]
  ];
  const jobs = [
    ['Школьный кабинет',30,'Для Python и браузера нужны от 8 ГБ ОЗУ и SSD от 256 ГБ.',0,0,0,0],
    ['Фотостудия',46,'От 6 ядер, 16 ГБ ОЗУ, SSD от 512 ГБ и отдельная видеокарта от 6 ГБ.',1,1,1,1],
    ['Студия 3D',80,'8 ядер, 32 ГБ ОЗУ, SSD на 1 ТБ и видеокарта с 12 ГБ памяти.',2,3,2,2]
  ];
  const modes = ['Изучение','Сборка','Заказы','Ремонт'];
  const fixes = [
    ['Память не устанавливается',[0,0,0,2,1,0,0]],
    ['На экране нет сигнала',[0,0,1,1,1,0,1]],
    ['ПК выключается под нагрузкой',[1,1,2,3,2,2,1]]
  ];
  const price = a => a.reduce((sum,k,i)=>sum+(stock[i][k]?.[2]||0),0);
  const watts = a => 100+([65,95,120][a[2]]||0)+([0,150,300][a[5]]||0);
  function check(a,job) {
    const [box,board,cpu,ram,disk,gpu,psu]=a;
    const missing=a.indexOf(-1);
    if(missing>=0) return 'Выберите компонент «'+names[missing]+'».';
    if(!box && board===1) return 'Плата ATX не помещается в Mini. Подойдёт mATX.';
    if((board===0)!==(cpu!==2)) return 'Сокеты не совпадают. На плате '+(board?'AM5':'AM4')+', у процессора '+(cpu===2?'AM5':'AM4')+'.';
    if((board===0)!==(ram<2)) return 'Для этой платы нужна память '+(board?'DDR5':'DDR4')+'.';
    if(cpu===1 && !gpu) return 'У Plus нет встроенной графики. Установите видеокарту или замените процессор.';
    if([300,450,650][psu]<watts(a)) return 'Не хватает мощности. С учётом запаса нужно '+watts(a)+' Вт.';
    if(job) {
      const i=[cpu,ram,disk,gpu].findIndex((k,i)=>k<job[i+3]);
      if(i>=0) return 'Проверьте требования заказа. Не подходит компонент «'+names[i+2]+'».';
      if(price(a)>job[1]) return 'Расходы превышают бюджет на '+(price(a)-job[1])+' 000 ₽.';
    }
    return '';
  }

  // Слои схемы расположены в том же порядке, что и позиции каталога.
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const fan=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/30})">
    <circle r="30" fill="#192739"/><circle r="26" fill="#324359"/>
    <g class="pc-rotor">${repeat(7,i=>`<path transform="rotate(${i*360/7})" d="M-3 0Q-22-12-10-23Q5-28 4-21L3-4Z" fill="#87c9ca" stroke-width="1.5"/>`)}</g>
    <circle r="8" fill="#fc995d"/><circle r="3" fill="#ffe1a6"/></g>`;
  const pins=[[344,60],[64,100],[146,138],[229,109],[178,202],[208,254],[112,333]];
  function diagram(a,sel,on) {
    const layers=[
      `<path fill="#fff1cd" d="M38 52L112 16H425L352 52Z"/>
      <path fill="#ddba91" d="M352 52L425 16V340L352 380Z"/>
      <path fill="#ff985e" d="M365 64L413 40V325L365 351Z"/>
      <g transform="matrix(.65 -.33 0 1 389 145)">${fan(0,0,32)}${fan(0,88,32)}</g>
      ${repeat(4,i=>`<path d="M373 ${80+i*6}l32-16" stroke-width="3"/>`)}
      <circle cx="389" cy="304" r="8" fill="${on?'#76ffab':'#ffe6af'}"/>
      <rect x="38" y="52" width="314" height="328" rx="6" fill="#f3d9ae"/>
      <rect x="53" y="68" width="284" height="295" rx="4" fill="#354159"/>
      <path d="M62 380v9h39v-9M289 380v9h39v-9" fill="#9d887e"/>
      ${repeat(4,i=>`<circle cx="${i%2?343:46}" cy="${i<2?60:371}" r="3" fill="#6a6d74"/>`) }
      <path d="M277 112q48 0 40 77v101q0 29-78 30" fill="none" stroke="#f59a69" stroke-width="8"/>`,
      `<rect x="70" y="80" width="217" height="205" rx="5" fill="#479d95"/>
      ${repeat(9,i=>`<path d="M${85+i*8} 90v66l34 34h145" fill="none" stroke="#98dac0" stroke-width="2"/>`)}
      <path d="M60 106h31v69H60zm0 77h31v28H60z" fill="#c2d6d2"/>
      ${repeat(6,i=>`<circle cx="${101+i*15}" cy="92" r="6" fill="#fbe8bf"/>`)}
      <rect x="106" y="106" width="80" height="72" fill="#e1ceb2"/>
      <path d="M95 229h171v12H95zm0 24h171v9H95z" fill="#fec86d"/>`,
      `<rect x="110" y="102" width="72" height="72" rx="6" fill="#f99762"/>${fan(146,138,33)}`,
      repeat(2,i=>`<g transform="translate(${211+i*24} 92)"><rect width="17" height="95" rx="2" fill="#ffd46e"/>${repeat(5,j=>`<rect x="4" y="${6+j*17}" width="9" height="13" fill="#3c4355"/>`)}</g>`),
      `<rect x="114" y="191" width="143" height="23" rx="4" fill="#a2c6e8"/>${repeat(4,i=>`<rect x="${121+i*26}" y="195" width="21" height="15" fill="#384964"/>`)}<circle cx="247" cy="202" r="4" fill="#ffd493"/>`,
      a[5]===0?'<path d="M146 176V186H76" fill="none" stroke="#ffb675" stroke-width="6"/>':
      `<path d="M66 226l19-10h228l-18 10v54l18-11v-53" fill="#ffc48c"/><rect x="66" y="226" width="229" height="55" rx="4" fill="#f48155"/>${fan(115,253,24)}${fan(178,253,24)}${repeat(5,i=>`<path d="M${228+i*12} 266l10-25"/>`)}`,
      `<rect x="62" y="293" width="166" height="66" rx="4" fill="#9eb5cb"/>${fan(104,326,29)}${repeat(9,i=>`<path d="M${145+i*9} 307v37"/>`)}`
    ];
    return `<svg viewBox="0 0 460 409" role="group" aria-label="Схема компьютера" stroke="#182338" stroke-width="3" stroke-linejoin="round">
      <ellipse cx="227" cy="376" rx="194" ry="19" fill="#111e30" stroke="none"/>
      ${layers.map((layer,i)=>`<g data-pick="${i}"><g opacity="${a[i]<0?(sel===i ? 0.65 : 0.24):1}">${layer}</g></g>`).join('')}
      ${pins.map(([x,y],i)=>`<g data-pick="${i}" transform="translate(${x} ${y})"><circle r="16" fill="${sel===i?'#ff985d':a[i]<0?'#fff3da':'#96edd0'}"/><text y="6" text-anchor="middle" stroke="none" fill="#162137" font-size="17" font-weight="900">${i+1}</text></g>`).join('')}</svg>`;
  }
  function mount(root) {
    const key='sborka.pc.v1';
    const empty=()=>names.map(()=>-1);
    const builds=[[1,1,2,3,2,2,2],empty(),...jobs.map(empty),...fixes.map(f=>f[1].slice())];
    let mode=0, sel=2;
    const task=[0,0,0,0];
    try {
      const saved=JSON.parse(localStorage.getItem(key));
      builds.forEach((a,i)=>{
        const b=saved?.[i];
        if(i && Array.isArray(b) && b.length===7 && b.every((v,j)=>Number.isInteger(v)&&v>=-1&&v<stock[j].length)) builds[i]=b;
      });
    } catch {}
    const index=()=>mode<2?mode:(mode===2?2:5)+task[mode];
    const money=n=>n?n+' 000 ₽':'0 ₽';
    const button=(type,i,active,label)=>`<button type="button" data-${type}="${i}" aria-pressed="${active}">${label}</button>`;
    function draw(message='',success=false) {
      const a=builds[index()], k=task[mode], job=mode===2?jobs[k]:null;
      const list=job?jobs:fixes;
      root.innerHTML=`
        <div class="pc-head"><img src="trainers/icons/pc.webp" alt=""><h1>Сборка компьютера</h1>
          <div class="pc-modes">${modes.map((m,i)=>button('mode',i,i===mode,m)).join('')}</div>
        </div>
        ${mode>=2?`<div class="pc-task"><select aria-label="Выберите задание">${list.map(([name],i)=>`<option value="${i}" ${k===i?'selected':''}>${i+1}) ${name}</option>`).join('')}</select>
        <span>${job?job[2]+' Бюджет до '+money(job[1])+'.':'Замените одну деталь и запустите компьютер.'}</span></div>`:''}
        <div class="pc-grid">
          <div class="pc-stage ${success?'pc-on':''}">
            <div class="pc-status">${success?'ПК работает':mode===0?'Устройство ПК':'Установлено '+a.filter(x=>x>=0).length+' из 7'}</div>
            ${diagram(a,sel,success)}
            <div class="pc-meter"><span>Стоимость <b class="${job&&price(a)>job[1]?'pc-over':''}">${money(price(a))}</b></span>
            <span>С запасом <b>${a[2]<0||a[5]<0?'–':watts(a)+' Вт'}</b></span></div>
          </div>
          <div class="pc-parts">${names.map((name,i)=>button('pick',i,sel===i,`<b>${i+1}</b><span>${name}<small>${stock[i][a[i]]?.[0]??'Выбрать'}</small></span>`)).join('')}</div>
          <div class="pc-detail">
            <h2>${names[sel]}</h2><p>${notes[sel]}</p>
            ${mode===0?`<div class="pc-spec"><strong>${stock[sel][a[sel]][0]}</strong><p>${stock[sel][a[sel]][1]}</p></div>
              <p class="pc-question">${prompts[sel]}</p>
              <button type="button" class="pc-start" data-pick="${(sel+1)%7}">Далее →</button>`:
              `<div class="pc-options">${stock[sel].map(([name,spec,cost],i)=>button('part',i,a[sel]===i,`<strong>${name}</strong><b>${money(cost)}</b><small>${spec}</small>`)).join('')}</div>
              <div role="status" class="pc-msg ${success?'pc-ok':''}">${message}</div>
              <div class="pc-actions"><button type="button" class="pc-start" data-run>Запустить ПК</button>
              <button type="button" data-reset aria-label="Сбросить сборку" title="Сбросить сборку">↺</button></div>`}
          </div>
        </div><small class="pc-note">Учебные модели и цены. Расчёт мощности включает запас 100 Вт.</small>`;
    }
    root.onchange=e=>{
      if(e.target.matches('select')){task[mode]=Number(e.target.value);sel=0;draw();root.querySelector('select').focus();}
    };
    root.onclick=e=>{
      const el=e.target.closest('button,[data-pick]');
      if(!el)return;
      const d=el.dataset, a=builds[index()];
      let result='', ok=false;
      if('mode' in d){mode=+d.mode;sel=0;}
      if('pick' in d) sel=+d.pick;
      if('part' in d) a[sel]=+d.part;
      if('reset' in d){builds[index()]=mode===3?fixes[task[mode]][1].slice():empty();sel=0;}
      if('run' in d){
        result=check(a,mode===2?jobs[task[mode]]:null);
        if(mode===3 && a.filter((v,i)=>v!==fixes[task[mode]][1][i]).length!==1) result='Нужно заменить ровно одну деталь.';
        ok=!result;
        if(ok)result=['','Компьютер запущен!','Заказ выполнен!','Неисправность устранена!'][mode];
        else if(a.includes(-1))sel=a.indexOf(-1);
      }
      try {localStorage.setItem(key,JSON.stringify(builds));} catch {}
      draw(result,ok);
      const action=Object.keys(d)[0];
      root.querySelector(`button[data-${action}="${d[action]}"]`)?.focus({preventScroll:true});
    };
    draw();
  }
  return {mount};
})();
