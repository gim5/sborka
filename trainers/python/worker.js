// Runs in a disposable blob worker owned by an opaque-origin sandbox.
self.onmessage = async ({ data }) => {
  const { assets } = data;
  try {
    self.fetch = async (url) => {
      const file = String(url).split('/').pop();
      if (!Object.hasOwn(assets, file)) throw Error('Нет доступа к сети');
      return new Response(assets[file], {
        headers: { 'Content-Type': file.endsWith('wasm') ? 'application/wasm' : 'application/octet-stream' },
      });
    };
    const py = await loadPyodide({ indexURL: 'https://local.invalid/', jsglobals: Object.create(null) });
    // A prepared worker accepts exactly one job, just like a cold worker.
    const {code, inputs, parameter} = data.prepare ? await new Promise(resolve => {
      self.onmessage = event => {
        self.onmessage = null;
        resolve(event.data);
      };
      postMessage({ prepared: true });
    }) : data;
    // Only the turtle lab requests a drawing trace. The module lives in this disposable worker.
    const drawing = typeof code === 'object' && typeof code?.turtle === 'string';
    if (drawing) py.runPython(code.turtle);
    py.globals.set('source', drawing ? code.source : code);
    py.globals.set('parameter', parameter || '');
    py.globals.set('cases', JSON.stringify(inputs));
    postMessage({ ready: true });
    const result = py.runPython(`
import sys, io, json, traceback, builtins
class Limit(Exception): pass
class Output(io.StringIO):
    size = 0
    def write(self, text):
        self.size += len(text.encode())
        if self.size > 16384:
            raise Limit()
        return super().write(text)
def run(data):
    out = Output()
    sys.stdin = io.StringIO(data)
    sys.stdout = sys.stderr = out
    error = {}
    namespace = {'__builtins__':vars(builtins).copy(), '__name__':'__main__'}
    used = False
    if parameter:
        def tracked_print(*args, **kwargs):
            nonlocal used
            if parameter in kwargs:
                used = True
            return builtins.print(*args, **kwargs)
        namespace['__builtins__']['print'] = tracked_print
    try:
        exec(compile(source,'main.py','exec'), namespace)
    except BaseException as e:
        lines = [t.lineno for t in traceback.extract_tb(e.__traceback__) if t.filename=='main.py']
        error = dict(kind=type(e).__name__, line=getattr(e,'lineno',None) or (lines or [1])[-1], detail=str(e)[:500])
    finally:
        sys.stdout, sys.stderr, sys.stdin = sys.__stdout__, sys.__stderr__, sys.__stdin__
    if parameter and not used:
        error['missingParameter'] = True
    return dict(output=out.getvalue(), **error)
json.dumps([run(data) for data in json.loads(cases)])
`);
    const results = JSON.parse(result);
    if (drawing && !results[0].kind) results[0].trace = JSON.parse(py.runPython('turtle_trace()'));
    postMessage({ results });
  } catch (e) {
    postMessage({ failure: String(e) });
  }
};
