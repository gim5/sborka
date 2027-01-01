"""Read-only catalogue checks. Run with CHROMIUM=/path/to/chrome python tests/catalog.py."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=root))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/#/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page()
    page.set_default_timeout(6000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(url)
    page.locator('.poster[href="#/class/7"]').click()
    for grade in range(7, 12):
        page.goto(url + f'class/{grade}')
        page.wait_for_selector(f'[data-course="{grade}"] [data-choice]')
        results = {}
        for mode in ('topic', 'type'):
            page.locator(f'[data-mode="{mode}"]').click()
            results[mode] = page.evaluate("""() => {
              const groups = {};
              for (const {dataset:{choice}} of document.querySelectorAll('[data-choice]')) {
                document.querySelector('[data-choice="' + choice + '"]').click();
                groups[choice] = [...document.querySelectorAll('.course-links a')].map(a =>
                  [a.getAttribute('href'), a.innerText, !!a.querySelector('b')]);
              }
              return groups;
            }""")
        addresses = lambda mode: {row[0] for group in results[mode].values() for row in group}
        assert addresses('topic') == addresses('type'), grade
        kinds = results['type']
        for href, label, numbered in kinds.get('labs', []):
            assert numbered and not href.startswith('#/train/'), label
        vpr = kinds.get('vpr', [])
        assert len({row[0] for row in vpr}) == len(vpr)
        if grade == 7:
            assert len([row for row in vpr if '№ 14' in row[1].replace(chr(160), ' ')]) == 2
        if grade == 10:
            assert len(kinds['labs']) == 1
            page.locator('[data-mode="topic"]').click()
            page.locator('[data-choice="logic"]').click()
            page.locator('.course-links [href="#/train/circuits"]').press('Enter')
            page.locator('.crumb a[href="#/class/10"]').click()
            page.wait_for_selector('[data-choice="logic"][aria-pressed="true"]')
        if grade == 11:
            assert any(row[0].endswith('/sieve-41') for row in kinds['practice'])
    for route, target in [('ege/17', 'class/11/lessons/files'), ('oge/sections/9', 'train/graph-paths')]:
        page.goto(url + route)
        page.wait_for_selector(f'.variant-launch[href="#/{target}"]')
    assert not errors, errors
    browser.close()
server.shutdown()
