# Дизайн-система «Сборки»

Источник значений — [design.css](design.css). Он подключён в конце head. Для отдельного документа подключи его относительным путём и задай для body фон var(--bg) и цвет var(--text). Внутри сайта используй существующую .shell (1192 px), для чтения .ui-copy (860 px). Один h1, разделы h2, названия карточек h3. Основной текст Inter 400, 1rem, интервал 1.55, подпись .ui-caption, заголовки 590–620, действия 650. Сохраняй регистр исходного текста. Для кода используй pre.ui-code с локальной прокруткой.

## Цвета и размеры

| Область | Переменные |
|---|---|
| Обложки 7–11 | --grade7 … --grade11 |
| Ссылки 8 и 9 | --grade8-link, --grade9-link |
| ЕГЭ, ОГЭ, ВПР | --ege, --oge, --vpr7, --vpr8 |
| Фон, карточка, подсказка, ввод | --bg, --panel, --raised, --inset |
| Разделитель, контур поля, фокус | --line, --control-line, --focus |
| Текст и подпись | --text, --muted |
| Результат | --success, --error, --warning |

На контейнере класса ставь grade-7 … grade-11, на экзаменационном разделе oge, vpr-seven или vpr-eight. По умолчанию действует ЕГЭ. Сохраняй сетку на обложках и объёмные иллюстрации. Цвета рисунков и подсветку синтаксиса подбирай отдельно от интерфейса.

Шаг 4 px, переменные --s1 … --s6 и --s8. Между кнопками от 8 px. Радиус поля 10 px, карточки 16 px. На ширине до 720 px уменьшаются поля карточки, строки переносятся. Длительности --fast и --slow, при reduced-motion действия должны завершаться без ожидания анимации.

## Пример сборки

```html
<section class="ui-card ui-stack ui-copy grade-9">
  <h2>Проверка</h2>
  <div class="ui-tabs" role="group" aria-label="Режим">
    <button type="button" aria-pressed="true">Теория</button>
    <button type="button" aria-pressed="false">Практика</button>
  </div>
  <label>Способ <select class="ui-field"><option>Вручную</option><option>В программе</option></select></label>
  <label>Ответ <input class="ui-field" aria-describedby="feedback"></label>
  <div class="ui-row">
    <button type="button" class="ui-button">Проверить</button>
    <button type="button" class="ui-button secondary">Пропустить</button>
    <button type="button" class="ui-button danger">Сбросить</button>
  </div>
  <output id="feedback" class="ui-success" role="status">Верно</output>
  <label class="ui-choice"><input type="checkbox">Показать пример</label>
  <label class="ui-choice"><input type="checkbox" role="switch">Звук</label>
  <label class="ui-choice"><input type="radio" name="level">Базовый</label>
  <details class="ui-hint"><summary>Подсказка</summary>Проверь порядок действий.</details>
  <progress class="ui-progress" aria-label="Задания" max="4" value="1"></progress>
  <span class="ui-loading" role="status">Загрузка</span>
  <dialog class="ui-dialog" aria-label="Сброс"><form method="dialog"><button class="ui-button">Отмена</button></form></dialog>
</section>
```

Пример показывает разметку. Обработчики привяжи к текущему занятию. Для смены режима обновляй aria-pressed и видимую панель вместе. Для кнопки с SVG добавь icon-only и aria-label. При загрузке устанавливай disabled и aria-busy="true", восстанавливай оба в finally. Для ошибки применяй ui-error и aria-invalid на поле, для предупреждения ui-warning. Всегда сообщай результат текстом. Подтверждение сброса открывай через showModal(), возвращай фокус инициатору. Проверяй Escape и Tab.

Перед публикацией сравни 320, 390 и 1366 px, масштаб 200%, клавиатуру, контраст текста от 4.5:1 и значимых границ от 3:1. Цель нажатия от 44 × 44 px. Проверь пустой ввод, ошибку, успех и повторную попытку.

## Демонстрация учебного материала

Используй общие projector.js и projector.css. Для нового маршрута проверь видимость кнопки и выход при переходе в каталог. Alt + P включает показ, Alt + плюс или минус меняет масштаб от 100 до 200 %, Escape завершает показ. У презентаций работают собственные полноэкранный режим и масштаб PDF. Панель не хранит данные ученика. Для подтверждения сброса используй confirmStudyChange из interaction.js.
