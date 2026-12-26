const winterLesson = {
  title: 'Новогодняя почта на Python',
  route: '/class/11/lessons/winter-python',
  get logo() {
    return `
      <svg class="sl-logo" viewBox="0 0 80 80" fill="none" stroke-width="4" stroke-linejoin="round" aria-hidden="true">
        <path stroke="#82ddc3" d="M40 14 22 37h9L14 56h52L49 37h9Z"/>
        <path fill="#292339" stroke="#ffb569" d="M20 46h40v26H20z M20 46l20 15 20-15"/>
        <path fill="#ffda87" d="M40 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/>
      </svg>`;
  },
  card() {
    return `<a class="sl-card" href="#${this.route}">${this.logo}<strong>${this.title}</strong>${icon('arrow')}</a>`;
  },
  page() {
    import('../trainers/python/winter-lab.js?v=52').then(({mount}) => {
        const root = document.querySelector('#mailLab');
        if (root && !root.dataset.ready) {
          root.dataset.ready = '1';
          window.pythonUnmount = mount(root, this.logo);
        }
      }).catch(error => {
        console.error(error);
        const root = document.querySelector('#mailLab');
        if (root) root.textContent = 'Не удалось открыть урок. Обнови страницу.';
      });
    return '<section id="mailLab">Загрузка урока…</section>';
  }
};
