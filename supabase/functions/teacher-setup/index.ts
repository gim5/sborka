// Разовый сброс администратором проекта. Пароль и код не журналируются.
const origin = 'https://gim5.github.io';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'apikey, content-type',
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json'
};
const reply = (status: number) => new Response(JSON.stringify({ok:status===200}), {status,headers});
Deno.serve(async req => {
  if (req.headers.get('origin') !== origin) return reply(403);
  if (req.method === 'OPTIONS') return reply(200);
  if (req.method !== 'POST' || !req.headers.get('content-type')?.startsWith('application/json')) return reply(405);
  if (Number(req.headers.get('content-length')) > 2048) return reply(413);
  const input = await req.json().catch(()=>null);
  if (typeof input?.code !== 'string' || !/^[a-f0-9]{48}$/.test(input.code) ||
      typeof input.password !== 'string' || input.password.length < 12 ||
      new TextEncoder().encode(input.password).length > 72) return reply(400);
  const url = Deno.env.get('SUPABASE_URL')!;
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const admin = {apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'};
  try {
    const claim = await fetch(url+'/rest/v1/rpc/consume_teacher_code',{
      method:'POST',headers:admin,body:JSON.stringify({setup_code:input.code})
    });
    if (!claim.ok) return reply(502);
    const id = await claim.json().catch(()=>null);
    if (!id || typeof id !== 'string') return reply(403);
    const result = await fetch(url+'/auth/v1/admin/users/'+encodeURIComponent(id),{
      method:'PUT',headers:admin,body:JSON.stringify({password:input.password})
    });
    await result.body?.cancel();
    return reply(result.ok ? 200 : 422);
  } catch { return reply(502); }
});