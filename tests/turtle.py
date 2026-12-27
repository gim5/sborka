"""Run with python tests/turtle.py from the repository root. Build previews with --build."""
from pathlib import Path
import json, sys, subprocess, re
base = Path('trainers/turtle')
bank=json.loads(re.search('id="exam-exercises">(.*?)</script>',Path('index.html').read_text())[1])['6']
script = """import {course} from './trainers/turtle/course.mjs'
console.log(JSON.stringify(course(JSON.parse(process.argv[1])).filter(l=>l.auto).map(l=>l.code)))"""
codes=json.loads(subprocess.check_output(['node','--input-type=module','-e',script,json.dumps([{'source':q['source'],'answer':q['answer']} for q in bank])]))
codes.append(next(c for c in codes if 'range(2)' in c).replace('range(2)','range(7)'))
bridge=(base/'bridge.py').read_text()
def run(source):
    ctx={}
    exec(bridge,ctx)
    exec(compile(source,'main.py','exec'),{})
    return json.loads(ctx['turtle_trace']())
previews={source:run(source) for source in codes}
target=base/'examples.json'
if '--build' in sys.argv:
    target.write_text(json.dumps(previews,separators=(',',':'))+'\n')
assert previews==json.loads(target.read_text())
assert previews[codes[0]][1][-1][3:6]==[0,4,90]
assert previews[codes[-1]][1][-1][3:6]==[6,4,180]
assert len([e for e in previews[codes[4]][1] if e[0]=='dot'])==35
assert run('import turtle as t\nt.fd(-3)\nt.lt(90)\nt.bk(2)')[1][-1][3:6]==[-3,-2,90]
assert run('from turtle import *\nup()\ngoto(-2,3)\ndot(3)')[1][-1][3:7]==[-2,3,0,False]
print('OK',len(previews),'distinct programs')
