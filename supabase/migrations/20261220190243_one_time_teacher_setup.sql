-- Выпуск кода доступен только администратору базы в SQL Editor.
create table sborka_private.teacher_setup (
  teacher_id uuid primary key references public.profiles(id) on delete cascade,
  digest bytea unique not null,
  expires timestamptz not null
);
alter table sborka_private.teacher_setup enable row level security;
revoke all on sborka_private.teacher_setup from public, anon, authenticated, service_role;

create function sborka_private.teacher_code() returns text
language plpgsql security invoker set search_path = '' as $$
declare
  owner_id uuid;
  code text := encode(extensions.gen_random_bytes(24),'hex');
begin
  select id into strict owner_id from public.profiles where role='teacher';
  insert into sborka_private.teacher_setup values(owner_id, extensions.digest(code,'sha256'), now()+interval '10 minutes')
  on conflict(teacher_id) do update set digest=excluded.digest,expires=excluded.expires;
  return code;
end $$;
revoke all on function sborka_private.teacher_code() from public, anon, authenticated, service_role;

create function public.consume_teacher_code(setup_code text) returns uuid
language sql security invoker set search_path='' as $$
  delete from sborka_private.teacher_setup s
  using public.profiles p
  where p.id=s.teacher_id and p.role='teacher'
    and s.expires>now() and s.digest=extensions.digest(setup_code,'sha256')
  returning s.teacher_id;
$$;
revoke all on function public.consume_teacher_code(text) from public, anon, authenticated;
grant execute on function public.consume_teacher_code(text) to service_role;
grant usage on schema sborka_private to service_role;
grant select, delete on sborka_private.teacher_setup to service_role;
