import {materials} from './materials.mjs';
const titles = {network:'Компьютерные сети',ege:'ЕГЭ',oge:'ОГЭ',bank:'Банк заданий',quiz:'Урок',sieve:'Решето',dict:'Словари',six:'ОГЭ № 6',course:'Python',practice:'Практика'};
const examTopics={ege:['Графы и таблицы','Таблицы истинности','Базы данных','Кодирование сообщений','Двоичные алгоритмы','Исполнитель Черепаха','Изображение и звук','Перебор слов','Электронные таблицы','Поиск в тексте','Кодирование информации','Машина Тьюринга','IP-адреса и маски','Системы счисления','Логические выражения','Рекурсия','Обработка последовательностей','Динамическое программирование','Первый ход в игре','Стратегия победы','Анализ игровых позиций','Параллельные процессы','Программы исполнителя','Обработка строк','Делители чисел','Сортировка и отбор','Анализ данных'],oge:["Кодирование текста и объём данных", "Шифрование и декодирование", "Логические выражения", "Кратчайший путь", "Команды исполнителя", "Анализ программы", "Адрес файла в интернете", "Поисковые запросы", "Подсчёт путей", "Системы счисления", "Поиск по содержимому файлов", "Поиск файлов по свойствам"]};
const banks = new Map();
const root = new URL('../',import.meta.url);
function bank(path) {
  if (!banks.has(path)) banks.set(path,fetch(new URL('preparation/'+path,root))
    .then(r=>{if(!r.ok) throw Error(); return r.json();})
    .catch(e=>{banks.delete(path);throw e;}));
  return banks.get(path);
}

// Keep in sync with fingerprint() in trainers/ege-variant.js.
function reference(item) {
  let hash=2166136261;
  const text=JSON.stringify(item);
  for(let i=0;i<text.length;i++) hash=Math.imul(hash^text.charCodeAt(i),16777619);
  return (hash>>>0).toString(36);
}

async function lookup(area,n,id) {
  if(area==='oge') {
    const data=await bank('oge.json');
    if(data.sections[n-1]?.taskIds.includes(id)) return data.tasks[id];
    return;
  }
  const key=n>=19 && n<=21?'19-21':String(n);
  const data=await bank('ege/'+key+'.json');
  const pool=[...data[key],...(data[key+'-archive']||[])];
  const pos=/^задача ([1-9]\d*)$/.exec(id);
  if(pos) return pool[Number(pos[1])-1];
  const matches=pool.filter(item=>reference(item)===id);
  if(matches.length===1) return matches[0];
}

function exercise(line,area,n,id) {
  const block=document.createElement('div');
  block.style.cssText='max-width:100%;overflow:auto;margin:12px 0;line-height:1.55';
  line.append(block);
  let loaded=false;
  line.addEventListener('toggle',async()=>{
    if(!line.open || loaded)return;
    loaded=true;
    block.textContent='Загрузка условия…';
    try {
      const item=await lookup(area,n,id);
      if(!item){block.textContent='Эта версия задания недоступна в банке.';return;}
      const body=item.parts ? (n===19?'':item.parts[19])+item.parts[n] : item.body;
      const template=document.createElement('template');
      // HTML comes only from the published bank. Never interpret learner responses as markup.
      template.innerHTML=body;
      for(const img of template.content.querySelectorAll('img')) {
        img.src=new URL(img.getAttribute('src'),root);
        img.style.cssText='max-width:100%;height:auto';
      }
      for(const link of template.content.querySelectorAll('a[href]')) link.href=new URL(link.getAttribute('href'),root);
      for(const cell of template.content.querySelectorAll('td,th')) cell.style.cssText='border:1px solid #767e89;padding:4px 8px';
      block.replaceChildren(template.content);
      for(const file of item.files||[]) {
        const a=document.createElement('a');
        a.href=new URL(file.path,root);
        a.textContent=file.name;
        a.target='_blank'; a.rel='noopener noreferrer';
        a.style.cssText='display:block;color:#91dfff';
        block.append(a);
      }
      const expected=area==='oge'?item.answer?.accepted?.[0]:item.answers?.[n]??item.answer;
      if(expected!=null){
        const key=document.createElement('p');
        key.style.cssText='color:#91deb4;white-space:pre-wrap';
        key.textContent='Правильный ответ: '+expected;
        block.append(key);
      }
    } catch {
      block.textContent='Не удалось загрузить условие. Закрой и раскрой задание ещё раз.';
      loaded=false;
    }
  });
}

export function historyView(box, results) {
  const heading = document.createElement('h3');
  heading.textContent = 'Прогресс';
  const summary = document.createElement('p');
  const checked = results.filter(r=>r.correct!==null).length;
  const solved = results.filter(r=>r.solved).length;
  summary.textContent = results.length ? 'Решено: '+solved+' из '+checked+' – Без проверки: '+(results.length-checked)+' – Попыток: '+results.reduce((n,r)=>n+r.tries,0) : 'Проверенных ответов пока нет.';
  box.replaceChildren(heading,summary);
  let page = 0;
  function next() {
    for (const r of results.slice(page,page+20)) {
      const [area,...parts] = r.activity.split(':');
      const line = document.createElement('details'), label = document.createElement('summary');
      const n=Number(/^№ (\d+)$/.exec(parts[0])?.[1]);
      const topic=Object.hasOwn(examTopics,area) && examTopics[area][n-1];
      const position=/^задача [1-9]\d*$/.test(parts[1])?' / '+parts[1]:'';
      const title=topic ? titles[area]+' № '+n+' – '+topic+position :
        (materials[area]?.[0] || titles[area] || area) + ' – ' + parts.join(' / ');
      label.textContent=(r.correct===null?'Ответ – ':r.correct?'✓ ':'× ')+title;
      label.style.cssText = 'cursor:pointer;overflow-wrap:anywhere;padding:12px 0;color:'+(r.correct===null?'#dce4ef':r.correct?'#91deb4':'#ffb398');
      const meta = document.createElement('small');
      meta.textContent = (r.correct===null?'Без проверки':r.correct?'Верно':r.solved?'Последняя попытка неверна, ранее решено':'Неверно')+
        ' – попыток: '+r.tries+' – '+new Date(r.checked_at).toLocaleString('ru-RU');
      const answer = document.createElement('pre');
      answer.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:16rem;overflow:auto';
      answer.textContent = 'Ответ ученика: '+r.answer;
      line.append(label,meta);
      if(topic && parts[1]) exercise(line,area,n,parts[1]);
      line.append(answer);
      box.append(line);
    }
    page+=20;
    if (page<results.length) {
      const more = document.createElement('button');
      more.textContent='Ещё';
      more.onclick=()=>{ more.remove(); next(); };
      box.append(more);
    }
  }
  next();
}
