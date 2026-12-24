const networkLab = (() => {
  const names = ['ПК 1','Коммутатор А','Принтер','ПК 2','Роутер','Интернет','ПК 3','Коммутатор Б','Сервер'];
  const types = ['pc','hub','print','pc','router','web','pc','hub','server'];
  const tips = {
    pc:'Компьютер отправляет и получает данные. У него один сетевой разъём.',
    hub:'Пять портов. Коммутатор соединяет устройства одной сети и передаёт кадры между портами.',
    print:'Сетевой принтер принимает задания на печать по сети.',
    router:'Роутер связывает сети. В этой модели один порт LAN ведёт в школу, а WAN – к провайдеру.',
    web:'Это выход к провайдеру. Подключите его к порту WAN роутера.',
    server:'Сервер хранит общие файлы и выдаёт их по запросу.'
  };
  const pair=(a,b)=>a<b?[a,b]:[b,a];
  const classroom=[[0,1],[1,3],[1,2]];
  const school=[...classroom,[1,7],[6,7],[7,8]];
  const all=names.map((_,i)=>i);
  const levels=[
    ['Два компьютера','Соедините ПК 1 и ПК 2 напрямую. Отправьте пакет.',[0,3],[],0,3],
    ['Кабинет','Подключите оба компьютера к коммутатору А.',[0,1,3],[],0,3],
    ['Печать','Подключите принтер так, чтобы оба ПК могли печатать.',[0,1,2,3],classroom.slice(0,2),3,2],
    ['Два кабинета','Соедините коммутаторы А и Б. Доставьте пакет с ПК 1 на сервер.',[0,1,2,3,6,7,8],school.filter(e=>e[0]!==1||e[1]!==7),0,8],
    ['Выход в Интернет','Соедините роутер с коммутатором А и провайдером. Проверьте выход с ПК 3.',all,school,6,5],
    ['Обрыв связи','ПК 2 и принтер соединены только друг с другом. Верните их в общую сеть.',[0,1,2,3],[[0,1],[2,3]],0,2],
    ['Адрес принтера','Сеть 192.168.1.0/24. Первые три числа должны совпадать, последнее – быть уникальным от 1 до 254. Исправьте адрес принтера.',[0,1,2,3],classroom,3,2],
    ['Своя сеть','Соберите сеть и выберите, откуда и куда отправить пакет.',all,[],0,8]
  ];
  const art={
    pc:`<rect x="13" y="6" width="72" height="51" rx="6"/><path fill="#d2ac89" d="M37 57h24v9h12v5H25v-5h12z"/>
      <rect x="20" y="12" width="57" height="36" rx="4" fill="#20445a"/>
      <path d="M28 22l8 7-8 7m13 0h12" fill="none" stroke="#90eed1" stroke-width="4"/><path d="M65 52h10" stroke="#ef7348"/> `,
    hub:`<path fill="#9adac6" d="M5 31l17-16h72v31L79 60H5z"/><path d="M5 31h74v29H5z"/><path fill="#589798" d="M79 31l15-16v31L79 60z"/>
      ${[10,23,36,49,62].map(x=>`<path d="M${x} 43h9v10h-9z" fill="#26394c"/><path d="M${x} 37h7" stroke="#ed7847"/>`).join('')}`,
    print:`<rect x="22" y="4" width="54" height="42" fill="#fffdf3"/><path d="M31 13h35m-35 7h20"/>
      <rect x="7" y="27" width="84" height="32" rx="6" fill="#f69762"/><path d="M16 45h66v10H16z" fill="#34485b"/><path d="M24 50h50l6 21H18z" fill="#fffdf3"/><path d="M31 58h30m-31 6h38"/><circle cx="78" cy="36" r="4" fill="#96efd2"/>`,
    web:`<circle cx="49" cy="38" r="33" fill="#87cbea"/><ellipse cx="49" cy="38" rx="16" ry="33" fill="none"/><path d="M16 38h66M22 20q26 10 54 0M22 56q26-10 54 0" fill="none"/>`,
    server:[5,27,49].map(y=>`<g transform="translate(0 ${y})"><rect x="18" width="64" height="21" rx="4"/><path d="M26 10h25" stroke-width="6"/><circle cx="70" cy="10" r="4" fill="#68cdb5"/></g>`).join('')
  };
  function picture(i){
    if(i===4)return '<img src="trainers/network.webp" alt="">';
    return `<svg viewBox="0 0 98 76" aria-hidden="true" fill="#ffe5bc" stroke="#101e30" stroke-width="3" stroke-linejoin="round">${art[types[i]]}</svg>`;
  }
  function route(edges,from,to){
    const queue=[[from]], seen=new Set([from]);
    for(const path of queue){
      const last=path.at(-1);
      if(last===to)return path;
      for(const edge of edges){
        if(!edge.includes(last))continue;
        const next=edge[0]===last?edge[1]:edge[0];
        if(!seen.has(next)){seen.add(next);queue.push([...path,next]);}
      }
    }
    return [];
  }
  function problem(edges,a,b){
    if([a,b].includes(5)&&![a,b].includes(4))return 'Провайдер подключается к порту WAN роутера.';
    for(const i of [a,b]){
      const used=edges.filter(e=>e.includes(i));
      if(i===4 && ![a,b].includes(5) && used.some(e=>!e.includes(5)))return 'Порт LAN занят. Подключите устройства через коммутатор.';
      if(used.length >= (types[i]==='hub'?5:i===4?2:1))return names[i]+' – все порты заняты. Повторно выберите концы кабеля, чтобы снять его.';
    }
    return route(edges,a,b).length?'Устройства уже связаны. В этой модели петли запрещены.':'';
  }
  function mount(root){
    const key='sborka.network.v1';
    const fresh=i=>({edges:levels[i][3].slice(),ip:'192.168.2.10',done:false,from:levels[i][4],to:levels[i][5]});
    const endpoints=[0,3,6,2,8,5];
    const states=levels.map((_,i)=>fresh(i));
    let level=0, selected=null, from=0,to=3;
    try{
      const data=JSON.parse(localStorage.getItem(key));
      states.forEach((s,i)=>{
        const v=data?.states?.[i];
        if(!Array.isArray(v?.edges)||typeof v.ip!=='string')return;
        const edges=[];
        for(const e of v.edges){
          if(!Array.isArray(e)||e.length!==2||!e.every(n=>levels[i][2].includes(n))||problem(edges,...e))return;
          edges.push(pair(...e));
        }
        Object.assign(states[i],{edges,ip:v.ip,done:!!v.done});
        if(i===7 && endpoints.includes(v.from) && endpoints.includes(v.to)){
          states[i].from=v.from;states[i].to=v.to;
        }
      });
      if(Number.isInteger(data?.level)&&levels[data.level])level=data.level;
    }catch{}
    function save(){try{localStorage.setItem(key,JSON.stringify({states,level}));}catch{}}
    function enter(i){
      level=i;selected=null;from=states[i].from;to=states[i].to;draw();
    }
    function send(){
      selected=null;
      const s=states[level], path=route(s.edges,from,to);
      if(from===to)return draw('Выберите два разных устройства.');
      if(!path.length)return draw('Нет пути от отправителя к получателю. Проверьте кабели.');
      if(level!==7 && levels[level][2].some(i=>!route(s.edges,from,i).length))
        return draw('Путь есть, но часть устройств осталась вне сети.');
      if(level===4&&!s.edges.some(e=>e.includes(4)&&e.includes(1)))return draw('По заданию подключите роутер к коммутатору А.');
      if(level===6){
        const address=s.ip.trim();
        if(!/^192\.168\.1\.([1-9]\d{0,2})$/.test(address)||Number(address.split('.').pop())>254)
          return draw('Выберите адрес узла от 192.168.1.1 до 192.168.1.254.');
        if(['192.168.1.10','192.168.1.11'].includes(address))return draw('Этот IP-адрес уже занят компьютером.');
      }
      s.done=true;draw('',path);
    }
    function draw(message='',path=[]){
      save();
      const [title,task,devices]=levels[level],s=states[level];
      const pos=i=>level===0?[i===0?18:82,50]:level===1?[{0:16,1:50,3:84}[i],50]:
        [16+34*(i%3),devices.length===4?({0:26,1:50,2:50,3:74}[i]):17+33*Math.floor(i/3)];
      const line=(a,b)=>{
        const [x,y]=pos(a),[u,v]=pos(b);
        // Обход среднего устройства при прокладке длинного кабеля.
        const bend=Math.abs(x-u)>50||Math.abs(y-v)>50;
        const via=(x,y)=>[x===50?66:x===16?33:67,y===50?34:y===17?33:67];
        const pts=[[x,y]];
        if(bend){
          // Длинная линия проходит между рядами или колонками, минуя роутер.
          const [sx,sy]=via(x,y),[tx,ty]=via(u,v);
          pts.push([sx,sy]);
          if(sx!==tx&&sy!==ty)pts.push(a<b?[sx,ty]:[tx,sy]);
          pts.push([tx,ty]);
        }
        pts.push([u,v]);
        return 'M'+pts.map(p=>p.join(' ')).join('L');
      };
      const options=n=>endpoints.map(i=>`<option value="${i}" ${i===n?'selected':''}>${names[i]}</option>`).join('');
      root.innerHTML=`<div class="net-head"><img src="trainers/network.webp" alt=""><h1>Конструктор сетей</h1>
        <button data-full aria-label="Полноэкранный режим" title="На весь экран">⛶</button></div>
        <nav class="net-tabs" aria-label="Задания по сетям">${levels.map(([t],i)=>`<button data-level="${i}" aria-pressed="${level===i}">${states[i].done?'✓ ':''}${t}</button>`).join('')}</nav>
        <div class="net-layout"><div class="net-board">
          <svg class="net-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${s.edges.map(([a,b])=>`<path d="${line(a,b)}" stroke="${path.some((n,k)=>n===a&&(path[k-1]===b||path[k+1]===b))?'#ffae65':'#86dec8'}" vector-effect="non-scaling-stroke" stroke-width="5" fill="none"/>`).join('')}
          </svg>
          ${devices.map(i=>`<button data-device="${i}" style="left:${pos(i)[0]}%;top:${pos(i)[1]}%" aria-pressed="${i===selected}" class="${path.includes(i)?'net-lit':''}">${picture(i)}<span>${names[i]}</span>${level===6&&[0,3].includes(i)?'<small>192.168.1.'+(i===0?'10':'11')+'</small>':''}</button>`).join('')}
        </div><div class="net-side">
          <h2>${title}</h2><p>${task}</p>
          ${level===7?`<div class="net-select"><label>Откуда<select data-end="from">${options(from)}</select></label><label>Куда<select data-end="to">${options(to)}</select></label></div>`:level===6?'<label>IP-адрес принтера<input maxlength="15" autocomplete="off" spellcheck="false"></label>':`<div class="net-route">${names[from]} → ${names[to]}</div>`}
          <div class="net-help">${selected===null?'Выберите два устройства, чтобы проложить кабель. Повторите выбор, чтобы снять его.':'<strong>'+names[selected]+'</strong><br>'+tips[types[selected]]+' Выберите второе устройство.'}</div>
          <div role="status" class="net-result">${message}</div>
          <div class="net-actions"><button data-send>Отправить пакет</button><button data-reset title="Начать заново" aria-label="Сбросить задание">↺</button></div>
        </div></div>`;
      if(level===6)root.querySelector('input').value=s.ip;
      if(path.length)animate(path,line);
    }
    function animate(path,line){
      const board=root.querySelector('.net-board'),status=root.querySelector('.net-result');
      const finish=()=>{
        status.classList.add('net-good');
        status.textContent='Пакет доставлен! '+path.map(i=>names[i]).join(' → ');
      };
      if(matchMedia('(prefers-reduced-motion: reduce)').matches)return finish();
      if(innerWidth<=900)board.scrollIntoView({block:'center'});
      const dot=document.createElement('span');
      dot.className='net-dot';board.append(dot);
      const points=path.slice(1).flatMap((b,i)=>line(path[i],b).split(/[ML]/).slice(i?2:1).map(p=>p.split(' ')));
      status.textContent='Пакет в пути…';
      dot.animate(points.map(([x,y])=>({left:x+'%',top:y+'%'})),{duration:700*(path.length-1),easing:'linear'}).onfinish=()=>{if(dot.isConnected){dot.remove();finish();}};
    }
    root.onclick=e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      const d=btn.dataset,s=states[level];
      if('full' in d){
        if(document.fullscreenElement)document.exitFullscreen();
        else root.requestFullscreen?.().catch(()=>draw('Полноэкранный режим недоступен.'));
        return;
      }
      if('level' in d)enter(+d.level);
      if('send' in d)send();
      if('reset' in d){states[level]=fresh(level);enter(level);}
      if('device' in d){
        const i=+d.device;
        if(selected===null||selected===i){selected=selected===i?null:i;draw();}
        else{
          const [a,b]=pair(selected,i);selected=null;
          const k=s.edges.findIndex(([x,y])=>x===a&&y===b);
          const error=k<0?problem(s.edges,a,b):'';
          if(!error){
            if(k>=0)s.edges.splice(k,1);
            else s.edges.push([a,b]);
            s.done=false;
          }
          draw(error);
        }
      }
      const attr=Object.keys(d)[0];
      root.querySelector(`button[data-${attr}="${d[attr]}"]`)?.focus({preventScroll:true});
    };
    root.oninput=e=>{
      if(e.target.matches('input')){
        states[level].ip=e.target.value;states[level].done=false;
        root.querySelector('.net-dot')?.remove();
        const status=root.querySelector('.net-result');
        status.textContent='';
        status.classList.remove('net-good');
        root.querySelectorAll('.net-lit').forEach(el=>el.classList.remove('net-lit'));
        root.querySelectorAll('.net-wires path').forEach(el=>el.setAttribute('stroke','#86dec8'));
        root.querySelector('[data-level="6"]').textContent=levels[6][0];
        save();
      }
    };
    root.onchange=e=>{
      if(!e.target.matches('select'))return;
      const end=e.target.dataset.end;
      if(end==='from')from=+e.target.value;else to=+e.target.value;
      states[level][end]=+e.target.value;
      states[level].done=false;draw();
      root.querySelector('[data-end="'+end+'"]').focus();
    };
    enter(level);
  }
  return {mount};
})();
