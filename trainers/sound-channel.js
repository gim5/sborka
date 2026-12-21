const soundChannel = (() => {
  const initial = [30, 2, 1.5, 4];
  const params = [
    ['Передача в А', 'с', 1, 180, 1],
    ['Глубина звука', '×', 1, 4, .5],
    ['Частота дискретизации', '÷', 1, 4, .5],
    ['Скорость передачи в Б', '×', 1, 8, .5]
  ];
  const fmt = x => x.toLocaleString('ru-RU',{maximumFractionDigits:2});
  const fraction = (a,b) => `<span class="sc-frac"><span>${a}</span><span>${b}</span></span>`;
  // Исходное условие https://urokru.site/ege-sound-channel.html
  function condition([a,d,f,v]) {
    const number = x => `<strong style="color:var(--sc-orange)">${x}</strong>`;
    const seconds = a%100>=11 && a%100<=14 ? 'секунд' :
      a%10===1 ? 'секунду' : [2,3,4].includes(a%10) ? 'секунды' : 'секунд';
    const factor = x => number(x) + (Number.isInteger(x) && x>=5 ? ' раз' : ' раза');
    const depth = d===1 ? 'с тем же разрешением' : 'с разрешением в '+factor(d)+' выше';
    const frequency = f===1 ? 'той же частотой дискретизации' : 'частотой дискретизации в '+factor(f)+' меньше';
    const comparison = f===1 ? '' : ', чем в первый раз';
    const speed = v===1 ? 'такая же, как у канала связи с городом А' :
      'в '+factor(v)+' выше, чем канала связи с городом А';
    return `Музыкальный фрагмент был оцифрован и записан в виде файла без использования сжатия данных. Получившийся файл был передан в город А по каналу связи за ${number(a)} ${seconds}. Затем тот же музыкальный фрагмент был оцифрован повторно ${depth} и ${frequency}${comparison}. Сжатие данных не производилось. Полученный файл был передан в город Б; пропускная способность канала связи с городом Б ${speed}. Сколько секунд длилась передача файла в город Б?`;
  }
  function page() {
    return crumb([['ЕГЭ','#/ege'],['Задание № 7','#/ege/7'],['Тренажёр']])+
      `<section class="sc" data-lesson>
      <h1>Звук и каналы связи</h1>
      <p class="sc-condition" aria-live="polite" aria-atomic="true">${condition(initial)}</p>
      <div class="sc-grid"><div class="sc-settings">
      <h2>Две записи</h2>
      ${params.map(([title,unit,min,max,step],i)=>`<div class="sc-param">
        <label for="sc-${i}">${title}</label>
        <span>${i?unit:''} <input id="sc-${i}" type="number" min="${min}" max="${max}" step="${step}" lang="ru" value="${initial[i]}"> ${i?'':unit}</span>
        <input type="range" aria-label="${title}, ползунок" min="${min}" max="${max}" step="${step}" value="${initial[i]}">
        </div>`).join('')}
      <div class="sc-row"><button data-new>Новая задача</button><button data-reset>Исходный пример</button></div>
      </div><div class="sc-work">
      <div class="sc-chart"></div>
      <div class="sc-steps"></div>
      </div></div></section>`;
  }
  function mount(main) {
    const root = main.querySelector('.sc');
    const inputs = [...root.querySelectorAll('input[type=number]')];
    const sliders = [...root.querySelectorAll('input[type=range]')];
    const steps = root.querySelector('.sc-steps');
    const statement = root.querySelector('.sc-condition');
    const chart = root.querySelector('.sc-chart');
    let values, times, stage;
    const hub=window.sborkaStudy;
    const saved=hub?.active && JSON.parse(hub.storage.getItem('sound:problem'));
    function draw() {
      if(hub?.active)hub.storage.setItem('sound:problem',JSON.stringify({values,stage}));
      const [a,d,f,v] = values;
      const bars = [a,...times.slice(0,stage)];
      const titles = ['Первая запись → А','Вторая запись → А','Вторая запись → Б'];
      chart.innerHTML = '<h2>Время передачи</h2>'+titles.map((title,i)=>
        `<div class="sc-row"><span>${title}</span><b>${i>stage?'?':fmt(bars[i])} с</b></div>
        <div class="sc-track">${i<=stage?`<div style="width:${100*bars[i]/Math.max(...bars)}%"></div>`:''}</div>`).join('');
      const volume = fraction(fmt(a)+' · '+fmt(d),fmt(f));
      const rate = Number.isInteger(times[0]*100) ? fraction(fmt(times[0]),fmt(v)) :
        fraction(fmt(a)+' · '+fmt(d),fmt(f)+' · '+fmt(v));
      const sign = x => Math.abs(x*100-Math.round(x*100))<1e-8?'=':'≈';
      const question = stage===0?'Сколько секунд нужно на канале А?':'Сколько секунд нужно на канале Б?';
      const theory = stage===0?
        `<p>Объём записи в битах равен произведению частоты, глубины, длительности и числа звуковых каналов.</p>
         <p>Битов на отсчёт ${d===1?'столько же':'стало больше (× '+fmt(d)+')'}. Отсчётов за секунду ${f===1?'столько же':'стало меньше (÷ '+fmt(f)+')'}. При той же скорости время меняется так же, как объём.</p>`:
        `<p>Время передачи = ${fraction('объём в битах','скорость в битах за секунду')}. Файл тот же. ${v===1?'Скорость не изменилась.':'Скорость выросла (× '+fmt(v)+'), поэтому времени потребуется меньше.'}</p>`;
      steps.innerHTML = (stage?`<p class="sc-calc">Канал А　${volume} ${sign(times[0])} ${fmt(times[0])} с</p>`:'')+
        (stage===2?`<p class="sc-calc">Канал Б　${rate} ${sign(times[1])} ${fmt(times[1])} с</p>
        <h2>Ответ – ${fmt(times[1])} с</h2>
        <p>Вторая передача ${times[1]===a?'занимает столько же времени, сколько первая':times[1]<a?'быстрее первой':'дольше первой'}. Сравните глубину (× ${fmt(d)}) с совместным влиянием частоты и скорости (÷ ${fmt(f*v)}).</p>
        <button data-new>Следующая задача</button>`:
        `<h2>${question}</h2>${theory}
        <form><label>Время, с <input name="answer" inputmode="decimal" autocomplete="off"></label>
        <button>Проверить</button><button type="button" data-help>Разобрать</button></form>
        <small>Округляйте до сотых только при вводе ответа.</small><p role="status"></p>`);
    }
    function update() {
      stage=0;
      if (inputs.some(el=>!el.validity.valid || el.value==='')) {
        statement.textContent='';
        chart.innerHTML='';
        steps.textContent='Укажите время от 1 до 180 целых секунд. Для глубины и частоты выберите коэффициенты от 1 до 4, для скорости – от 1 до 8. Шаг коэффициентов – 0,5.';
        return;
      }
      values=inputs.map(el=>el.valueAsNumber);
      statement.innerHTML=condition(values);
      const [a,d,f,v]=values;
      times=[a*d/f,a*d/f/v];
      draw();
    }
    function set(data) {
      data.forEach((value,i)=>inputs[i].value=sliders[i].value=value);
      update();
    }
    sliders.forEach((el,i)=>{
      el.oninput=()=>{inputs[i].value=el.value;update();};
      inputs[i].oninput=()=>{if(inputs[i].value) el.value=inputs[i].value;update();};
    });
    root.onclick=e=>{
      if(e.target.matches('[data-reset]')) set(initial);
      if(e.target.matches('[data-new]')) {
        const pick=list=>list[Math.floor(Math.random()*list.length)];
        const f=pick([1,1.5,2,3,4]), v=pick([1,2,3,4]);
        const data=[pick([2,4,6,8])*f*v,pick([1,1.5,2,3,4]),f,v];
        if(data.every((x,i)=>x===values[i])) data[1]=data[1]===2?3:2;
        set(data);
      }
      if(e.target.matches('[data-help]')) {
        const [a,d,f,v]=values;
        steps.querySelector('[role=status]').innerHTML=stage?
          'Разделите точное время на коэффициент скорости　'+fraction(fmt(a)+' · '+fmt(d),fmt(f)+' · '+fmt(v)):
          'Умножьте на коэффициент глубины и разделите на коэффициент частоты　'+fraction(fmt(a)+' · '+fmt(d),fmt(f));
      }
    };
    steps.onsubmit=e=>{
      e.preventDefault();
      const raw=e.target.elements.answer.value.trim().replace(',','.');
      const msg=steps.querySelector('[role=status]');
      if(!/^\d+(\.\d+)?$/.test(raw)) {msg.textContent='Введите число секунд.';return;}
      window.sborkaStudy?.record('sound',values.join(' / ')+':шаг '+(stage+1),raw,Number(raw)>0 && Math.abs(Number(raw)-times[stage])<=.0050000001);
      if(Math.abs(Number(raw)-times[stage])>.0050000001 || Number(raw)<=0) {
        msg.textContent=stage?'Файл уже готов. Учтите только изменение скорости передачи.':
          'Пока используйте скорость канала А. Проверьте, какой из двух коэффициентов уменьшает объём.';
        return;
      }
      stage++;
      draw();
      steps.querySelector('input,button')?.focus({preventScroll:true});
    };
    if(saved && Array.isArray(saved.values) && saved.values.length===4 && saved.values.every(Number.isFinite)){
      set(saved.values);
      if(times && [1,2].includes(saved.stage)){stage=saved.stage;draw();}
    }else update();
  }
  return {page,mount};
})();
