const root = new URL('./', import.meta.url);
let cache;
async function resources(progress) {
  let loaded = 0;
  const files = [
    'runtime/pyodide.js',
    'runtime/pyodide.asm.js',
    'worker.js?v=2',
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
let spare;
const failure = 'Не удалось загрузить Python. Проверь соединение и повтори запуск.';

function createSession() {
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.sandbox = 'allow-scripts';
  frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; worker-src blob:"><script>
    onmessage=({data:{script,assets},ports:[port]})=>{
      onmessage=null;
      const w=new Worker(URL.createObjectURL(new Blob([script],{type:'text/javascript'})));
      w.onmessage=e=>port.postMessage(e.data);
      w.onerror=e=>port.postMessage({failure:e.message});
      port.onmessage=e=>w.postMessage(e.data);
      w.postMessage({assets,prepare:true});
    };
  <\/script>`;
  const {port1,port2} = new MessageChannel();
  let active=true, prepared=false, job, report;
  let timer=setTimeout(()=>finish({error:failure}),60000);
  function stop(){
    if(!active) return;
    active=false;
    if(spare===session) spare=null;
    clearTimeout(timer);
    port1.close();
    frame.remove();
  }
  function finish(data){
    if(!active) return;
    stop();
    report?.(data);
  }
  function send(){
    if(prepared && job) port1.postMessage(job);
  }
  const session={stop, run(data,callback){
    job=data;
    report=callback;
    clearTimeout(timer);
    timer=setTimeout(()=>finish({error:failure}),60000);
    send();
    return stop;
  }};
  port1.onmessage=({data})=>{
    if(!active) return;
    if(data.prepared){
      prepared=true;
      send();
    }else if(data.ready){
      clearTimeout(timer);
      timer=setTimeout(()=>finish({
        error:'Прошло 3 секунды. Проверь, меняется ли условие цикла и есть ли следующее чтение.'
      }),3000);
      report({running:true});
    }else if(data.failure){
      console.warn(data.failure);
      finish({error:failure});
    }else finish(data);
  };
  frame.onload=async()=>{
    try{
      cache ??= resources(loading=>{if(active) report?.({loading});}).catch(error=>{
        cache=null;
        throw error;
      });
      const bundle=await cache;
      if(active) frame.contentWindow.postMessage(bundle,'*',[port2]);
    }catch{
      finish({error:failure});
    }
  };
  document.body.append(frame);
  return session;
}

// Only warm up on intent to edit Python. Never reuse a student's interpreter.
function warm(){
  if(spare || document.hidden || navigator.connection?.saveData || navigator.deviceMemory<=2) return;
  spare=createSession();
}
document.addEventListener('focusin',event=>{
  const field=event.composedPath()[0];
  if(field.matches?.('textarea:is(#code,[aria-label^="Код Python"]),.source textarea,.editor textarea,.rLab textarea')) warm();
});
function release(){ spare?.stop(); }
window.addEventListener('hashchange',release);
window.addEventListener('pagehide',release);
document.addEventListener('visibilitychange',()=>{if(document.hidden) release();});

export function execute(code,inputs,report,parameter=null){
  const session=spare || createSession();
  spare=null;
  return session.run({code,inputs,parameter},report);
}
