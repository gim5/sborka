// Общая панель для обычной страницы и самостоятельных лабораторных.
(() => {
  const app = document.querySelector('#main.shell');
  const header = document.querySelector('body > header');
  const launch = document.createElement('button');
  launch.className = 'show-material';
  launch.type = 'button';
  launch.title = 'Режим демонстрации (Alt + P)';
  launch.setAttribute('aria-label', launch.title);
  launch.setAttribute('aria-keyshortcuts', 'Alt+P');
  launch.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M7 21h10"/></svg>';
  header.querySelector('.header,.head').append(launch);
  const bar = document.createElement('div');
  bar.className = 'show-tools';
  bar.setAttribute('role','group');
  bar.setAttribute('aria-label','Демонстрация');
  bar.innerHTML = `<button aria-label="Уменьшить">−</button><output></output>
    <button aria-label="Увеличить">+</button><button>Выйти</button>`;
  header.after(bar);
  const [less, more, exit] = bar.querySelectorAll('button');
  let scale = 100;
  const active = () => document.body.classList.contains('showing-material');
  function resize(next) {
    scale = Math.min(200, Math.max(100, next));
    document.body.style.setProperty('--show-scale', scale / 100);
    bar.querySelector('output').textContent = scale + '%';
    less.disabled = scale === 100;
    more.disabled = scale === 200;
  }
  function toggle(on) {
    document.body.classList.toggle('showing-material', on);
    resize(on && innerWidth >= 900 ? 125 : 100);
    (on ? exit : launch).focus({preventScroll:true});
  }
  function sync() {
    if (active()) toggle(false);
    const path = location.hash.slice(1);
    launch.hidden = !!app && (!!app.querySelector('.programming-standard') || !/^\/(train\/|python\/stepik|ege\/(sound|robot)$|class\/\d+\/(lessons|practice|lab|test|slides)\/)/.test(path));
    header.classList.toggle('has-show', !launch.hidden);
  }
  function start() {
    const slides = app?.querySelector('.slides-viewer [data-action=fullscreen]');
    if (slides) slides.click();
    else toggle(!active());
  }
  launch.onclick = start;
  less.onclick = () => resize(scale - 25);
  more.onclick = () => resize(scale + 25);
  exit.onclick = () => toggle(false);
  document.addEventListener('keydown', e => {
    if (launch.hidden || e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey ||
        document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape' && active()) {
      toggle(false);
      return;
    }
    if (!e.altKey || e.composedPath().some(el => el.matches?.('input,textarea,select,[contenteditable]'))) return;
    if (e.code === 'KeyP') start();
    else if (active() && ['Equal','Minus'].includes(e.code)) resize(scale + (e.code === 'Equal' ? 25 : -25));
    else return;
    e.preventDefault();
  });
  if (app) {
    window.addEventListener('hashchange', sync);
    document.addEventListener('programming-lesson-modechange', sync);
  }
  sync();
})();
