from playwright.sync_api import sync_playwright
import shutil, os
from build import lessons, refs

errors = []
pw = sync_playwright().start()
browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
p = browser.new_page()
p.on("console", lambda msg: print(msg.text[:500]) if msg.type in ("warning", "error") else None)
p.on("pageerror", lambda e: errors.append(str(e)))
url = os.getenv("SBORKA_URL", "http://127.0.0.1:3000/sborka/")
p.goto(url)
p.set_default_timeout(65000)


def click(s):
    p.locator('[data-action="' + s + '"]').first.click()


def goto(s):
    p.goto(url + "#/train/python/" + s)
    p.wait_for_selector("#python-course section")


def fit():
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"), p.url


def submit(code, ok=True):
    p.fill("#code", code)
    click("test")
    p.wait_for_selector("#result " + (".ok" if ok else ".error"))
    fit()


p.set_viewport_size(dict(width=360, height=800))
for number, id in enumerate(["01", "08", "12", "14"], 1):
    print("lesson", id)
    goto(id + "/learn")
    fit()
    if id != "14":
        if lessons[id].get("workshop"):
            p.locator("#python-course details > summary", has_text="Конспект и дополнительные").click()
            p.locator('a[href$="/steps"]').first.click()
        else:
            p.get_by_role("button", name="Запустить", exact=True).click()
            p.locator(".tabs a").nth(1).click()
        p.get_by_role("button", name="Следующий шаг").click()
        p.get_by_role("button", name="К концу").click()
        fit()
    else:
        for i in range(4):
            p.locator("select").nth(i).select_option(str(i))
    for group in (["practice", "check"] if id != "14" else ["A"]):
        p.locator(".tabs a").filter(
            has_text={"practice": "Практика", "check": "Проверка", "A": "Практикум"}[group]
        ).click()
        for i, t in enumerate(lessons[id][group][:3]):
            click("task:" + str(i))
            print(t["id"])
            if id == "01" and i == 2 and group == "practice":
                submit("", False)
                submit("print(1)", False)
                p.reload()
                assert p.input_value("#code") == "print(1)"
            submit(refs.get(t["id"], t.get("answer")))
    if id == "14":
        p.locator(".tabs a").last.click()
        p.wait_for_selector("section h2")
    p.locator("#python-course a", has_text="Карта курса").first.click()
    p.wait_for_selector("#python-course progress")
    assert int(p.locator("#python-course progress").get_attribute("value")) == number

# Only links within this course are used for review.
for href in p.locator("#python-course a").evaluate_all("(links)=>links.map(a=>a.hash)"):
    if href.startswith("#/train/python/"):
        assert href.split("/")[3] in lessons
p.goto(url + "#/train/python/14/check")
p.wait_for_selector("section h2")
assert p.locator("section pre").first.inner_text() == refs["14-A-1"]
click("variant:B")
assert p.locator("section pre").first.inner_text() == "Пока нет принятой программы"
click("back:0")
assert p.input_value("#code") == ""
p.goto(url + "#/train/python/01/practice")
click("task:2")
p.fill("#code", "print(100)")
assert "Ранее решено" in p.inner_text("#result")
p.goto(url + "#/train/python/01/check")
click("task:0")
click("task:1")
p.goto(url + "#/train/python/08/practice")
click("task:2")

p.evaluate("localStorage.setItem('test-other','old')")
for width in [1280, 360]:
    p.set_viewport_size(dict(width=width, height=820))
    p.goto(url)
    if p.locator('.menu-toggle').is_visible(): p.click('.menu-toggle')
    p.locator('header a[href="#/train"]').click()
    assert not p.locator('.portal[href="#/train/python"]').count()
    python_tab = p.locator('header a[data-nav="python"]')
    if not python_tab.is_visible(): p.click('.menu-toggle')
    python_tab.press("Enter")
    p.wait_for_selector("#python-catalog-title")
    assert python_tab.get_attribute("aria-current") == "page"
    assert p.locator(".python-catalog-card").count() == 2
    fit()
    p.get_by_role("link", name="Практикум по Python").press("Enter")
    p.locator("#py-workshop h1", has_text="Практикум по Python").wait_for()
    fit()
    p.go_back()
    p.get_by_role("link", name="От алгоритма к программе").press("Enter")
    p.wait_for_selector("#python-course progress")
    assert p.locator("#python-course .portal").count() == 24
    assert p.locator("#python-course progress").get_attribute("value") == "4"
    p.locator("#python-course a.portal").nth(7).press("Enter")
    p.wait_for_selector("section")
    p.go_back()
    p.wait_for_selector("#python-course progress")
    print("home, keyboard, back", width)
p.goto(url + "#/train/python/99/practice")
p.wait_for_selector("#python-course progress")
p.goto(url + "#/train/python/08/practice")
click("task:2")
p.fill("#code", "if True:")
p.locator("#code").press("Enter")
assert p.input_value("#code") == "if True:\n    "
click("less")
assert p.input_value("#code") == "if True:\n"
click("more")
p.fill("#code", "private")
click("guest")
click("task:2")
assert p.input_value("#code") == ""
p.fill("#code", "guest-only")
p.reload()
assert "guest-only" not in p.evaluate("localStorage.getItem('sborka.python.v1')")
p.on("dialog", lambda dialog: dialog.accept())
click("guest")
assert p.input_value("#code") == "private"
print("guest, indent")
for code, expected in [
    ("while True:\n    pass", "stop"),
    ("print(123)", "123"),
    ("while True:\n    pass", "3 секунды"),
    ('print("a"*17000)', "16 КиБ"),
    ("if 1", "SyntaxError"),
    ("if 1:\nprint(0)", "IndentationError"),
    ("print(oops)", "NameError"),
    ('int("a")', "ValueError"),
    ("input()\ninput()", "EOFError"),
    ('print("<b>hi</b>")', "<b>hi</b>"),
]:
    p.fill("#code", code)
    click("start")
    if expected == "stop":
        p.wait_for_function("document.querySelector('#result').textContent.includes('выполняется')")
        click("stop")
    else:
        p.wait_for_selector('[data-action="start"]:enabled')
    text = p.locator("#result").text_content() + p.locator("#output").text_content()
    print(expected, text[:100])
    if expected != "stop":
        assert expected in text
click("clear")
assert p.evaluate("localStorage.getItem('test-other')") == "old"

for trainer, selector in [
    ("turtle", "#t6 .t6-top"),
    ("powers", ".powers"),
    ("logic", ".logic-frame"),
]:
    p.goto(url + "#/train/" + trainer, wait_until="commit")
    p.wait_for_selector(selector)
# Extended course, independent drafts and trace predictions.
p.goto(url + "#/train/python")
p.wait_for_selector("#python-course progress")
# Existing browsers may still have the former short route selected.
p.evaluate("""() => {
    const key = 'sborka.python.v1';
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    data.short = true;
    data['01-practice-3-v2'] = {code: 'print(42)'};
    localStorage.setItem(key, JSON.stringify(data));
}""")
p.reload()
p.wait_for_selector("#python-course progress")
assert p.locator("#python-course .portal").count() == 24
assert not p.locator('[data-action^="path:"]').count()
goto("01/practice")
click("task:2")
assert p.input_value("#code") == "print(42)"
assert "Занятие 03" in p.inner_text("#python-course")
p.locator("#python-course a", has_text="Карта курса").first.click()
click("notes")
assert p.locator("dialog article").count() == 24
p.keyboard.press("Escape")
goto("15/learn")
p.locator(".experiment summary").click()
for _ in range(3):
    click("move:1")
assert "достигнута" in p.inner_text(".display")
goto("15/practice")
click("task:2")
submit("112", False)
submit("2212")
submit("22211")
goto("16/practice")
click("task:2")
submit(refs["16-practice-3-v2"])
goto("04/steps")
click("first")
p.fill("[data-trace]", "9")
p.locator('[data-action^="trace:"]').click()
assert "Верно" in p.inner_text(".study")
click("next")
click("next")
assert p.inner_text(".flow .chosen") == "Нет"
goto("19/notes")
p.fill("#plan", "План решения")
p.reload()
assert p.input_value("#plan") == "План решения"
p.locator("#python-course details > summary", has_text="Конспект и дополнительные").click()
click("sheet")
assert p.locator("dialog article").count() == 1
p.keyboard.press("Escape")
goto("20/practice")
click("task:4")
submit(refs["20-practice-5"])
goto("13/practice")
click("task:3")
submit("print(input()[0])", False)
assert "Старшая цифра" in p.inner_text("#result")
assert not errors, errors
print("Browser checks passed")
browser.close()
pw.stop()
