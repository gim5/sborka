// Mobile fallback for the two guest quiz calls. Use only the public API key.
const headers = {
  'Access-Control-Allow-Origin': 'https://gim5.github.io',
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json'
};
Deno.serve(async req => {
  const fail = (status: number) => new Response('null', {status, headers});
  if (req.method !== 'POST' || req.headers.get('origin') !== headers['Access-Control-Allow-Origin']) return fail(403);
  if (!req.headers.get('content-type')?.startsWith('text/plain')) return fail(415);
  if (Number(req.headers.get('content-length')) > 16384) return fail(413);
  let body;
  try {
    const raw = await req.text();
    if (raw.length > 16384) return fail(413);
    body = JSON.parse(raw);
  } catch { return fail(400); }
  if (body?.op !== 'start' && body?.op !== 'finish') return fail(400);
  const finish = body.op === 'finish';
  if (finish && (typeof body.ticket !== 'string' || !body.answers || typeof body.answers !== 'object')) return fail(400);
  const rpc = finish ? 'finish_software5' : 'start_software5';
  const response = await fetch(Deno.env.get('SUPABASE_URL') + '/rest/v1/rpc/' + rpc, {
    method: 'POST',
    headers: {apikey: Deno.env.get('SUPABASE_ANON_KEY')!, 'Content-Type':'application/json'},
    body: JSON.stringify(finish ? {ticket:body.ticket, answers:body.answers} : {})
  });
  if (!response.ok) return fail(response.status);
  const data = await response.json();
  return Response.json(finish ? {score:data.score, grade:data.grade} : data, {headers});
});
