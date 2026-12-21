-- Тренировочная статистика. Результат проверки сообщает клиент.
create table sborka_private.study_results (
  learner uuid references sborka_private.learners on delete cascade,
  activity text not null check(length(activity) between 1 and 200),
  answer text not null check(octet_length(answer)<=32768),
  correct boolean not null,
  tries integer not null default 1,
  solved boolean not null,
  checked_at timestamptz not null default now(),
  primary key (learner,activity)
);
create table sborka_private.study_state (
  learner uuid references sborka_private.learners on delete cascade,
  slot text not null check(length(slot) between 1 and 1024),
  content text check(octet_length(content)<=262144),
  version uuid not null,
  primary key (learner,slot)
);
create table sborka_private.study_batches (
  learner uuid references sborka_private.learners on delete cascade,
  batch uuid not null, saved_at timestamptz not null default now(),
  primary key(learner,batch)
);
alter table sborka_private.study_results enable row level security;
alter table sborka_private.study_state enable row level security;
alter table sborka_private.study_batches enable row level security;
revoke all on sborka_private.study_state,sborka_private.study_results,sborka_private.study_batches from public,anon,authenticated;

create function sborka_private.study(credential text, payload jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  pupil uuid;
  gid uuid;
  entry jsonb;
  batch_id uuid;
  conflicts jsonb := '[]';
begin
  if credential is null or length(credential)<>64 then return null; end if;
  select l.id,l.class_id into pupil,gid from sborka_private.sessions s
    join sborka_private.learners l on s.learner=l.id
    where s.digest=extensions.digest(credential,'sha256') and s.expires>now() for update of l;
  if pupil is null then return null; end if;
  if payload is null then
    return jsonb_build_object('state',coalesce((select jsonb_object_agg(slot,jsonb_build_array(content,version))
      from sborka_private.study_state where learner=pupil),'{}'),
      'results',coalesce((select jsonb_agg(to_jsonb(r)-'learner' order by checked_at desc)
      from sborka_private.study_results r where learner=pupil),'[]'));
  end if;
  if octet_length(payload::text)>1500000 or jsonb_array_length(payload->'checks')>100 then raise exception 'size'; end if;
  batch_id := (payload->>'batch')::uuid;
  delete from sborka_private.study_batches where learner=pupil and saved_at < now()-interval '1 day';
  insert into sborka_private.study_batches(learner,batch) values(pupil,batch_id) on conflict do nothing;
  if not found then return '{"duplicate":true}'; end if;
  for entry in select value from jsonb_array_elements(payload->'slots') loop
    insert into sborka_private.study_state as prior(learner,slot,content,version)
    values(pupil,entry->>'slot',entry->>'value',batch_id)
    on conflict(learner,slot) do update set content=excluded.content,version=excluded.version
      where prior.version=(entry->>'previous')::uuid;
    if not found then
      conflicts := conflicts || jsonb_build_array(entry->>'slot');
    end if;
  end loop;
  for entry in select value from jsonb_array_elements(payload->'checks') loop
    insert into sborka_private.study_results as prior(learner,activity,answer,correct,solved)
    values(pupil,entry->>'activity',entry->>'answer',(entry->>'correct')::boolean,(entry->>'correct')::boolean)
    on conflict (learner,activity) do update set answer=excluded.answer,correct=excluded.correct,
      solved=prior.solved or excluded.correct,tries=prior.tries+1,checked_at=now();
    if (entry->>'correct')::boolean then
      insert into sborka_private.marks(learner,task)
        select pupil,id from sborka_private.tasks
        where class_id=gid and material=split_part(entry->>'activity',':',1)
        on conflict do nothing;
    end if;
  end loop;
  if (select coalesce(sum(octet_length(content)+length(slot)),0) from sborka_private.study_state where learner=pupil)>1048576
    or (select count(*) from sborka_private.study_state where learner=pupil)>256
    or (select coalesce(sum(octet_length(answer)+length(activity)+80),0) from sborka_private.study_results where learner=pupil)>1048576
    then raise exception 'quota'; end if;
  return jsonb_build_object('conflicts',conflicts);
end $$;

create function sborka_private.study_report(fingerprint_key text) returns jsonb
language sql stable security definer set search_path='' as $$
  select coalesce(jsonb_agg(to_jsonb(r)-'learner' order by r.checked_at desc),'[]')
    from sborka_private.study_results r
    join sborka_private.learners l on l.id=r.learner
    join public.classes c on c.id=l.class_id
    join public.profiles p on p.id=c.teacher_id
    where p.id=(select auth.uid()) and p.role='teacher' and l.fingerprint=fingerprint_key;
$$;
create function public.study(credential text,payload jsonb) returns jsonb
language sql security invoker set search_path='' as 'select sborka_private.study(credential,payload)';
create function public.study_report(fingerprint_key text) returns jsonb
language sql stable security invoker set search_path='' as 'select sborka_private.study_report(fingerprint_key)';
revoke all on function sborka_private.study(text,jsonb),public.study(text,jsonb),
  sborka_private.study_report(text),public.study_report(text) from public,anon,authenticated;
grant execute on function sborka_private.study(text,jsonb),public.study(text,jsonb) to anon;
grant execute on function sborka_private.study_report(text),public.study_report(text) to authenticated;

-- Закрываем ручную смену отметок в старом интерфейсе.
create or replace function public.learner_portal(op text,credential text,task_id uuid) returns jsonb
language sql security invoker set search_path='' as $$
  select case when op in ('login','list','logout') then sborka_private.learner_portal(op,credential,task_id) else sborka_private.learner_portal('list',credential,null) end;
$$;
