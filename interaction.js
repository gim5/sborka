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
  return {reveal, steps};
})();
