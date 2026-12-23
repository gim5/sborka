function practiceParts(items) {
  return `<ol class="bank-parts">${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
}

function createPracticeBank({route, topic, grade, sections}) {
  const topicId = route.split('/').pop();
  const render = content => classTopics.detail(grade, topicId, 'practice', content);

  function page(path) {
    if (path === route) {
      const cards = Object.entries(sections).map(([key, {title, tasks}]) =>
        `<a href="#${route}/${key}/1"><span>${safe(title)}<small>${exerciseCountLabel(Object.keys(tasks).length, false)}</small></span>${icon('arrow')}</a>`
      ).join('');
      return {
        title: `Практика – ${topic}`,
        html: render(`<div class="course-links">${cards}</div>`)
      };
    }

    const [key, number] = path.slice(route.length + 1).split('/');
    const {title, tasks} = sections[key];
    const choices = Object.keys(tasks).map(id =>
      `<a href="#${route}/${key}/${id}" aria-label="Задача № ${id}"${number === id ? ' aria-current="page"' : ''}>${id}</a>`
    ).join('');
    const label = `Задача № ${number}`;
    return {title: `${title} – ${label}`, html: render(`
      <div class="bank-page">
        <a class="course-back" href="#${route}">${icon('arrow')}Все разделы практики</a>
        <h3>${safe(title)}</h3>
        <nav class="exercise-index bank-index" aria-label="Номера задач">${choices}</nav>
        <article class="exercise-card"><h2>${label}</h2><div class="exercise-content">${tasks[number]}</div></article>
      </div>`)};
  }

  function matches(path) {
    if (path === route) return true;
    if (!path.startsWith(route + '/')) return false;
    const parts = path.slice(route.length + 1).split('/');
    return parts.length === 2 && Object.hasOwn(sections, parts[0]) && Object.hasOwn(sections[parts[0]].tasks, parts[1]);
  }

  return {matches, page};
}
