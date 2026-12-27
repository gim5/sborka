'use strict';

const trainerCatalog = (() => {
  let lastFilter = 'Все';
  const filters = ['Все', 'Основы', 'Python', 'ОГЭ', 'ЕГЭ'];
  // Число — ячейка в catalog.webp, строка — имя отдельной иллюстрации.
  const cards = [
    ['Python', '/train/turtle', 0, 'Черепаха', 'Постройте фигуры на Python и посчитайте точки', 'ЕГЭ № 6'],
    ['ОГЭ', '/class/9/lessons/algorithms-and-programs', 1, 'Анализ программы', 'Разберите ветвления, вычисления и подбор параметра A', 'ОГЭ № 6'],
    ['ОГЭ', '/train/graph-paths', 2, 'Пути в графе', 'Постройте граф и посчитайте пути между вершинами', 'ОГЭ № 9'],
    ['ЕГЭ', '/ege/sound', 3, 'Звук и каналы связи', 'Рассчитайте время передачи звукового файла', 'ЕГЭ № 7'],
    ['ЕГЭ', '/ege/robot', 4, 'Робот и монеты', 'Найдите наибольшую и наименьшую сумму монет на пути', 'ЕГЭ № 18'],
    ['Основы', '/train/pc', 'pc', 'Сборка компьютера', 'Подберите комплектующие и запустите компьютер'],
    ['Основы', '/train/network', 'network', 'Конструктор сетей', 'Изучите оборудование и соберите сеть двух кабинетов'],
    ['Основы', '/train/circuits', 'circuits', 'Конструктор логических схем', 'Соберите схему и изучите таблицу истинности'],
    ['Основы', '/train/powers', 5, 'Степени двойки', 'Найдите значение степени или её показатель'],
    ['Основы', '/train/logic', 6, 'Логические элементы', 'Управляйте платформами с помощью логической схемы', 'Игра на педобраз.рф'],
    ['Основы', '/class/10/practice/number-systems', 7, 'Системы счисления', 'Выберите тему и решите задачи на запись и перевод чисел', 'Практика, 10 класс']
  ];

  function card([category, path, art, title, description, label = category]) {
    const picture = typeof art === 'number'
      ? `<span class="trainer-art" style="background-position:${art % 3 * 50}% ${Math.floor(art / 3) * 50}%"></span>`
      : `<img class="trainer-art" src="trainers/${art}.webp" width="72" height="72" alt="">`;
    return `<a href="#${path}" class="ui-card" data-category="${category}">
      <span class="trainer-picture" aria-hidden="true">${picture}</span>
      <span class="trainer-copy"><small>${label}</small><strong>${title}</strong>
      <span class="ui-caption">${description}</span></span>${icon('arrow')}</a>`;
  }

  function page() {
    return `<section class="trainer-catalog" aria-labelledby="trainer-title">
      <div class="trainer-heading"><h1 id="trainer-title">Тренажёры</h1>
        <div class="ui-tabs trainer-filters" role="group" aria-label="Фильтр тренажёров">
          ${filters.map(label => `<button type="button" aria-controls="trainer-list" data-filter="${label}">${label}</button>`).join('')}
        </div>
        <select class="ui-field trainer-select" aria-label="Раздел тренажёров" aria-controls="trainer-list">
          ${filters.map(label => `<option value="${label}">${label === 'Все' ? 'Все разделы' : label}</option>`).join('')}
        </select>
      </div>
      <span class="trainer-status" role="status"></span>
      <div class="trainer-grid" id="trainer-list">${cards.map(card).join('')}</div>
      ${materials.train.length ? `<div class="subjects">${shelf('train','')}</div>` : ''}
    </section>`;
  }

  function mount(root) {
    const group = root.querySelector('.trainer-filters');
    const buttons = [...group.children];
    const dropdown = root.querySelector('.trainer-select');
    const links = root.querySelectorAll('.trainer-grid a');
    function select(label) {
      lastFilter = label;
      dropdown.value = label;
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === label));
      let count = 0;
      for (const link of links) {
        link.hidden = label !== 'Все' && link.dataset.category !== label && !(label === 'ЕГЭ' && link.hash === '#/train/turtle');
        if (!link.hidden) count++;
      }
      root.querySelector('.trainer-status').textContent = 'Показано материалов: ' + count;
      history.replaceState({...history.state, trainerFilter: label}, '');
    }
    dropdown.onchange = () => select(dropdown.value);
    group.onclick = e => {
      const button = e.target.closest('button');
      if (button) select(button.dataset.filter);
    };
    group.onkeydown = e => {
      const index = buttons.indexOf(e.target);
      const n = buttons.length;
      const next = {ArrowRight:(index + 1) % n, ArrowLeft:(index + n - 1) % n, Home:0, End:n - 1}[e.key];
      if (!Number.isInteger(next)) return;
      e.preventDefault();
      buttons[next].focus();
      select(buttons[next].dataset.filter);
    };
    const saved = history.state?.trainerFilter;
    select(filters.includes(saved) ? saved : lastFilter);
  }
  return {page, mount};
})();
