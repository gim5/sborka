"""Run with CHROMIUM=/path/to/chrome python tests/loading.py."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import gzip, os, re
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=root))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page()
    page.set_default_timeout(10000)
    urls, errors = [], []
    page.on('request', lambda request: urls.append(request.url.removeprefix(url)))
    page.on('pageerror', lambda error: errors.append(str(error)))
    pattern = '**/class-topics/models.js*'
    page.route(pattern, lambda route: route.abort())
    page.goto(url, wait_until='networkidle')
    assert page.locator('.poster').count() == 5
    assert not any(x.startswith(('trainers/', 'practice/', 'preparation/', 'class-topics/')) for x in urls)
    assert 'fonts/inter.woff2' not in urls
    # Keep the first links ahead of the route catalog and independent of artwork.
    html = (root / 'index.html').read_bytes().replace(b'\r\n',b'\n')
    assert len(gzip.compress(html,compresslevel=5)) < 30000
    assert len(gzip.compress(html.split(b'const topics=[')[0],compresslevel=5)) < 15000
    assert b'data:image/webp;base64,' not in html and b'data:font/woff2;' not in html
    assert len(re.sub(rb'data:[^;]+;base64,[A-Za-z0-9+/=]+',b'',html)) < 80000
    assert html.count(b'id="home-critical"') == 1
    assert page.locator('.poster img').evaluate_all("imgs => imgs.length === 5 && imgs.every(img => img.naturalWidth > 0)")
    print('Home', len(urls), 'requests')
    page.click('a.poster[href="#/class/9"]')
    page.wait_for_selector('.grade-switch')
    page.goto(url+'#/class/9/lessons/model-math')
    page.get_by_text('Не удалось открыть раздел').wait_for()
    page.unroute(pattern)
    page.get_by_role('button', name='Повторить').click()
    page.wait_for_selector('.models')
    page.go_back()
    page.wait_for_selector('.grade-switch')
    page.goto(url+'#/ege/1')
    page.wait_for_selector('#ege-response')
    assert len([x for x in urls if x.startswith('preparation/ege/')]) == 1
    assert page.locator('.ege-check button').is_disabled()
    for value, expected in [('wrong','false'),(page.evaluate('topicExercises(1)[0].answer'),'true')]:
        page.fill('#ege-response', value)
        page.click('.ege-check button')
        assert page.get_attribute('.ege-check output','data-right') == expected
    page.goto(url+'#/vpr/8/tasks/vpr8-1-1')
    page.fill('#practice-answer','102')
    page.click('form[data-task] button[type=submit]')
    page.wait_for_function("document.querySelector('form[data-task] output').innerText.includes('Верно')")
    page.goto(url+'#/vpr/8/tasks/vpr8-12-1')
    page.wait_for_function("""()=>[...document.querySelectorAll('img[src*="assets/vpr8/"]')].some(i=>i.naturalWidth)""")
    page.goto(url+'#/ege/variant')
    page.wait_for_selector('main h1')
    assert page.evaluate('Object.keys(examExercises).length') == 27
    page.goto(url+'#/train/pc')
    page.wait_for_selector('.pc-lab button')
    page.reload()
    page.wait_for_selector('.pc-lab button')
    page.goto(url+'#/class/10/lessons/logic-laws')
    page.goto(url+'#/')
    page.wait_for_load_state('networkidle')
    assert page.locator('.poster').count() == 5
    assert not errors, errors
    # Simulate an unresolved bootstrap script. The tab can recover without a second download.
    slow = browser.new_page(viewport={'width':390,'height':844})
    slow.add_init_script('''const delay=window.setTimeout.bind(window);
        window.setTimeout=(fn,ms,...args)=>delay(fn,ms===12000?150:ms,...args);''')
    held = []
    slow.route('**/projector.js*', lambda route: held.append(route))
    slow.goto(url, wait_until='commit')
    slow.click('a.poster[href="#/class/9"]')
    slow.get_by_role('button',name='Обновить страницу').wait_for(timeout=4000)
    assert len(held) == 1
    held[0].continue_()
    slow.wait_for_selector('.grade-switch',timeout=5000)
    assert not slow.get_by_text('Загрузка затянулась').count()
    slow.close()
    browser.close()
server.shutdown()
