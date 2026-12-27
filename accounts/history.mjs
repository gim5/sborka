import {materials} from './materials.mjs';
const titles = {network:'Компьютерные сети',ege:'ЕГЭ',oge:'ОГЭ',bank:'Банк заданий',quiz:'Урок',sieve:'Решето',dict:'Словари',six:'ОГЭ № 6',course:'Python',practice:'Практика'};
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
      label.textContent = (r.correct===null ? 'Ответ – ' : r.correct ? '✓ ' : '× ') + (materials[area]?.[0] || titles[area] || area) + ' – ' + parts.join(' / ');
      label.style.cssText = 'cursor:pointer;overflow-wrap:anywhere;padding:8px 0;color:'+(r.correct===null?'#dce4ef':r.correct?'#91deb4':'#ffb398');
      const meta = document.createElement('small');
      meta.textContent = (r.correct===null?'Без проверки':r.correct?'Верно':r.solved?'Последняя попытка неверна, ранее решено':'Неверно')+
        ' – попыток: '+r.tries+' – '+new Date(r.checked_at).toLocaleString('ru-RU');
      const answer = document.createElement('pre');
      answer.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:16rem;overflow:auto';
      answer.textContent = r.answer;
      line.append(label,meta,answer);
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
