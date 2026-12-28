"""Refresh the static route manifest and task counts before publishing."""
from pathlib import Path
import hashlib, json, re, sys

root = Path(__file__).resolve().parents[1]
def version(path):
    return hashlib.sha256((root / path).read_bytes()).hexdigest()[:12]

index = root / 'index.html'
html = index.read_text(encoding='utf-8')
paths = json.loads(re.search(r'const versions = (\{.*?\});',html,re.S)[1])
versions = {path: version(path) for path in paths if not path.endswith('.json')}
counts = {}
for path in sorted((root / 'preparation/ege').glob('*.json')):
    counts[path.stem] = sum(map(len,json.loads(path.read_text(encoding='utf-8')).values()))
    name = path.relative_to(root).as_posix()
    versions[name] = version(name)
html = re.sub(r'const versions = \{.*?\};','const versions = '+json.dumps(versions,indent=2)+';',html,flags=re.S)
html = re.sub(r'const examCounts = .*?;','const examCounts = '+json.dumps(counts)+';',html)
html = re.sub(r'((?:href|src)=")([\w-]+\.(?:css|js))(?:\?v=[\w.-]+)?(")',
              lambda m:m[1]+m[2]+'?v='+version(m[2])+m[3],html)
if '--check' in sys.argv:
    if html != index.read_text(encoding='utf-8'):
        sys.exit('Run python tools/version-assets.py')
else:
    index.write_text(html,encoding='utf-8')
