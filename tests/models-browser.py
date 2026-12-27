"""Run python tests/models-browser.py against an isolated local checkout."""
import os
from pathlib import Path
from threading import Thread
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=Path(__file__).resolve().parents[1]))
Thread(target=server.serve_forever, daemon=True).start()
p = sync_playwright().start()
b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
t = b.new_page()
errors = []
t.on('pageerror', lambda error: errors.append(error))
url = f'http://127.0.0.1:{server.server_port}/#/class/9/lessons/model'
t.goto(url + 'ing')
t.locator('a[href$="model-math"]').first.click()

def go(i):
    t.locator(f'.models nav [data-do=go{i}]').evaluate('b=>b.click()')

t.set_default_timeout(25000)
t.set_viewport_size(dict(width=375, height=812))
t.click('.lesson-toggle')
t.click('[data-do=menu]')
t.keyboard.press('Escape')
t.keyboard.press('Escape')
t.wait_for_selector('.lesson-view', state='hidden')

def answer(values):
    for j, v in enumerate(values):
        l = t.locator(f'[data-i="{j}"]')
        if type(v) == list:
            for i in v:
                l.nth(i).check()
        elif l.evaluate('e=>e.tagName') == 'SELECT':
            l.select_option(index=v)
        else:
            l.fill(str(v))

def py(code):
    t.fill('.models textarea', code)

def submit():
    t.click('#next')
    t.wait_for_function("()=>document.querySelector('#next').innerText!='Проверить'")

def do(i, values):
    go(i)
    answer(values)
    submit()
    print(i, 'OK')
go(2)
t.click('#next')
answer([1, 1, 1])
t.click('#next')
assert t.inner_text('#next') == 'Проверить'
for i, v in [(2, [2, 3, 1]), (4, [3, 1, 4, 2]), (6, [1, 3, 2, 1, 1, 3]), (8, ['12t+90', 270]), (10, [1, 2, 1]), (15, ['120t+80', 4]), (16, ['40x−2x²', 192])]:
    do(i, v)
go(14)
for x in [1, 29, 15]:
    t.fill('#length', str(x))
    t.click('[data-do=record]')
answer(['x(30-x)', 15, 15, 225])
submit()
go(17)
assert t.inner_text('.models h3') == 'Решено 8 из 8'
t.click('.models a[href$="model-stages"]')
for i, v in [(0, [10]), (3, [1, 2, 3, 1, 1, 3, 1]), (4, [[0, 2, 3]]), (6, [600, 38, '15,79']), (13, [2, 2]), (16, [12, 10, 8, 35])]:
    do(i, v)
go(11)
for q in [30, 40, 50]:
    t.click(f'[data-do=pump{q}]')
submit()
do(12, [[1, 2], 2])
t.set_viewport_size(dict(width=1440, height=900))
loop = 'hours = 0\nwhile water < v:\n    water += q - p\n    hours += 1\nprint(hours)'
for i in [7, 9]:
    go(i)
    py(loop)
    submit()
    print(i, 'OK')
go(10)
py('if water >= v:\n    print(0)\nelif q <= p:\n    print("Не наполнится")\nelse:\n    ' + loop.replace('\n', '\n    '))
submit()
go(15)
t.wait_for_selector('.models textarea')
py(t.input_value('.models textarea').replace('+ ...', '- 6 * water / 300'))
for q in [30, 40, 50]:
    t.select_option('#params', f'600,0,{q},2')
    t.click('#run')
    t.wait_for_function("()=>/^\\d+$/.test(document.querySelector('.models output').innerText.trim())")
assert '40\t16\t19' in t.inner_text('#results')
answer([3, 2])
submit()
go(17)
py("print(0 if stock >= target else 'Не достигнет' if delivery <= used else -((stock-target)//(delivery-used)))")
submit()
go(18)
assert t.inner_text('.models h3') == 'Решено 13 из 13'
t.click('.models .mr a')
t.go_back()
assert t.inner_text('.models h3') == 'Решено 13 из 13'
assert not errors, errors
b.close()
p.stop()
server.shutdown()
