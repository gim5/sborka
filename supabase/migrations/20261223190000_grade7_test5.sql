-- Seed the teacher's JSON questions privately. Never commit the answer bank.
create schema quiz7;
revoke all on schema quiz7 from public, anon, authenticated;
create table quiz7.bank (q jsonb not null, unique_id text generated always as (q->>'id') stored primary key);
create table quiz7.attempt (
 token uuid primary key default gen_random_uuid(),
 created timestamptz default now(), solutions jsonb, result jsonb
);
alter table quiz7.bank enable row level security;
alter table quiz7.attempt enable row level security;

create function public.start_software5() returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 questions jsonb := '[]';
 solutions jsonb := '{}';
 question jsonb;
 opts jsonb;
 ticket uuid;
begin
 delete from quiz7.attempt where created < now()-interval '1 day';
 for question in
   select q from (select distinct on (q->>'group') q from quiz7.bank
      order by q->>'group', random()) picked order by random()
 loop
   loop
     select jsonb_agg(value order by random()) into opts from jsonb_array_elements(question->'options');
     exit when question->>'type' <> 'ordering' or
       (select jsonb_agg(value->'id' order by pos) from jsonb_array_elements(opts) with ordinality a(value,pos)) <> question->'answer';
   end loop;
   solutions := solutions || jsonb_build_object(question->>'id',question->'answer');
   question := (question - 'answer') || jsonb_build_object('options',opts);
   if question ? 'items' then
     question := question || jsonb_build_object('items',
       (select jsonb_agg(value order by random()) from jsonb_array_elements(question->'items')));
   end if;
   questions := questions || jsonb_build_array(question);
 end loop;
 if jsonb_array_length(questions) <> 10 then raise exception 'Bank unavailable'; end if;
 insert into quiz7.attempt(solutions) values(solutions) returning token into ticket;
 return jsonb_build_object('token',ticket,'questions',questions);
end $$;

create function public.finish_software5(ticket uuid, answers jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 attempt quiz7.attempt;
 points int;
 summary jsonb;
begin
 select * into strict attempt from quiz7.attempt where token=ticket and created>now()-interval '1 day' for update;
 if attempt.result is not null then return attempt.result; end if;
 select count(*) into points from jsonb_each(attempt.solutions) where answers->key = value;
 summary := jsonb_build_object('score',points,'grade',case when points>=9 then 5 when points>=7 then 4 when points>=5 then 3 else 2 end);
 update quiz7.attempt set result=summary, solutions=null where token=ticket;
 return summary;
end $$;
revoke all on function public.start_software5(), public.finish_software5(uuid,jsonb) from public;
grant execute on function public.start_software5(), public.finish_software5(uuid,jsonb) to anon, authenticated;
