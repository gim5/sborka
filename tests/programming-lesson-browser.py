"""Приёмка новой оболочки на реальном сайте и регрессия эталонов.
Из корня: python tests/programming-lesson-browser.py
Для сохранения снимков: SBORKA_SCREENSHOTS=/tmp/lesson-shots ...
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import os, shutil

repo = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=repo))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
shots = os.getenv('SBORKA_SCREENSHOTS')
visual_only = os.getenv('SBORKA_VISUAL_ONLY') == '1'
if shots:
    Path(shots).mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
    binary = os.getenv('SBORKA_CHROMIUM')
    browser = pw.chromium.launch(**({'executable_path':binary} if binary else {}), args=['--no-sandbox'])
    p = browser.new_page(viewport={'width':1024,'height':768})
    p.set_default_timeout(90000)
    errors=[]
    p.on('pageerror', lambda e: errors.append(str(e)))

    def route(name):
        p.goto(url+'#/class/11/lessons/'+name)
        p.reload()
        p.wait_for_selector('.rLab article h1')
    def assert_fit(root='.rLab', projector=True):
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), p.url
        assert p.locator(root+' .foot .primary').is_visible()
        if projector and p.viewport_size['width'] == 1024:
            assert p.locator(root+' .foot .primary').bounding_box()['y']+p.locator(root+' .foot .primary').bounding_box()['height'] <= 768, p.locator(root+' article h1').inner_text()
    def step(name):
        p.locator('.rail [data-step="'+name+'"]').click()
    def preview():
        p.goto(url+'#/class/11/lessons/python')
        p.reload()
        p.wait_for_selector('#main')
        p.evaluate("""async() => {
          const root=document.createElement('section');root.id='template-preview';
          document.querySelector('#main').replaceChildren(root);
          const {mount}=await import('./tests/programming-lesson-fixture.js');
          window.previewUnmount=mount(root);
        }""")
        p.wait_for_selector('#template-preview article h1')
    def shot(name):
        if shots: p.screenshot(path=str(Path(shots)/(name+'.png')), full_page=True)

    for w,h in [(1024,768),(375,812),(320,740),(1366,768)]:
        p.set_viewport_size({'width':w,'height':h})
        for name in ['product','permutations']:
            route(name)
            assert p.locator('.bar .tag').inner_text()=='ЕГЭ № 8'
            assert p.locator('header .show-material').is_visible()
            assert p.locator('.bar a').get_attribute('href')=='#/class/11/lessons/python'
            assert_fit(projector=False)
            # Находим карточку с настоящим редактором.
            for el in p.locator('.rail [data-step]').all():
                el.click()
                if p.locator('.desk textarea').count(): break
            assert p.locator('.desk .terminal').inner_text()=='Терминал'
            assert p.locator('.desk .tools').inner_text().startswith('main.py')
        preview()
        for id in ['theory','example','fields','practice','independent']:
            step(id)
            assert_fit('#template-preview')
            assert p.locator('.bar .tag').count()==0
            assert p.locator('header .show-material').is_hidden()
            assert p.locator('.bar #expand').is_visible()
            assert not p.get_by_role('button',name='Доп',exact=True).count()
        step('example')
        shot('example-'+str(w))

    print('Layout checks passed', flush=True)
    p.set_viewport_size({'width':1024,'height':768})
    preview()
    step('example')
    if not visual_only:
        p.locator('#run').click()
        p.wait_for_function("document.querySelector('.desk output').textContent.trim()==='12'")
        p.locator('.stdin textarea').fill('10')
        p.locator('#run').click()
        p.wait_for_function("document.querySelector('.desk output').textContent.trim()==='15'")
    step('fields')
    p.locator('.primary').click()
    assert p.locator('.demo input[aria-invalid=true]').count()==2
    inputs=p.locator('.demo input')
    inputs.nth(0).fill('10'); inputs.nth(1).fill('12')
    p.locator('.primary').click()
    p.wait_for_selector('.demo output.ok')
    step('practice')
    p.locator('.editor textarea').fill('print(8)')
    if not visual_only:
        p.locator('.primary').click()
        p.wait_for_selector('.desk output.error')
        # Реальный Python должен отклонить константу на дополнительных тестах.
        p.locator('.editor textarea').fill('a = int(input())\nprint(a * 2)')
        p.locator('.primary').click()
        p.wait_for_selector('.desk output.ok')
        step('independent')
        p.locator('.primary').click()
        p.wait_for_selector('.desk output.error')
        p.locator('.editor textarea').fill('print(int(input()) + 1)')
        p.locator('.primary').click()
        p.wait_for_selector('.desk output.ok')
    else:
        p.locator('.editor textarea').fill('a = int(input())\nprint(a * 2)')
    print('Python and answer tests passed' if not visual_only else 'Answer tests passed', flush=True)
    step('practice')
    assert p.input_value('.editor textarea')=='a = int(input())\nprint(a * 2)'
    p.locator('#restore').click()
    p.get_by_role('button',name='Отмена',exact=True).click()
    assert p.input_value('.editor textarea')=='a = int(input())\nprint(a * 2)'
    preview()
    assert p.locator('article h1').inner_text()=='Удвоение числа'
    assert p.input_value('.editor textarea')=='a = int(input())\nprint(a * 2)'
    p.locator('#contents').click()
    assert p.locator('dialog[open]').is_visible()
    p.locator('dialog #totals').click()
    assert ('Решено 1 из 3' if visual_only else 'Решено 3 из 3') in p.locator('article').inner_text()
    p.locator('#back').click()
    assert p.locator('article h1').inner_text()=='Удвоение числа'
    print('Progress, restore and totals passed', flush=True)
    p.locator('#expand').click()
    p.wait_for_function("document.fullscreenElement || document.querySelector('.rLab').classList.contains('wide')", timeout=5000)
    p.locator('#expand').click()
    p.wait_for_function("!document.fullscreenElement && !document.querySelector('.rLab').classList.contains('wide')", timeout=5000)
    # Отдельно проверяем Escape для резервного полнооконного режима,
    # в headless системный Escape не всегда доставляется браузеру как физическая клавиша.
    p.evaluate("Object.defineProperty(document,'fullscreenEnabled',{value:false,configurable:true})")
    p.locator('#expand').click()
    p.wait_for_function("document.querySelector('.rLab').classList.contains('wide')", timeout=5000)
    p.keyboard.press('Escape')
    p.wait_for_function("!document.querySelector('.rLab').classList.contains('wide')", timeout=5000)
    p.evaluate("delete document.fullscreenEnabled")
    p.locator('#contents').click()
    p.locator('#reset').click()
    p.get_by_role('button',name='Сбросить',exact=True).click()
    p.wait_for_function("document.querySelector('article h1').textContent==='Число или строка?'")
    # Выход из нового шаблона не лишает остальные разделы прежней кнопки показа.
    p.evaluate("window.previewUnmount()")
    p.goto(url+'#/class/11/lessons/product')
    p.wait_for_selector('#product8 article h1')
    assert p.locator('header .show-material').is_visible()
    assert not errors, errors
    browser.close()
server.shutdown()
print('PASS: эталоны, 4 размера, терминал, поля, прогресс, итоги, сброс и полноэкранный режим' + ('; Python не запускался' if visual_only else '; реальный Python проверен'))
