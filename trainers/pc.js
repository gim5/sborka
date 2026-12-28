// Учебный каталог. Цены в рублях фиксированы для воспроизводимости заданий.
const pcLab = (() => {
  const names = ['Корпус','Материнская плата','Процессор','Охлаждение','Оперативная память','Накопитель','Графика','Блок питания'];
  const modes = ['Изучение','Сборка','Заказы','Ремонт'];
  const item = (id,name,cost,spec,props={}) => ({id,name,cost,spec,...props});
  const board = (id,name,cost,format,socket,ddr) =>
    item(id,name,cost,[format,socket,ddr].join(' / '),{format,socket,ddr});
  const cpu = (id,model,cost,socket,cores,igpu) =>
    item(id,'Ryzen '+model,cost,socket+' / '+cores+' ядер / '+(igpu?'с графикой':'без графики'),{socket,cores,igpu,watts:65});
  const ram = (ddr,gb,cost) => item(ddr+'-'+gb,'Kingston FURY Beast',cost,gb+' ГБ / '+ddr,{ddr,gb});
  const disk = (gb,cost) => item('nv'+gb,'Kingston NV3',cost,gb+' ГБ / M.2 NVMe',{gb});
  const gpu = (id,name,cost,vram,watts,min,plug) =>
    item(id,name,cost,vram+' ГБ / '+watts+' Вт / БП от '+min+' Вт',{vram,watts,min,plug});
  const psu = (id,name,cost,watts) => item(id,name,cost,watts+' Вт / ATX',{watts});
  const stock = [
    [item('mini','DeepCool MATREXX 40',4500,'Mini Tower / до mATX'),
     item('tower','DeepCool CC560 V2',5500,'Mid Tower / ATX и mATX')],
    [board('ds','Gigabyte B550M DS3H R2',8600,'mATX','AM4','DDR4'),
     board('pro','MSI PRO B650M-P',12500,'mATX','AM5','DDR5'),
     board('wifi','MSI PRO B650-S WIFI',15500,'ATX','AM5','DDR5')],
    [cpu('5600','5 5600',9000,'AM4',6,false),cpu('gt','5 5600GT',13000,'AM4',6,true),
     cpu('7500','5 7500F',12800,'AM5',6,false),cpu('7700','7 7700',21500,'AM5',8,true)],
    [item('ag300','DeepCool AG300',1500,'AM4 и AM5 / 92 мм'),
     item('ag400','DeepCool AG400',2300,'AM4 и AM5 / 120 мм')],
    [ram('DDR4',8,5000),ram('DDR4',16,9500),ram('DDR4',32,18000),
     ram('DDR5',16,15500),ram('DDR5',32,30000)],
    [disk(500,7200),disk(1000,11800),disk(2000,21000)],
    [item('ig','Встроенная',0,'Видеовыход платы',{vram:0,watts:0,min:0}),
     gpu('3050','MSI RTX 3050 VENTUS 2X XS 8G OC',37999,8,115,500,'6 pin'),
     gpu('5060','MSI RTX 5060 Ventus 2X OC',58000,8,145,550,'8 pin'),
     gpu('ti','Palit RTX 5060 Ti Dual',75999,8,180,600,'8 pin'),
     gpu('5070','MSI RTX 5070 Ventus 2X OC',99000,12,250,650,'16 pin')],
    [psu('pk','DeepCool PK450D',3500,450),psu('bn','MSI MAG A550BN',4700,550),
     psu('gl','MSI MAG A750GL PCIE5',8500,750)]
  ];
  const byId = Object.fromEntries(stock.flat().map(p=>[p.id,p]));
  const demo = ['tower','ds','5600','ag400','DDR4-8','nv500','3050','bn'];
  const jobs = [
    {name:'Школьный кабинет',brief:'Браузер и Python. Встроенная графика, от 8 ГБ ОЗУ и 500 ГБ SSD.',budget:46000,gb:8,disk:500,integrated:true},
    {name:'Домашний архив',brief:'Компактный корпус, от 16 ГБ ОЗУ и 2 000 ГБ SSD.',budget:64000,gb:16,disk:2000,mini:true},
    {name:'Фотостудия',brief:'От 16 ГБ ОЗУ, 1 000 ГБ SSD и 8 ГБ видеопамяти.',budget:92000,gb:16,disk:1000,vram:8},
    {name:'Игровой клуб',brief:'Платформа AM5, карта RTX 50-й серии, от 16 ГБ ОЗУ, 1 000 ГБ SSD и 8 ГБ видеопамяти.',series50:true,budget:145000,gb:16,disk:1000,vram:8,am5:true},
    {name:'Студия 3D',brief:'От 8 ядер, 32 ГБ ОЗУ, 2 000 ГБ SSD и 12 ГБ видеопамяти.',budget:214000,cores:8,gb:32,disk:2000,vram:12}
  ];
  const fixes = [
    ['Память не входит в слот','Сохраните 16 ГБ ОЗУ.',4,'DDR4-16','Ключ DDR5 смещён относительно DDR4. Плата B550M рассчитана на DDR4.', ['mini','ds','gt','ag300','DDR5-16','nv500','ig','pk']],
    ['Нет изображения','Сохраните процессор и БП. Установите самую доступную подходящую карту.',6,'3050','У Ryzen 5 5600 нет графического ядра. Монитор подключаем к отдельной карте.', ['mini','ds','5600','ag300','DDR4-16','nv500','ig','bn']],
    ['Отключение под нагрузкой','Сохраните RTX 5070. Проверьте рекомендацию для БП.',7,'gl','Для этой карты рекомендовано от 650 Вт. Из доступных БП подходит 750 Вт.', ['tower','wifi','7700','ag400','DDR5-32','nv2000','5070','bn']],
    ['Плата выступает за край','Сохраните плату с Wi-Fi.',0,'tower','Корпус MATREXX 40 рассчитан максимум на mATX. Для этой платы нужен ATX.', ['mini','wifi','7700','ag400','DDR5-32','nv1000','ig','bn']],
    ['Процессор не подходит','Оставьте плату и встроенную графику.',2,'gt','Сокет AM4 и встроенная графика здесь есть только у Ryzen 5 5600GT.', ['mini','ds','7700','ag300','DDR4-16','nv500','ig','pk']]
  ];
  const price = a => a.reduce((s,id)=>s+(byId[id]?.cost||0),0);
  const money = n => n.toLocaleString('ru-RU')+' ₽';
  const need = a => Math.max((byId[a[2]]?.watts||0)+(byId[a[6]]?.watts||0)+100,byId[a[6]]?.min||0);
  function issues(a) {
    const [box,b,c,,r,,g,p]=a.map(id=>byId[id]);
    const errors=[];
    if(box?.id==='mini' && b?.format==='ATX') errors.push([[0,1],'Плата ATX выступает за край корпуса. Здесь помещается только mATX.']);
    if(b && c && b.socket!==c.socket) errors.push([[1,2],'Сокет платы '+b.socket+', процессора '+c.socket+'. Они должны совпадать.']);
    if(b && r && b.ddr!==r.ddr) errors.push([[1,4],'Слот '+b.ddr+' и модуль '+r.ddr+' имеют разные ключи.']);
    if(c && !c.igpu && g?.id==='ig') errors.push([[2,6],c.name+' без графики. Для изображения нужна отдельная карта.']);
    if(c && g && p && p.watts<need(a)) errors.push([[6,7],'БП ниже рекомендации на '+(need(a)-p.watts)+' Вт. Нужно от '+need(a)+' Вт, выбрано '+p.watts+' Вт.']);
    return errors;
  }
  function unmet(a,j) {
    const [box,b,c,,r,d,g]=a.map(id=>byId[id]);
    return [
      j.integrated && g?.id!=='ig' && 'Нужна встроенная графика',
      j.mini && box?.id!=='mini' && 'Нужен Mini Tower',
      j.series50 && !['5060','ti','5070'].includes(g?.id) && 'Нужна карта RTX 50-й серии',
      j.am5 && b?.socket!=='AM5' && 'Нужна плата AM5',
      j.cores && !(c?.cores>=j.cores) && 'Ядра: '+(c?.cores||0)+' из '+j.cores,
      !(r?.gb>=j.gb) && 'ОЗУ: '+(r?.gb||0)+' из '+j.gb+' ГБ',
      !(d?.gb>=j.disk) && 'SSD: '+(d?.gb||0)+' из '+j.disk+' ГБ',
      j.vram && !(g?.vram>=j.vram) && 'Видеопамять: '+(g?.vram||0)+' из '+j.vram+' ГБ',
      price(a)>j.budget && 'Превышение на '+money(price(a)-j.budget)
    ].filter(Boolean);
  }
  const theory = [
    ['Корпус удерживает компоненты. Форм-фактор задаёт размеры платы и расположение креплений. Компактный MATREXX 40 принимает mATX, а CC560 V2 также вмещает полноразмерную ATX.','Какой корпус выбрать для платы ATX?','CC560 V2','MATREXX 40','Плата ATX выше mATX. В компактном корпусе не хватит места.'],
    ['Материнская плата связывает устройства. Сверьте формат с корпусом, сокет с процессором и поколение памяти со слотами. B550M в каталоге имеет AM4 и DDR4.','Что подойдёт к B550M?','AM4 и DDR4','AM5 и DDR4','Совпадать должны обе характеристики.'],
    ['Процессор выполняет команды. Сокет – его разъём на плате. Сверьте маркировку и совместите треугольники на углах. У Ryzen 5 7500F сокет AM5, у 5600 – AM4.','Какой процессор подойдёт для AM5?','Ryzen 5 7500F','Ryzen 5 5600','Разные сокеты физически несовместимы.'],
    ['Кулер отводит тепло от процессора. Термопаста улучшает контакт с радиатором. Вентилятор подключают к CPU_FAN, питание процессора – к EPS.','Куда подключить вентилятор кулера?','CPU_FAN','EPS','Через CPU_FAN плата управляет оборотами.'],
    ['ОЗУ хранит данные работающих программ до выключения питания. Вырез на модуле называют ключом. У DDR4 и DDR5 ключ расположен по-разному. Модули устанавливают в слоты DIMM.','Войдёт ли DDR5 в слот DDR4?','Нет','Да','Ключ не совпадёт. Не применяйте силу.'],
    ['SSD хранит программы и файлы после выключения. В этой мастерской накопители NVMe вставляют в разъём M.2 и фиксируют за свободный конец.','Где останется сохранённый документ после выключения?','На SSD','В ОЗУ','ОЗУ энергозависима, SSD сохраняет данные.'],
    ['Видеокарта устанавливается в длинный слот PCIe x16. Монитор подключают к карте. У Ryzen 5 5600GT есть встроенная графика, у 5600 её нет. При встроенной графике используют видеовыход платы.','Какой процессор может вывести изображение без отдельной карты?','Ryzen 5 5600GT','Ryzen 5 5600','Встроенная графика находится в процессоре.'],
    ['Блок питания преобразует сетевое напряжение. Главный кабель ATX 24 pin питает плату, EPS – процессор, а кабель GPU – видеокарту. В модели складываем тепловой пакет CPU, потребление карты и 100 Вт на прочие устройства с запасом. Сравниваем с рекомендацией для карты и берём большее значение.','Для RTX 5060 получено 310 Вт, рекомендовано 550 Вт. Какой БП выбрать?','550 Вт','450 Вт','65 + 145 + 100 = 310 Вт. Рекомендация 550 Вт выше. Это учебная оценка.']
  ];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rect=(x,y,w,h,fill,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const line=(d,color,width=2)=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
  const fan=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/30})">
    <circle r="30" fill="#152233"/><circle r="26" fill="#33465c"/>
    <g class="pc-rotor">${repeat(7,i=>`<path transform="rotate(${i*360/7})" d="M-3 0Q-22-12-10-23Q5-28 4-21L3-4Z" fill="#91d9d4" stroke-width="1"/>`)}</g>
    <circle r="8" fill="#ff985e"/><circle r="3" fill="#ffe1a6"/></g>`;
  const slots=['Рама','Стойки','Сокет','Над CPU','DIMM','M.2','PCIe x16','Отсек БП'];
  const codes='DHBFAEGC';
  // Для смены платформы сначала освобождаем разъёмы.
  const requires=[[],[0],[1],[2],[1],[1],[1,2],[0]];
  const attached=(a,i)=>names.filter((_,k)=>a[k]&&requires[k].includes(i));
  const ports=['ATX 24 pin','EPS 8 pin','CPU_FAN','Питание GPU'];
  const cables=a=>byId[a[6]]?.plug?[0,1,2,3]:[0,1,2];
  const wireNames=['Главный кабель платы','Питание процессора','Провод вентилятора','Кабель видеокарты'];
  const powerText=a=>a[2]&&a[6]?('65 + '+byId[a[6]].watts+' + 100 = '+(165+byId[a[6]].watts)+' Вт'+
    (byId[a[6]].min?' / для карты рекомендовано от '+byId[a[6]].min+' Вт':'')):'Выберите процессор и графику для расчёта.';
  function diagram(a,sel,bad,wires,pending,on,spot=-1) {
    const mini=a[0]==='mini', bottom=mini?364:412, tall=a[1]==='wifi';
    const back=bottom-83, integrated=a[6]==='ig';
    const pins=[[344,52],[72,89],[146,126],[181,155],[239,113],[165,201],[integrated?76:190,integrated?158:248],[120,back+38]];
    const connectors=[[278,128],[108,76],[203,79],[280,231]];
    const paths=[`M196 ${back+46}H322V128H278`,`M183 ${back+30}H48V53H108V76`,'M151 125H202V79',`M206 ${back+15}H300V231H280`];
    const layers=[
      `<path fill="#fff1cd" d="M33 39L94 10H414L353 39Z"/>
      <path fill="#de976e" d="M353 39L414 10V${bottom-30}L353 ${bottom}Z"/>
      <g transform="matrix(.72 -.34 0 1 383 112)">${fan(0,0,34)}${fan(0,88,34)}${mini?'':fan(0,176,34)}</g>
      ${rect(33,39,320,bottom-39,'url(#pc-metal)',9)}${rect(47,54,292,bottom-72,'#29394b',5)}
      ${repeat(2,i=>rect(60+i*230,bottom,40,9,'#b49777'))}
      ${repeat(4,i=>line('M368 '+(bottom-61+6*i)+'l30-15','#523e3a',3))}
      <circle cx="384" cy="${bottom-103}" r="8" fill="${on?'#76ffab':'#ffe6af'}"/>`,
      `${rect(64,65,228,tall?255:211,'#478d88')}
      ${repeat(8,i=>line('M'+(88+i*9)+' 78v80l30 30h80','#92cdb5',1.6))}
      ${rect(56,99,36,82,'#d2dee1')}${repeat(4,i=>rect(62,105+i*19,22,10,'#435575',1))}
      ${rect(103,91,86,83,'#d7c7ac')}${rect(112,99,68,64,'#3b5064')}
      ${repeat(4,i=>rect(211+i*15,91,10,89,'#212f47',2))}
      ${rect(109,189,19,24,'#162439')}${rect(94,235,174,11,'#ffcb71')}
      ${tall?rect(94,291,174,11,'#ffcb71'):''}
      ${connectors.slice(0,3).map(([x,y],i)=>rect(x-(i?15:6),y-(i?6:23),i?30:12,i?12:46,'#142337',2)).join('')}
      ${repeat(3,i=>rect(73,186+i*12,18,9,'#d8b073'))}`,
      `${rect(113,98,66,68,'#729989')}${rect(119,104,54,54,'#ebe2cc')}
      <path d="M121 106h11l-11 11Z" fill="#ffa142"/><text x="146" y="139" font-size="13" text-anchor="middle" fill="#17283c" stroke="none">CPU</text>`,
      `${rect(105,92,82,80,'#8ba2b1',8)}${repeat(8,i=>line('M110 '+(99+9*i)+'h72','#344255'))}${fan(146,132,a[3]==='ag300'?28:36)}`,
      repeat(byId[a[4]]?.gb===8?1:2,i=>`<g transform="translate(${223+i*30} 88)">${rect(0,0,13,96,'#ffcf76',2)}${repeat(4,j=>rect(2,5+j*22,9,16,'#424d63',1))}</g>`),
      `${rect(118,190,135,23,'#9cc7ec')}${repeat(4,i=>rect(124+i*27,194,22,15,'#2b384b'))}<circle cx="243" cy="201" r="4" fill="#f3dcab"/>`,
      integrated?line('M146 172V181H83V158','#ffbf7e',6):
        `${rect(58,219,248,58,'url(#pc-board)',8)}${fan(115,248,26)}${fan(218,248,26)}${rect(266,222,28,12,'#233348')}`,
      `${rect(60,back,163,60,'#99b2ce')}${fan(106,back+30,27)}${repeat(8,i=>line('M'+(147+i*9)+' '+(back+9)+'v42','#213549',3))}`
    ];
    const connecting=pending?.wire!=null;
    const marks=connecting?connectors:pins;
    const target=(i,body)=>spot===-2?body:`<g data-action="target" data-v="${i}">${body}</g>`;
    return `<svg viewBox="0 0 444 434" role="img" aria-label="Системный блок в разрезе. ${on?'Работает.':''} Выбор доступен кнопками рядом." stroke="#172334" stroke-width="2.5" stroke-linejoin="round">
      <defs><linearGradient id="pc-metal" x2="0.3" y2="1"><stop stop-color="#fff3cd"/><stop offset="1" stop-color="#dda171"/></linearGradient><linearGradient id="pc-board" x2="0" y2="1"><stop stop-color="#ffc38d"/><stop offset="1" stop-color="#ed8059"/></linearGradient></defs>
      <ellipse cx="215" cy="${bottom+6}" rx="191" ry="12" fill="#111c29" stroke="none"/>
      ${layers.map((layer,i)=>{
        const conflict=bad.includes(i);
        const highlight=!pending&&sel===i&&a[i];
        const shape=`<g style="${highlight?'filter:drop-shadow(0 0 4px #ffda91)':''}" opacity="${!a[i]?0.19:conflict?0.57:sel===2&&i===3&&!pending?0.15:1}" transform="${conflict&&i===4?'translate(52 -28)':conflict&&[1,2].includes(i)?'translate(12 -12)':'translate(0 0)'}">${layer}</g>`;
        return connecting?shape:target(i,shape);
      }).join('')}
      ${wires.map(i=>line(paths[i],'#151f2c',9)+line(paths[i],i===2?'#9ff3d8':'#ffb074',5)).join('')}
      ${marks.map(([x,y],i)=>{
        if(connecting&&!cables(a).includes(i))return '';
        const fill=connecting?(wires.includes(i)?'#8ee9c3':'#fff0ce'):bad.includes(i)?'#ff9893':!pending&&sel===i?'#ffab78':a[i]?'#99e4cc':'#fff0ce';
        if(spot===-2||spot>=0&&i!==spot)return '';
        return target(i,`${spot===i?'<circle cx="'+x+'" cy="'+y+'" r="27" stroke="#ffda91" stroke-width="5" fill="#162435"/>':''}<circle cx="${x}" cy="${y}" r="18" fill="${fill}"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="700" fill="#182338" stroke="none">${connecting?'BDAC'[i]:pending?codes[i]:i+1}</text>`);
      }).join('')}</svg>`;
  }
  function closeUp(sel) {
    const gold='#ffd583',ice='#a6cee6',mint='#99e4cc';
    const module=(y,x)=>rect(10,y,148,22,mint,2)+repeat(6,i=>rect(15+i*24,y+3,17,12,'#273749',1))+line('M12 '+(y+19)+'h144',gold,4)+rect(x,y+15,4,8,'#192739',0);
    const drawings=[
      rect(38,4,55,68,ice)+rect(72,18,55,54,mint),
      rect(20,4,125,68,mint)+rect(41,13,39,34,ice)+repeat(4,i=>rect(95+10*i,12,6,36,gold,1))+rect(37,54,86,8,gold),
      rect(52,5,65,65,mint)+rect(59,12,51,51,'#f3e7d0')+'<path d="M56 9h15L56 24Z" fill="#ff954e"/>',
      rect(44,8,79,59,ice)+repeat(9,i=>line('M48 '+(12+i*6)+'h71','#39475c'))+fan(83,38,33),
      module(8,68)+module(44,89),
      rect(7,19,152,38,mint)+repeat(4,i=>rect(20+i*30,24,24,27,'#273749'))+'<circle cx="150" cy="38" r="4" fill="#ebe4cf"/>',
      rect(32,57,98,11,gold)+rect(14,6,142,54,'#ec996e')+fan(51,33,25)+fan(117,33,25),
      rect(13,15,144,46,'#506478')+repeat(24,i=>rect(19+(i%12)*11,21+17*Math.floor(i/12),8,13,gold,1))
    ];
    const captions=['ATX и mATX','Сокет и DIMM','Метка на углу','Кулер','DDR4 и DDR5','SSD M.2','Контакты PCIe','ATX 24 pin'];
    const notes=['Сравните высоту','Слоты памяти справа','Совместите с сокетом','Радиатор и вентилятор','Сравните вырезы','Винт справа','Вставьте в слот x16','Питание платы'];
    return `<div class="pc-zoom"><svg viewBox="0 0 166 76" aria-hidden="true" stroke="#142337" stroke-width="2">${drawings[sel]}</svg><span>${captions[sel]}<small>${notes[sel]}</small></span></div>`;
  }
  const blank=()=>Array(8).fill(null);
  const fresh=a=>({a:[...a],wires:[],checked:false});
  const initial=()=>[fresh(demo),fresh(blank()),...jobs.map(()=>fresh(blank())),...fixes.map(f=>fresh(f[5]))];
  function restore(value) {
    const work=initial();
    try {
      const saved=JSON.parse(value);
      work.forEach((s,i)=>{
        const t=saved?.[i];
        if(!i||!Array.isArray(t?.a)||t.a.length!==8||!t.a.every((v,k)=>v===null||stock[k].some(p=>p.id===v)))return;
        if(i>jobs.length+1&&t.a.includes(null))return;
        s.a=t.a;
        if(i===1&&!t.a.includes(null)&&Array.isArray(t.wires))s.wires=cables(t.a).filter(k=>t.wires.includes(k));
        s.checked=t.checked===true;
      });
    } catch {}
    return work;
  }
  function verdict(s,job,fix,manual) {
    const {a,wires}=s;
    const missing=a.indexOf(null);
    const bad=issues(a);
    const diff=fix?a.flatMap((id,i)=>id===fix[5][i]?[]:[i]):[];
    const fail=msg=>({msg,ok:false,on:false});
    if(missing>=0)return fail('Заполните позицию «'+names[missing]+'».');
    if(fix&&diff.length!==1)return fail(diff.length?'Изменено позиций: '+diff.length+'. Верните лишние замены.':'Сначала замените одну деталь.');
    if(bad.length)return fail(bad.map(x=>x[1]).join(' '));
    if(manual&&cables(a).some(k=>!wires.includes(k)))return fail('Подключите оставшиеся кабели.');
    let msg='';
    if(job)msg=unmet(a,job).join('. ');
    if(fix && a[fix[2]]!==fix[3])msg='Проверьте условие владельца. '+fix[1];
    return {on:true,ok:!msg,msg:msg?'ПК работает. '+msg:job?'Заказ выполнен. Осталось '+money(job.budget-price(a))+'.':fix?'Неисправность устранена. '+fix[4]:'ПК работает. Монитор подключён к '+(a[6]==='ig'?'материнской плате.':'видеокарте.')};
  }
  const button=(action,v,label,active,extra='')=>`<button type="button" class="ui-button ${active===false?'secondary':''} ${extra}" data-action="${action}" data-v="${v}" ${typeof active==='boolean'?'aria-pressed="'+active+'"':''}>${label}</button>`;
  const label=p=>p.vram?'RTX '+(p.id==='ti'?'5060 Ti':p.id)+' / '+p.vram+' ГБ':p.gb?p.gb+' ГБ'+(p.ddr?' '+p.ddr:''):p.name;
  const detail=p=>p.ddr&&!p.gb?p.spec:p.cores?p.socket+' / '+(p.igpu?'с графикой':'без графики'):p.gb?p.name:p.watts?p.watts+' Вт':p.spec;
  const sources=`<details class="ui-hint"><summary>Цены и условия модели</summary>
    <p>Ориентиры в рублях для учебных заданий, декабрь 2026 г. Цены не обновляются автоматически. MSI RTX 3050 VENTUS 2X XS 8G OC и Palit RTX 5060 Ti Dual (NE7506T019P1-GB2062D) – по каталогу DNS на снимке экрана. Остальные суммы приблизительные, без привязки к городу.</p>
    <p>В каталоге процессоры OEM, кулер выбирается отдельно. Приняты совместимые версии BIOS и крепления, достаточное место для кулеров и видеокарт. У всех плат есть M.2 NVMe и видеовыход. Монтаж условный, подключение передней панели и периферии автоматическое. В реальном ПК сверяйтесь с документацией производителя.</p>
    <p>Ватты CPU – тепловой пакет для учебного расчёта. Рекомендация для видеокарты относится ко всему ПК. Для тренажёра выбирайте большее из расчёта и рекомендации.</p>
    <a href="https://www.dns-shop.ru/catalog/88f4ff1d39dee00e/osnovnye-komplektuusie-dla-pk/" target="_blank" rel="noopener noreferrer">Каталог DNS ↗</a></details>`;
  // Учебный пример использует те же модели, слоты и проверку, что и свободная сборка.
  const lesson = [
    ['Подготовьте корпус','Соберём ПК с отдельной видеокартой. Корпус удерживает все детали. Выберем CC560 V2 – в него помещаются платы ATX и mATX.','Нажмите на внешнюю раму корпуса. Она отмечена буквой D.'],
    ['Закрепите плату','Плата соединяет все устройства. У B550M формат mATX, поэтому она поместится в наш корпус. Сокет AM4 и слоты DDR4 определят следующие покупки.','Совместите отверстия платы со стойками корпуса. Нажмите H в левом верхнем углу.'],
    ['Установите процессор','Процессор выполняет команды. Его разъём на плате называется сокетом. У Ryzen 5 5600 и платы одинаковая маркировка AM4.','Совместите треугольную метку с углом сокета. Нажмите B на квадратном разъёме.'],
    ['Добавьте охлаждение','Радиатор забирает тепло от процессора, а вентилятор продувает радиатор. AG400 подходит для AM4. Термопаста в этой модели нанесена автоматически.','Кулер крепится поверх процессора. Нажмите F. Провод вентилятора подключим позже.'],
    ['Вставьте память','Оперативная память хранит данные запущенных программ. Плата рассчитана на DDR4. Вырез в нижней части модуля должен совпасть с выступом в слоте.','Найдите длинные вертикальные слоты DIMM справа от кулера. Нажмите A.'],
    ['Закрепите SSD','На SSD останутся система и файлы после выключения. Для Kingston NV3 есть короткий разъём M.2. Питание поступает через него же.','Нажмите E под процессором. Контакты войдут в разъём, свободный край закрепится винтом.'],
    ['Установите видеокарту','У Ryzen 5 5600 нет встроенной графики. Для вывода изображения нужна отдельная карта. Монитор подключим к ней.','Выберите длинный горизонтальный слот PCIe x16 под SSD. Нажмите G.'],
    ['Выберите блок питания','Расчёт даёт 65 + 115 + 100 = 280 Вт. Для этой видеокарты рекомендовано от 500 Вт на весь ПК. Берём большее значение. Блок на 550 Вт подходит.','Нажмите C в нижнем отсеке. Затем подключим четыре кабеля.']
  ];
  const cableLesson = [
    ['Питание платы','Широкий штекер ATX 24 pin подаёт питание на материнскую плату.','Нажмите B у правого края платы, рядом со слотами памяти.'],
    ['Питание процессора','Кабель EPS 8 pin питает процессор через материнскую плату.','Нажмите D вверху слева над процессором.'],
    ['Вентилятор кулера','Через CPU_FAN плата питает вентилятор и управляет его оборотами.','Проследите путь от кулера к верхнему краю платы. Нажмите A.'],
    ['Питание видеокарты','Этой RTX 3050 нужно дополнительное питание. Используем кабель PCIe с разъёмом 6 pin.','Нажмите C на правой стороне видеокарты.']
  ];
  function guided(step,placing,finished,feedback) {
    const wire=step-8, part=byId[demo[step]];
    const count=demo.length+cableLesson.length;
    const s=fresh(demo.map((id,i)=>i<step?id:null));
    s.wires=cables(demo).slice(0,Math.max(0,wire));
    const done=step===count;
    const result=finished&&verdict(s,null,null,true);
    const target=wire<0?step:wire;
    const marker=wire<0?codes[target]:'BDAC'[target];
    const location=wire<0?slots[target]:ports[target];
    const [title,reason,hint]=done
      ? [result?.ok?'Компьютер работает':'Первый запуск',result?.ok?
        'Все компоненты совместимы, четыре кабеля подключены. Монитор получает изображение от RTX 3050. Теперь соберите свой компьютер без подсветки.':
        'Плата, процессор, кулер и видеокарта подключены. Монитор подключён к видеокарте. Запустите ПК и проверьте, вращаются ли вентиляторы.','']
      : wire<0?lesson[step]:cableLesson[wire];
    const pending=placing?(wire<0?{id:part.id}:{wire}):null;
    const action=done?button(result?.ok?'independent':'power',0,result?.ok?'Собрать самостоятельно':'Запустить ПК'):
      placing?button('target',target,marker+' / '+location):
      button('take',0,wire<0?'Выбрать '+part.name:'Взять кабель '+ports[wire]);
    return `<div class="pc-guide">
      <div class="pc-stage ui-card ${result?.ok?'pc-on':''}">
        <div class="pc-status">${result?.ok?'ПК работает':placing?'Нажмите '+marker+' на схеме':'Питание отключено'}</div>
        ${diagram(s.a,done?-1:step,[],s.wires,pending,result?.ok,placing?target:-2)}
        ${wire<0?closeUp(step):'<p>Подключено кабелей: '+s.wires.length+' из 4</p>'}
      </div>
      <div class="pc-detail ui-card">
        <span class="ui-caption">Сборка с подсказками / ${done?'Проверка':'Шаг '+(step+1)+' из '+count}</span>
        <h2 tabindex="-1">${title}</h2>
        ${part?'<strong>'+part.name+' / '+part.spec+'</strong>':''}
        <p>${reason}</p>
        ${done?'':'<p class="ui-warning">'+(placing?hint:wire<0?'Выберите деталь кнопкой ниже. Затем на схеме появится выделенное место.':'Возьмите кабель кнопкой ниже. Затем укажите разъём на схеме.')+'</p>'}
        ${feedback?'<p class="pc-msg ui-warning">'+feedback+'</p>':''}
        ${action}
        <div class="ui-row">${step||placing||finished?button('previous',0,'Назад',false):''}${button('reference',0,'Устройство ПК',false)}</div>
      </div>
    </div>`;
  }
  function mount(root) {
    // Старые сборки относятся к другому каталогу. Оставляем их в localStorage.
    const key='sborka.pc.v2';
    let work=initial();
    try {work=restore(sessionStorage.getItem(key));} catch {}
    let mode=0,sel=0,pending=null,note='',answer=null,rejected=[];
    let guide=false,step=0,placing=false,finished=false;
    const tasks=[0,0,0,0];
    const index=()=>mode<2?mode:(mode===2?2:2+jobs.length)+tasks[mode];
    const current=()=>work[index()];
    const job=()=>mode===2?jobs[tasks[2]]:null;
    const fix=()=>mode===3?fixes[tasks[3]]:null;
    const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(work));}catch{}};
    root.innerHTML='<div class="pc-view"></div><div class="pc-live" role="status" aria-atomic="true"></div>';
    const view=root.firstElementChild;
    const live=root.lastElementChild;
    function learn() {
      const [text,q,yes,no,why]=theory[sel];
      const choices=([0,3,5,6].includes(sel)?[no,yes]:[yes,no]);
      return `<p>${text}</p><div class="pc-quiz"><strong>${q}</strong>
        <div class="ui-row">${choices.map((x,i)=>button('answer',i,x,answer===i)).join('')}</div>
        ${answer===null?'':choices[answer]===yes?'<p class="ui-success">Верно. '+why+'</p>':'<p class="ui-warning">Попробуйте ещё раз. '+why+'</p>'}</div>
        <div class="ui-row">${sel?button('back',0,'Назад',false):''}${button('next',0,sel===7?'Собрать с подсказками':'Далее →')}</div>`;
    }
    function options(s) {
      const {a}=s;
      const prev=fix()?.[5][sel];
      const reference=sel===1?a[0]:[2,4,5].includes(sel)?a[1]:sel===6?a[2]:null;
      return `${reference?'<p class="ui-caption">'+byId[reference].name+' / '+byId[reference].spec+'</p>':''}
        ${sel===7?'<p>'+powerText(a)+'</p>':''}
        <div class="pc-options">${stock[sel].map(p=>button('part',p.id,
          '<span>'+p.name+'</span><b>'+(p.cost?(['3050','ti'].includes(p.id)?'':'≈ ')+money(p.cost):'0 ₽')+'</b><small>'+p.spec+(p.cores?' / 65 Вт':'')+'</small>',a[sel]===p.id)).join('')}</div>
        ${mode===1&&a[sel]?button('remove',sel,a[sel]==='ig'?'Отменить выбор':'Снять компонент',false):''}
        ${prev&&a[sel]!==prev?button('undo',sel,'Вернуть '+label(byId[prev]),false):''}`;
    }
    function complete(i) {
      const s=work[(mode===2?2:2+jobs.length)+i];
      return s.checked&&verdict(s,mode===2?jobs[i]:null,mode===3?fixes[i]:null).ok;
    }
    function draw(focus,scroll) {
      const s=current(),{a,wires}=s,j=job(),f=fix();
      const result=s.checked&&!pending?verdict(s,j,f,mode===1):null;
      const bad=mode===1||s.checked?issues(a):[];
      const conflict=bad.flatMap(x=>x[0]);
      const unseated=f?issues(a).flatMap(x=>x[0].slice(1)).filter(i=>[1,2,4].includes(i)):[];
      const list=j?jobs:fixes;
      const remaining=cables(a).filter(k=>!wires.includes(k));
      const wiring=mode===1&&!a.includes(null)&&remaining.length>0;
      const plugged=pending?.wire!=null;
      const active=byId[pending?.id];
      const status=pending?'Питание отключено':mode===0?'Устройство ПК':result?.on?'ПК работает':mode===1?(wiring?'Подключение':a.includes(null)?'Монтаж':'Готов к запуску'):f?'Диагностика':'Подбор деталей';
      const msg=note||result?.msg||bad[0]?.[1]||'';
      const delta=j?j.budget-price(a):0;
      const info=mode===1&&!pending&&!result?(wiring?'Подключите кабели на схеме.':a.includes(null)?'Выберите модель, затем место на схеме.':'Кабели подключены. Запустите ПК.'):'';
      const dest=plugged?ports:slots;

      const pickers=names.map((n,i)=>{
        const p=byId[a[i]],old=f&&f[5][i]!==a[i]?byId[f[5][i]]:null;
        return button('pick',i,`<span>${i+1}</span><span>${n}<small>${old?'Было: '+label(old)+' → ':''}${p?label(p):'Выбрать'}</small>${p&&[1,2,7].includes(i)?'<small>'+detail(p)+'</small>':''}</span>`,!pending&&i===sel,conflict.includes(i)||rejected.includes(i)?'pc-bad':'');
      }).join('');
      const instruction=plugged?wireNames[pending.wire]+(pending.wire===3?' / '+byId[a[6]].plug:''):active?.name;
      const placement=pending?`<p>${plugged?'Укажите разъём для кабеля.':'Укажите место установки.'}</p>
        <div class="pc-places">${(plugged?[2,0,3,1]:[4,2,7,0,5,3,6,1]).map(i=>plugged&&!cables(a).includes(i)?'':button('target',i,(plugged?'BDAC'[i]:codes[i])+' / '+dest[i],false)).join('')}</div>
        ${button('cancel',0,'Отмена',false)}`:'';
      view.innerHTML=`<div class="pc-head ui-row"><img src="trainers/icons/pc.webp" alt=""><h1>Сборка компьютера</h1>
          <div class="ui-tabs" role="group" aria-label="Режим">${modes.map((n,i)=>button('mode',i,n,mode===i)).join('')}</div>
          ${button('clear',0,'Новый ученик',false)}</div>
        ${mode>=2?`<div class="pc-task ui-row"><select class="ui-field" aria-label="Задание">${list.map((t,i)=>`<option value="${i}" ${i===tasks[mode]?'selected':''}>${i+1}) ${j?t.name:t[0]}${complete(i)?' – готово':''}</option>`).join('')}</select>
        <span>${j?j.brief+' Бюджет до '+money(j.budget)+'.':'Замените одну деталь. '+f[1]}</span></div>`:''}
        ${guide?guided(step,placing,finished,note):`
        ${mode<2?`<div class="pc-intro ui-row">
          <span>${mode===0?'Впервые собираете ПК? Пройдите путь от корпуса до первого запуска.':'Свободная сборка. Выберите модель и нажмите на её место на схеме.'}</span>
          ${button('guide',0,'Собрать с подсказками')}</div>`:''}
        <div class="pc-grid ${pending?'pc-install':''}">
          <div class="pc-stage ui-card ${result?.on?'pc-on':''}">
            <div class="pc-status">${status}</div>
            ${diagram(a,sel,[...conflict,...unseated],mode===1?wires:result?.on?cables(a):[],pending,result?.on)}
            ${mode===0?closeUp(sel):''}
            <div class="pc-meter"><span>Стоимость<b>${money(price(a))}</b></span>
            <span class="${delta<0?'ui-error':''}">${j?(delta<0?'Сверх бюджета':'Остаток'):'БП от'}<b>${j?money(Math.abs(delta)):a[2]&&a[6]?need(a)+' Вт':'–'}</b></span></div>
          </div>
          <div class="pc-parts" role="group" aria-label="Комплектующие">${pickers}</div>
          <div class="pc-detail ui-card">
            ${mode&&!pending?'<select class="ui-field pc-mobile" aria-label="Перейти к компоненту">'+names.map((n,i)=>'<option value="'+i+'" '+(sel===i?'selected':'')+'>'+n+'</option>').join('')+'</select>':''}
            <h2 tabindex="-1">${instruction||names[sel]}</h2>
            ${info?'<p class="ui-caption">'+info+'</p>':''}
            ${pending?placement:mode===0?learn():options(s)}
            ${msg?'<p class="pc-msg '+(note||!result?.ok?'ui-warning':'ui-success')+'">'+msg+'</p>':''}
            ${mode&&!pending?`<div class="ui-row pc-actions">
              ${wiring?button('wire',remaining[0],'Подключить: '+wireNames[remaining[0]]):button('run',0,'Запустить ПК')}
              <button type="button" class="ui-button secondary icon-only" data-action="reset" data-v="0" aria-label="Сбросить задание" title="Сбросить задание">↺</button></div>`:''}
          </div>
        </div>`}<div class="pc-footer ui-caption">${mode===1?'Перед монтажом питание отключено. ':' '}${mode>1?'Монтаж и кабели автоматические. ':''}Цены ориентировочные. Работа хранится в этой вкладке.</div>${sources}`;
      live.textContent=guide?view.querySelector('.pc-detail').innerText:[msg,answer!==null?view.querySelector('.pc-quiz p')?.textContent:'',pending?instruction:''].filter(Boolean).join(' ');
      if(focus)view.querySelector(focus)?.focus({preventScroll:true});
      if(scroll){
        const el=view.querySelector(scroll);
        const box=el?.getBoundingClientRect();
        if(box&&(box.top<0||box.bottom>innerHeight))el.scrollIntoView({block:box.height>innerHeight?'start':'nearest'});
      }
    }
    const focusFor=(action,v)=>'button[data-action="'+action+'"][data-v="'+v+'"]';
    function select(i) {sel=i;pending=null;note='';answer=null;rejected=[];}
    function change(s,i,id) {
      if(s.a[i]===id)return;
      s.a[i]=id;
      s.checked=false;
      s.wires=[];
    }
    function advance(s) {
      const next=s.a.indexOf(null);
      select(next<0?7:next);
    }
    root.onchange=e=>{
      if(!e.target.matches('select'))return;
      if(e.target.matches('.pc-mobile')){select(Number(e.target.value));draw('.pc-mobile','.pc-detail');return;}
      tasks[mode]=Number(e.target.value);
      select(0);
      draw('.pc-task select');
    };
    root.onclick=e=>{
      const el=e.target.closest('[data-action]');
      if(!el)return;
      const {action,v}=el.dataset,i=Number(v),s=current(),a=s.a;
      let focus=focusFor(action,v),scroll='';
      note='';rejected=[];
      if(guide&&action!=='mode'&&action!=='clear'){
        if(action==='reference'||action==='independent'){
          guide=false;
          mode=action==='reference'?0:1;
          select(Math.min(step,7));
          if(mode===1)advance(current());
          draw(focusFor('mode',mode),'.pc-intro');
          return;
        }
        if(action==='previous'){
          if(finished)finished=false;
          else if(placing)placing=false;
          else step=Math.max(0,step-1);
        }else if(action==='take')placing=true;
        else if(action==='power')finished=true;
        else if(action==='target'&&placing){
          const expected=step<8?step:step-8;
          if(i===expected){step++;placing=false;}
          else note='Выбрано другое место. Нажмите на выделенную букву.';
        }else return;
        draw('.pc-detail h2',placing?'.pc-status':'.pc-detail');
        return;
      }
      switch(action){
        case 'guide':
          guide=true;step=0;placing=finished=false;mode=0;select(0);
          focus='.pc-detail h2';scroll='.pc-detail';break;
        case 'mode':
          guide=false;mode=i;select(0);
          if(mode===1)advance(current());
          break;
        case 'answer':answer=i;scroll='.pc-quiz';break;
        case 'back':case 'next':
          if(action==='next'&&sel===7){guide=true;step=0;placing=finished=false;select(0);focus='.pc-detail h2';}
          else {select(sel+(action==='next'?1:-1));if(!sel)focus=focusFor('next',0);}
          scroll='.pc-detail';break;
        case 'pick':select(i);scroll='.pc-detail';break;
        case 'part': {
          if(a[sel]===v)break;
          if(mode===1){
            const copy=a.slice();copy[sel]=v;
            const dependency=requires[sel].find(k=>!a[k]);
            const err=issues(copy).find(x=>x[0].includes(sel));
            if(dependency!==undefined)note='Сначала установите компонент «'+names[dependency]+'».';
            else if(err){note=err[1]; rejected=err[0];}
            else if(sel===2&&a[3])note='Перед заменой процессора снимите кулер.';
            else if(v==='ig'){
              change(s,sel,v);advance(s);
              note='Отдельная карта не нужна. Используем видеовыход платы.';
              focus='.pc-detail h2';
            }else{
              pending={id:v};focus='.pc-detail h2';scroll='.pc-stage';
            }
          }else change(s,sel,v);
          if(note)scroll='.pc-msg';
          break;
        }
        case 'wire':
          pending={wire:i};focus='.pc-detail h2';scroll='.pc-stage';break;
        case 'target':
          if(!pending){select(i);focus=focusFor('pick',i);scroll='.pc-detail';break;}
          if(pending.wire!=null){
            if(i!==pending.wire)note='Это '+ports[i]+'. Сверьте назначение кабеля.';
            else{
              s.wires.push(i);pending=null;s.checked=false;
              note='Подключено: '+ports[i]+'.';
            }
          }else if(i!==sel)note='Вы выбрали «'+slots[i]+'». '+theory[sel][0];
          else{
            change(s,sel,pending.id);advance(s);
          }
          focus=pending?focus:'.pc-detail h2';scroll=note?'.pc-msg':'.pc-detail';break;
        case 'cancel':select(sel);focus='.pc-detail h2';break;
        case 'remove': {
          const linked=attached(a,i);
          if(linked.length){note='Сначала снимите: '+linked.join(', ')+'.';scroll='.pc-msg';}
          else {change(s,i,null);focus='.pc-detail h2';}
          break;
        }
        case 'undo':change(s,i,fix()[5][i]);focus='.pc-detail h2';break;
        case 'run': {
          s.checked=true;
          const missing=a.indexOf(null);
          if(missing>=0)select(missing);
          scroll='.pc-msg';break;
        }
        case 'reset':case 'clear': {
          const all=action==='clear';
          confirmStudyChange(all?'Очистить все сборки, заказы и ремонты в этой вкладке?':'Вернуться к началу текущего задания?',all?'Начать заново':'Сбросить',()=>{
            if(all){guide=false;work=initial();tasks.fill(0);mode=0;}
            else work[index()]=initial()[index()];
            select(0);save();draw(focus);
          });
          return;
        }
      }
      save();draw(focus,scroll);
    };
    draw();
  }
  return {mount};
})();
