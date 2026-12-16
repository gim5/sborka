const pythonCatalog = {
  stepikTitle: 'Практикум по Python',

  page(arrow) {
    return `
      <section class="python-catalog" aria-labelledby="python-catalog-title">
        <h1 id="python-catalog-title">Курсы Python</h1>
        <div class="python-catalog-grid">
          <a class="python-catalog-card" href="#/train/python" aria-labelledby="python-school-title">
            <img class="python-catalog-art" src="trainers/python/school.webp" alt="">
            <div class="python-catalog-card-body">
              <p class="python-catalog-grade">8 класс</p>
              <h2 id="python-school-title">От алгоритма к программе</h2>
              <p>Школьный курс из 24 занятий. От команд робота до обработки данных на Python.</p>
              <span class="python-catalog-action" aria-hidden="true">Открыть курс ${arrow}</span>
            </div>
          </a>
          <a class="python-catalog-card" href="#/python/stepik" aria-labelledby="python-stepik-title">
            <img class="python-catalog-art" src="trainers/python/stepik.webp" alt="">
            <div class="python-catalog-card-body">
              <p class="python-catalog-grade">10–11 классы</p>
              <h2 id="python-stepik-title">${this.stepikTitle}</h2>
              <p>Задания из курса Stepik для работы на уроках.</p>
              <span class="python-catalog-action" aria-hidden="true">Открыть практикум ${arrow}</span>
            </div>
          </a>
        </div>
      </section>`;
  },

  stepik() {
    return `
      <section class="python-catalog python-catalog-course" aria-labelledby="python-stepik-heading">
        <div class="python-catalog-course-copy">
          <p class="python-catalog-grade">10–11 классы</p>
          <h1 id="python-stepik-heading">${this.stepikTitle}</h1>
          <p>Задания из курса Stepik появятся здесь позже.</p>
        </div>
        <img class="python-catalog-art" src="trainers/python/stepik.webp" alt="">
      </section>`;
  },
};
