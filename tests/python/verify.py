"""Run from the repository with python tests/python/verify.py."""

from build import lessons, refs, run, root
import signal
from build import generate

assert generate() == (root / "lessons.js").read_text(encoding="utf-8")

assert set(lessons) == {f"{n:02}" for n in range(1, 25)}
ids = set()
cases = 0
programs = {}
for id, l in lessons.items():
    assert l["goal"] and l["title"] and l["id"] == id
    final = id == "14"
    if not final:
        assert l["note"] and l["sample"] and l["mistake"]
        assert len(l["examples"]) >= 1
        for e in l["examples"]:
            assert e["intro"] and e["why"]
            for frames in e["runs"]:
                assert frames[0]["variables"] == {} and len(frames) > 1
                for f in frames[1:]:
                    assert 0 < f["line"] <= len(e["code"].splitlines())
                if e["title"] != "Без нового чтения":
                    assert frames[-1]["output"].rstrip("\n") == run(e["code"], frames[0]["rest"])
    for group in (["A", "B"] if final else ["practice", "check"]):
        tasks = l[group]
        assert (len(tasks) == 3 if group == "check" else len(tasks) >= 4)
        assert not tasks[2]["start"]
        for t in tasks:
            k = t["id"]
            assert k not in ids
            ids.add(k)
            assert t["text"] and t["feedback"] and len(t["hints"]) == 2
            if t["type"] == "predict":
                assert t["answer"]
                continue
            assert len(set(x for x, y in t["tests"])) >= 5
            assert t["limits"]
            programs[k] = dict(t["tests"])
            for data, expected in t["tests"]:
                if k == "18-practice-3-v2":
                    assert len(data.splitlines()) == 2
                    assert all(s.isdigit() and 1 <= len(s) <= 2 for s in data.splitlines())
                else:
                    assert all(str(int(s)) == s for s in data.splitlines())
                assert run(refs[k], data) == expected
                cases += 1
            assert any(y != "42" for x, y in t["tests"])
            assert any(y for x, y in t["tests"])


def timeout(*args):
    raise TimeoutError


signal.signal(signal.SIGALRM, timeout)


def rejects(key, old, new):
    wrong = refs[key].replace(old, new)
    assert wrong != refs[key]
    try:
        signal.setitimer(signal.ITIMER_REAL, 0.3)
        assert any(run(wrong, x) != y for x, y in programs[key].items()), key
    except TimeoutError:
        pass
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)


rejects("07-check-3", "n + 1", "n")
rejects("08-practice-3", "    if", "    k = 0\n    if")
rejects("09-check-3", "k + i", "k + 1")
rejects("11-check-3", "k = int(input())", "k = 0")
rejects("12-check-3", "    x = int(input())", "")
rejects("13-practice-3", "while n > 0", "while n % 10 != 0")
rejects("08-practice-3", " and i % 5 != 0", "")

assert any(x[0] != y for x, y in programs["13-practice-4"].items())
# Independently specified cases from the brief.
fixtures = [
    [("4", "7"), ("-3", "0")],
    [("7 4", "9"), ("2 5", "9"), ("3 3", "0")],
    [("125", "2 5"), ("60", "1 0"), ("0", "0 0")],
    [("15", "YES"), ("0", "YES"), ("16", "NO")],
    [("-3", "YES"), ("-2", "NO"), ("4", "NO"), ("5", "YES")],
    [("3 5", "<"), ("4 4", "="), ("8 2", ">")],
    [("7", "2\n4\n6"), ("2", "2")],
    [("3", "0"), ("4", "1"), ("12", "3")],
    [("1", "0"), ("6", "12"), ("7", "12")],
    [("4 10 11 0 20", "31"), ("1 -2", "0"), ("0", "0")],
    [("3 -7 -2 -5", "-2"), ("1 9", "9"), ("2 4 4", "4")],
    [("-3 2 6 0", "2"), ("0", "0"), ("1 0", "0")],
    [("402", "6"), ("8", "8"), ("1000", "1")],
]
for n, examples in enumerate(fixtures, 1):
    for x, y in examples:
        assert programs[f"{n:02}-check-3"][x.replace(" ", "\n")] == y, (
            n,
            x,
            y,
            programs[f"{n:02}-check-3"].get(x.replace(" ", "\n")),
        )
for v, outs in [("A", ["3", "14", "2", "-2"]), ("B", ["3", "15", "2", "-2"])]:
    assert [t["tests"][0][1] for t in lessons["14"][v]] == outs
    assert lessons["14"][v][3]["tests"][1][1] == "NO"
print(
    f"{len(lessons)} lessons, {len(ids)} tasks, {len(programs)} programs, {cases} cases, 8 mutants rejected"
)

# Independent expected values for the extended route and optional projects.
for key, data, expected in [
    ("01-practice-3-v2", "999", "998\n1000"),
    ("17-practice-3-v2", "3\n5", "8 -2"),
    ("18-practice-3-v2", "04\n7", "7-04\n11"),
    ("19-practice-3-v2", "0\n7", "0 6"),
    ("17-check-3", "3\n5", "6 11"),
    ("18-check-3", "0\n7", "07\n7"),
    ("19-check-3", "3\n5", "25"),
    ("19-practice-5", "3\n5", "8 990"),
    ("20-check-3", "3661", "1 1"),
    ("20-practice-5", "86399", "0 0 0"),
    ("21-check-3", "1\n1", "False"),
    ("06-practice-5", "61", "150"),
    ("22-check-3", "4", "4\n2\n0"),
    ("23-check-3", "5", "-3"),
    ("24-check-3", "3", "123\n123\n123"),
    ("24-practice-5", "2\n4", "X--X\nX--X"),
    ("13-practice-5", "300102", "YES"),
    ("13-practice-4", "391", "9"),
]:
    assert programs[key][data] == expected, key


for lesson in lessons.values():
    if "workshop" not in lesson:
        continue
    forecast, fix, independent = lesson["practice"][:3]
    assert run(forecast["snippet"], {"01": "9", "18": "03"}.get(lesson["id"], "")) == forecast["answer"]
    assert fix["start"] and not independent["start"]
    for item in lesson["practice"] + lesson["check"]:
        if "tests" in item:
            assert len({y for x, y in item["tests"]}) > 1, item["id"]
    assert any(e["code"] == lesson["sample"] for e in lesson["examples"])
    for data, expected in fix["tests"]:
        try:
            if run(fix["start"], data) != expected:
                break
        except NameError:
            break
    else:
        raise AssertionError(fix["id"] + " already solved")


# Equivalent solutions may use other names or a different calculation order.
for key, alternative in {
    "01": "x = int(input())\nprint(x - 1)\nx = x + 1\nprint(x)",
    "17": "x = int(input())\ny = int(input())\nprint(x + y, x - y)",
    "18": "x = input()\ny = input()\ns = int(x) + int(y)\nprint(y + '-' + x)\nprint(s)",
    "19": "x = int(input())\ny = int(input())\nprint(y * x, y * x + 6)",
    "02": "x = int(input())\ny = int(input())\nz = int(input())\nprint(z - y * x)",
}.items():
    for data, expected in lessons[key]["practice"][2]["tests"]:
        assert run(alternative, data) == expected
