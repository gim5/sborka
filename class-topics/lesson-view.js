// Keep the mounted lesson and its form state when changing presentation mode.
function mountLessonView(main) {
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
  head.append(title,toggle);

  const dialog = document.createElement('dialog');
  dialog.className = 'lesson-view';
  dialog.setAttribute('aria-label',title.textContent);
  lesson.after(dialog);
  toggle.onclick = () => {
    if (dialog.open) return dialog.close();
    dialog.append(lesson);
    toggle.textContent = 'Свернуть';
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.onclose = () => {
    dialog.before(lesson);
    toggle.textContent = 'На весь экран';
    toggle.focus({preventScroll:true});
  };
}
