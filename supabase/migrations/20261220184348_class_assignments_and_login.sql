-- Тренировочные отметки, не оценки. Имена и открытые логины не хранятся.
create table sborka_private.learners (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  fingerprint text unique not null check (fingerprint ~ '^[0-9a-f]{64}$')
);
create index learners_class on sborka_private.learners(class_id);
create table sborka_private.tasks (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes on delete cascade,
  material text not null check(material in ('files','powers','turtle','logic','python','sound','robot','recursion')),
  created_at timestamptz not null default now(),
  unique(class_id,material)
);
create table sborka_private.marks (
  learner uuid references sborka_private.learners on delete cascade,
  task uuid references sborka_private.tasks on delete cascade,
  primary key(learner,task)
);
create index marks_task on sborka_private.marks(task);
create table sborka_private.sessions (
  digest bytea primary key, learner uuid not null references sborka_private.learners on delete cascade,
  expires timestamptz not null default now()+interval '2 hours'
);
create index sessions_expiry on sborka_private.sessions(expires);
create index sessions_user on sborka_private.sessions(learner);
create table sborka_private.attempts (bucket bigint primary key, count int not null);
revoke all on sborka_private.learners,sborka_private.tasks,sborka_private.marks,sborka_private.sessions,sborka_private.attempts from public,anon,authenticated;
alter table sborka_private.learners enable row level security;
alter table sborka_private.tasks enable row level security;
alter table sborka_private.marks enable row level security;
alter table sborka_private.sessions enable row level security;
alter table sborka_private.attempts enable row level security;

create function sborka_private.teacher_portal(op text, payload jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid := auth.uid(); target uuid;
begin
  if uid is null or not exists(select from public.profiles where id=uid and role='teacher') then
    raise exception 'forbidden' using errcode='42501';
  end if;
  if op='enroll' then
    if jsonb_array_length(payload) not between 1 and 500 then raise exception 'size'; end if;
    if exists(select from jsonb_array_elements(payload) x where not exists(
      select from public.classes c where c.teacher_id=uid and c.name=x->>'group'
    )) then raise exception 'class'; end if;
    insert into sborka_private.learners(class_id,fingerprint)
    select c.id, x->>'key' from jsonb_array_elements(payload) x
      join public.classes c on c.teacher_id=uid and c.name=x->>'group'
    on conflict(fingerprint) do nothing;
    if exists(select from jsonb_array_elements(payload) x where not exists(
      select from sborka_private.learners l join public.classes c on c.id=l.class_id
      where c.teacher_id=uid and c.name=x->>'group' and l.fingerprint=x->>'key'
    )) then raise exception 'conflict'; end if;
  elsif op in ('assign','remove') then
    select id into strict target from public.classes where teacher_id=uid and name=payload->>'group';
    if op='assign' then
      insert into sborka_private.tasks(class_id,material) values(target,payload->>'material') on conflict do nothing;
    else
      delete from sborka_private.tasks where class_id=target and id=(payload->>'id')::uuid;
    end if;
  elsif op is distinct from 'list' then raise exception 'op'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('name',c.name,
    'students',coalesce((select jsonb_agg(jsonb_build_object('key',l.fingerprint,'done',
      coalesce((select jsonb_agg(m.task) from sborka_private.marks m where m.learner=l.id),'[]')))
      from sborka_private.learners l where l.class_id=c.id),'[]'),
    'tasks',coalesce((select jsonb_agg(jsonb_build_object('id',t.id,'material',t.material) order by t.created_at desc)
      from sborka_private.tasks t where t.class_id=c.id),'[]')) order by c.name)
    from public.classes c where c.teacher_id=uid),'[]');
end $$;

create function sborka_private.learner_portal(op text, credential text, task_id uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare pupil uuid; group_id uuid; ticket text; attempts_now int;
  minute_id bigint := floor(extract(epoch from now())/60);
begin
  if credential is null or credential !~ '^[0-9a-f]{64}$' then return null; end if;
  if op='login' then
    delete from sborka_private.attempts where bucket < minute_id-2;
    insert into sborka_private.attempts values(minute_id,1)
      on conflict(bucket) do update set count=sborka_private.attempts.count+1 returning count into attempts_now;
    if attempts_now>90 then return '{"limited":true}'; end if;
    select id into pupil from sborka_private.learners where fingerprint=credential;
    if pupil is null then return null; end if;
    delete from sborka_private.sessions where expires<=now();
    ticket := encode(extensions.gen_random_bytes(32),'hex');
    insert into sborka_private.sessions(digest,learner) values(extensions.digest(ticket,'sha256'),pupil);
  else
    select learner into pupil from sborka_private.sessions where digest=extensions.digest(credential,'sha256') and expires>now();
    if pupil is null then return null; end if;
    if op='logout' then
      delete from sborka_private.sessions where digest=extensions.digest(credential,'sha256');
      return '{}'::jsonb;
    end if;
  end if;
  select class_id into strict group_id from sborka_private.learners where id=pupil;
  if op in ('done','undo') then
    if not exists(select from sborka_private.tasks where id=task_id and class_id=group_id) then raise exception 'task'; end if;
    if op='done' then
      insert into sborka_private.marks values(pupil,task_id) on conflict do nothing;
    else
      delete from sborka_private.marks where learner=pupil and task=task_id;
    end if;
  elsif op not in ('login','list') then raise exception 'op'; end if;
  return jsonb_build_object('ticket',ticket,'tasks',coalesce((
    select jsonb_agg(jsonb_build_object('id',t.id,'material',t.material,'done',m.task is not null) order by t.created_at desc)
    from sborka_private.tasks t left join sborka_private.marks m on m.task=t.id and m.learner=pupil
    where t.class_id=group_id),'[]'));
end $$;

create function public.teacher_portal(op text,payload jsonb) returns jsonb
language sql security invoker set search_path='' as 'select sborka_private.teacher_portal(op,payload)';
create function public.learner_portal(op text,credential text,task_id uuid) returns jsonb
language sql security invoker set search_path='' as 'select sborka_private.learner_portal(op,credential,task_id)';
grant usage on schema sborka_private to anon,authenticated;
revoke all on function sborka_private.teacher_portal(text,jsonb), public.teacher_portal(text,jsonb),
 sborka_private.learner_portal(text,text,uuid),public.learner_portal(text,text,uuid) from public,anon,authenticated;
grant execute on function sborka_private.teacher_portal(text,jsonb),public.teacher_portal(text,jsonb) to authenticated;
grant execute on function sborka_private.learner_portal(text,text,uuid),public.learner_portal(text,text,uuid) to anon;
