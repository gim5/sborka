---
name: sborka-python
description: Изменение курса Python в «Сборке», генерация заданий, тесты, маршруты, конспекты и исполнение примеров в Pyodide.
---

# Курс Python

1. Открой [инструкцию курса](../../../tests/python/README.md) и ближайшее занятие. Для 8 класса используй также `sborka-bosova-8`.
2. В `trainers/python/guide.js` проверь порядок `routeIds`, определения и образцы для тетради. Сохрани id и ключ `sborka.python.v1`. Для пошаговых схем проверь `trainers/python/lab.js`.
3. Правь задания в `tests/python/build.py`. Пересчитай примеры, проверь ограничения и подсказки. Генерируй `trainers/python/lessons.js` вместе с изменением исходника.
4. Из корня выполни `python -B tests/python/build.py` и `python -B tests/python/verify.py`. Проверь diff генерации. Для работающего локального сайта запусти `python -B tests/python/browser.py` с адресом `SBORKA_URL`, заканчивающимся на `/sborka/`.
5. На карте и в занятии проверь прямой вход, запуск кода и возврат. При изменении конспектов проверь печать и рабочий лист выбранного комплекта.
