'use strict';
const turtleTrainer = {
  page: () => '<section id="t6" aria-label="Черепаха">Загрузка занятия…</section>',
  mount(root, bank) {
    const node = root.querySelector('#t6');
    let dispose;
    import('./turtle/lesson.mjs?v=6')
      .then(({ mount }) => {
        if (node.isConnected) dispose = mount(node, bank);
      })
      .catch((error) => {
        console.error(error);
        node.textContent = 'Не удалось открыть занятие. Обнови страницу.';
      });
    return () => {
      dispose?.();
      dispose = null;
    };
  },
};
