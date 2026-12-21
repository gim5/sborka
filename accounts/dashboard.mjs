import {historyView} from './history.mjs';
import {materials} from './materials.mjs';

function lastPage(report,hub) {
  try {
    const [url,title] = JSON.parse((hub.active && hub.storage.getItem('resume')) || report.state?.resume?.[0]);
    if (typeof url === 'string' && url.startsWith('#/') && url !== '#/cabinet') return [url,title];
  } catch {}
  const activity = report.results[0]?.activity || '';
  const exam = activity.match(/^ege:№ (\d+):задача (\d+)$/);
  if (exam) return ['#/ege/'+exam[1]+'/'+exam[2],'ЕГЭ № '+exam[1]+' – задача '+exam[2]];
  const area = activity.split(':')[0];
  if (Object.hasOwn(materials,area)) return [...materials[area]].reverse();
}

export function dashboard(home,report,hub) {
  const box = selector => home.querySelector(selector);
  const results = report.results;
  const solved = results.filter(r=>r.solved).length;
  const resume = lastPage(report,hub);
  box('.resume').innerHTML = '<div><small></small><strong></strong></div><a></a>';
  box('.resume small').textContent = resume ? 'Последнее занятие' : 'Самостоятельная работа';
  box('.resume strong').textContent = resume?.[1] || 'Тренажёры';
  box('.resume a').textContent = resume ? 'Продолжить →' : 'Выбрать →';
  box('.resume a').href = resume?.[0] || '#/train';

  const metrics = [
    ['Решено',solved],
    ['С ошибками',results.filter(r=>!r.solved && r.correct===false).length],
    ['Без проверки',results.filter(r=>r.correct===null).length],
    ['Попыток',results.reduce((total,r)=>total+r.tries,0)]
  ];
  box('.numbers').replaceChildren();
  for (const [label,value] of metrics) {
    const tile = document.createElement('div');
    const count = document.createElement('strong');
    count.textContent = value;
    tile.append(count,label);
    box('.numbers').append(tile);
  }
  box('.badges').replaceChildren();
  for (const [goal,name] of [[1,'Первое решение'],[10,'Десятка'],[50,'Полсотни']]) {
    const badge = document.createElement('div');
    badge.className = solved>=goal ? 'earned' : '';
    badge.innerHTML = '<svg width="32" height="32" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M7 1h2v3h2v2h4v2h-2v2h-2v2h1v3h-2v-1H9v-1H7v1H6v1H4v-3h1v-2H3V8H1V6h4V4h2z"/></svg><b></b><small></small>';
    badge.querySelector('b').textContent = name;
    badge.querySelector('small').textContent = solved>=goal ? 'Получено' : Math.min(solved,goal)+' из '+goal;
    box('.badges').append(badge);
  }
  const history = box('#study-results');
  historyView(history,results);
  history.querySelector('h3').textContent = 'История ответов';
  if (results.length) history.querySelector('p').remove();
}
