const root = new URL('./', import.meta.url);
let cache;
async function resources(progress) {
  let loaded = 0;
  const files = [
    'runtime/pyodide.js',
    'runtime/pyodide.asm.js',
    'worker.js',
    'runtime/pyodide.asm.wasm',
    'runtime/pyodide-lock.json',
    'runtime/python_stdlib.zip',
  ];
  const [loader, asm, worker, ...data] = await Promise.all(
    files.map(async (file, i) => {
      const response = await fetch(new URL(file, root));
      if (!response.ok) throw Error(file);
      const data = await (i < 3 ? response.text() : response.arrayBuffer());
      progress(++loaded + ' из ' + files.length);
      return data;
    }),
  );
  return {
    script: [loader, asm, worker].join('\n;\n'),
    assets: Object.fromEntries(data.map((buf, i) => [files[i + 3].split('/').pop(), buf])),
  };
}

// The parent only accepts messages on its private port. No same-origin access,
// network, nested imports from the site or navigation permissions for Python.
export function execute(code, inputs, report, parameter = null) {
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.sandbox = 'allow-scripts';
  frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; worker-src blob:"><script>
    onmessage=({data:{script,...job},ports:[port]})=>{
      const w=new Worker(URL.createObjectURL(new Blob([script],{type:'text/javascript'})));
      w.onmessage=e=>port.postMessage(e.data);
      w.onerror=e=>port.postMessage({failure:e.message});
      w.postMessage(job);
    };
  <\/script>`;
  const { port1, port2 } = new MessageChannel();
  let active = true;
  const fail = 'Не удалось загрузить Python. Проверь соединение и повтори запуск.';
  let timer = setTimeout(() => finish({ error: fail }), 60000);
  function stop() {
    active = false;
    port1.close();
    clearTimeout(timer);
    frame.remove();
  }
  function finish(data) {
    stop();
    report(data);
  }
  port1.onmessage = ({ data }) => {
    if (data.ready) {
      clearTimeout(timer);
      timer = setTimeout(
        () =>
          finish({
            error: 'Прошло 3 секунды. Проверь, меняется ли условие цикла и есть ли следующее чтение.',
          }),
        3000,
      );
      report({ running: true });
    } else if (data.failure) {
      console.warn(data.failure);
      finish({ error: fail });
    } else finish(data);
  };
  frame.onload = async () => {
    try {
      cache ??= resources((loading) => {
        if (active) report({ loading });
      });
      const resourcesLoaded = await cache;
      if (active) frame.contentWindow.postMessage({ ...resourcesLoaded, code, inputs, parameter }, '*', [port2]);
    } catch {
      cache = null;
      finish({ error: fail });
    }
  };
  document.body.append(frame);
  return stop;
}
