const lessonUI = (() => {
  function reveal(result) {
    requestAnimationFrame(() => {
      if (!result.isConnected || !result.textContent) return;
      const rect = result.getBoundingClientRect();
      const view = window.visualViewport;
      const top = view?.offsetTop ?? 0;
      const height = view?.height ?? innerHeight;
      if (rect.top >= top && rect.bottom <= top + height) return;
      const delta = rect.top < top || rect.height > height - 24
        ? rect.top - top - 12 : rect.bottom - top - height + 12;
      window.scrollBy({top:delta, behavior:'instant'});
    });
  }

  function steps(rail) {
    const buttons = [...rail.querySelectorAll('button')];
    const current = buttons.find(b => b.hasAttribute('aria-current')) || buttons[0];
    if (!current) return;
    for (const button of buttons) button.tabIndex = button === current ? 0 : -1;
    rail.classList.add('lesson-steps');
    const host = rail.parentElement;
    if (host.matches('.rLab,.sixlab')) {
      const position = (buttons.indexOf(current) + 1) + ' из ' + buttons.length;
      const menu = host.querySelector('#contents, [data-cmd="open"]');
      if (menu) {
        menu.setAttribute('aria-haspopup','dialog');
        menu.setAttribute('aria-label','Содержание урока. Карточка ' + position);
        menu.title = 'Содержание урока. Карточка ' + position;
      }
      rail.setAttribute('aria-label','Карточка ' + position);
      rail.setAttribute('role','navigation');
      let count = rail.previousElementSibling;
      if (!count?.classList.contains('lesson-position')) {
        count = document.createElement('span');
        count.className = 'lesson-position';
        count.setAttribute('aria-hidden','true');
        rail.before(count);
      }
      count.textContent = position;
    }
    requestAnimationFrame(() => {
      if (!current.isConnected) return;
      const box = rail.getBoundingClientRect(), item = current.getBoundingClientRect();
      if (item.left < box.left + 4 || item.right > box.right - 4)
        rail.scrollLeft += item.left - box.left - (box.width - item.width) / 2;
    });
    rail.onkeydown = event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const i = buttons.indexOf(event.target);
      const next = new Map([['ArrowLeft',i-1],['ArrowRight',i+1],['Home',0],['End',buttons.length-1]]);
      if (!next.has(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      const target = buttons[next.get(event.key)];
      if (!target || target === current) return;
      target.click();
      host.querySelector('.lesson-steps button[tabindex="0"]')?.focus({preventScroll:true});
    };
  }
  function contents(dialog) {
    dialog.showModal();
    const item = dialog.querySelector('[aria-current="step"]');
    if (item) {
      item.focus({preventScroll:true});
      item.scrollIntoView({block:'center'});
    }
  }

  function tabs(lesson) {
    const group = lesson.querySelector('.sl-tabs,.sv-bar');
    if (!group) return;
    const items = [...group.querySelectorAll('button[data-tab],button[data-lctab]')];
    if (!items.length) return;
    group.setAttribute('role','group');
    group.setAttribute('aria-label','Разделы урока');
    group.addEventListener('keydown', event => {
      const i = items.indexOf(event.target);
      if (i < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const next = new Map([['ArrowLeft',i-1],['ArrowRight',i+1],['Home',0],['End',items.length-1]]);
      const target = items[next.get(event.key)];
      if (!target || target === event.target) return;
      event.preventDefault();
      target.click();
      target.focus();
    });
  }

  function editor(area, run) {
    area.spellcheck = false;
    area.wrap = 'off';
    area.autocapitalize = 'off';
    area.setAttribute('aria-description', 'Ctrl + Enter — запуск. Tab — отступ. Для выхода из редактора нажми Escape, затем Tab.');
    area.title = area.getAttribute('aria-description');
    run.setAttribute('aria-keyshortcuts', 'Control+Enter Meta+Enter');
    let leave = false;
    area.onblur = () => { leave = false; };
    area.onkeydown = event => {
      if (event.isComposing || area.readOnly) return;
      const key = event.key;
      if (key === 'Escape') { leave = true; return; }
      if (leave && key === 'Tab') return;
      leave = false;
      if (key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        if (!event.repeat && !run.hasAttribute('data-running')) run.click();
        return;
      }
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          (key !== 'Enter' && key !== 'Tab')) return;
      const line = area.value.slice(0,area.selectionStart).split('\n').pop();
      const indent = line.match(/^ */)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
      if (key === 'Enter' && !indent) return;
      event.preventDefault();
      area.setRangeText(key === 'Tab' ? '    ' : '\n' + indent,area.selectionStart,area.selectionEnd,'end');
      area.dispatchEvent(new Event('input',{bubbles:true}));
    };
  }

  function execution(root, area, primary, launch, interrupt) {
    const run = root.querySelector('#run');
    const original = run.innerHTML;
    const terminal = root.querySelector('.desk output');
    editor(area,run);
    run.onclick = () => run.hasAttribute('data-running') ? interrupt() : launch();
    return busy => {
      primary.disabled = busy;
      if (busy === run.hasAttribute('data-running')) return;
      run.toggleAttribute('data-running',busy);
      run.innerHTML = busy ? '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><rect fill="currentColor" x="3" y="3" width="12" height="12" rx="2"/></svg>Остановить' : original;
      run.title = busy ? 'Остановить программу' : 'Запустить (Ctrl + Enter)';
      terminal.setAttribute('aria-busy',String(busy));
    };
  }

  function display(root) {
    let timer;
    function update() {
      const button = root.querySelector('#expand');
      if (!button) return;
      const expanded = root.classList.contains('wide') || document.fullscreenElement === root;
      button.title = expanded ? 'Свернуть' : 'На весь экран';
      button.setAttribute('aria-label',button.title);
      button.setAttribute('aria-pressed',String(expanded));
      button.querySelector('path')?.setAttribute('d',expanded ?
        'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6' : 'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6');
    }
    function wide(on) {
      clearTimeout(timer);
      root.classList.toggle('wide',on);
      document.body.classList.toggle('recWide',on);
      update();
    }
    const change = () => wide(false);
    const escape = e => {
      if (e.key === 'Escape' && !root.querySelector('dialog[open]')) wide(false);
    };
    document.addEventListener('fullscreenchange',change);
    document.addEventListener('keydown',escape);
    return {
      bind() {
        update();
        const button = root.querySelector('#expand');
        button.onclick = () => {
          if (document.fullscreenElement) return document.exitFullscreen();
          if (root.classList.contains('wide')) return wide(false);
          if (!document.fullscreenEnabled) return wide(true);
          const fallback = () => {
            if (button.isConnected && !document.fullscreenElement) wide(true);
          };
          timer = setTimeout(fallback,450);
          root.requestFullscreen().catch(fallback);
        };
      },
      destroy() {
        document.removeEventListener('keydown',escape);
        document.removeEventListener('fullscreenchange',change);
        wide(false);
      }
    };
  }
  return {reveal, steps, contents, tabs, editor, execution, display};
})();


function confirmStudyChange(message, action, apply) {
  const dialog = document.createElement('dialog');
  dialog.className = 'ui-dialog';
  dialog.setAttribute('aria-labelledby', 'study-question');
  dialog.innerHTML = `<form method="dialog" class="ui-stack">
    <strong id="study-question"></strong>
    <div class="ui-row"><button class="ui-button secondary" autofocus>Отмена</button>
    <button class="ui-button danger" value="yes"></button></div></form>`;
  dialog.querySelector('strong').textContent = message;
  dialog.querySelector('.danger').textContent = action;
  const route = location.hash;
  dialog.onclose = () => {
    dialog.remove();
    if (location.hash === route && dialog.returnValue === 'yes') apply();
  };
  (document.fullscreenElement || document.body).append(dialog);
  dialog.showModal();
}
