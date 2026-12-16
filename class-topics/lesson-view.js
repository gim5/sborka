// Keep the mounted lesson and its form state when changing presentation mode.
function mountLessonView(main, browserFullscreen = false) {
  const lesson = main.querySelector('[data-lesson]');
  if (!lesson) return;
  const title = lesson.querySelector('h1');
  const head = document.createElement('div');
  head.className = 'lesson-head';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.textContent = 'На весь экран';
  toggle.setAttribute('aria-haspopup','dialog');
  title.before(head);
  const sizing = document.createElement('div');
  sizing.className = 'lesson-sizing';
  sizing.setAttribute('role','group');
  sizing.setAttribute('aria-label','Размер текста');
  sizing.innerHTML = `<button type="button" aria-label="Уменьшить текст">А−</button>
    <button type="button" aria-label="Вернуть исходный размер" title="Вернуть исходный размер"></button>
    <button type="button" aria-label="Увеличить текст">А+</button>`;
  head.append(title,sizing,toggle);
  const [less,reset,more] = sizing.children;
  const key = 'sborka.lessonTextScale';
  let scale = 100;
  try {
    const saved = Number(localStorage.getItem(key));
    if ([80,90,100,110,120,130,140].includes(saved)) scale = saved;
  } catch {}
  function resize(value,save=true) {
    scale = value;
    lesson.style.setProperty('--lesson-scale',scale/100);
    reset.textContent = scale+'%';
    reset.setAttribute('aria-label',scale+'%. Вернуть исходный размер');
    less.disabled = scale===80;
    more.disabled = scale===140;
    if (!save) return;
    try { localStorage.setItem(key,String(scale)); } catch {}
  }
  less.onclick = ()=>resize(scale-10);
  more.onclick = ()=>resize(scale+10);
  reset.onclick = ()=>resize(100);
  resize(scale,false);

  const dialog = document.createElement('dialog');
  dialog.className = 'lesson-view';
  dialog.setAttribute('aria-label',title.textContent);
  lesson.after(dialog);
  let fullscreenRoot;
  if (browserFullscreen && document.fullscreenEnabled) {
    fullscreenRoot = document.createElement('div');
    lesson.before(fullscreenRoot);
    fullscreenRoot.append(lesson,dialog);
    fullscreenRoot.addEventListener('fullscreenchange', () => {
      if (dialog.open && document.fullscreenElement !== fullscreenRoot) dialog.close();
    });
  }
  toggle.onclick = async () => {
    if (dialog.open) return dialog.close();
    if (fullscreenRoot?.requestFullscreen) {
      toggle.disabled = true;
      try {
        await fullscreenRoot.requestFullscreen();
      } catch {
        // Keep the presentation dialog available when fullscreen is denied.
      } finally {
        toggle.disabled = false;
      }
      if (!fullscreenRoot.isConnected) return;
    }
    dialog.append(lesson);
    toggle.textContent = document.fullscreenElement === fullscreenRoot
      ? 'Выйти из полноэкранного режима'
      : 'Свернуть';
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.onclose = () => {
    if (fullscreenRoot && document.fullscreenElement === fullscreenRoot) {
      document.exitFullscreen().catch(() => {});
    }
    dialog.before(lesson);
    toggle.textContent = 'На весь экран';
    toggle.focus({preventScroll:true});
  };
}
