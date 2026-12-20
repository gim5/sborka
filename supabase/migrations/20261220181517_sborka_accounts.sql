-- Профили создаёт доверенный сервер после регистрации в Supabase Auth.
create table public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 64),
  teacher_id uuid not null references auth.users(id)
);
create index classes_teacher_idx on public.classes(teacher_id);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (length(trim(display_name)) between 1 and 120),
  role text not null check (role in ('teacher','student')),
  class_id uuid references public.classes(id),
  check (role <> 'teacher' or class_id is null)
);
create index profiles_class_idx on public.profiles(class_id);

-- Самостоятельная тренировка. Для оценок требуются отдельные серверные записи.
create table public.practice_progress (
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  activity_id text not null check (length(trim(activity_id)) between 1 and 160),
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 65536),
  primary key (user_id, activity_id)
);

alter table public.classes enable row level security;
alter table public.profiles enable row level security;
alter table public.practice_progress enable row level security;
revoke all on public.classes, public.profiles, public.practice_progress from public, anon, authenticated;
grant select on public.classes, public.profiles, public.practice_progress to authenticated;
grant insert (activity_id, state), update (state) on public.practice_progress to authenticated;
grant select, insert, update, delete on public.classes, public.profiles, public.practice_progress to service_role;

create policy teacher_classes on public.classes for select to authenticated
  using (teacher_id = (select auth.uid()));
create policy visible_profiles on public.profiles for select to authenticated
  using (id = (select auth.uid()) or class_id in
    (select id from public.classes where teacher_id = (select auth.uid())));
create policy visible_progress on public.practice_progress for select to authenticated
  using (user_id = (select auth.uid()) or user_id in
    (select p.id from public.profiles p join public.classes c on c.id = p.class_id
     where c.teacher_id = (select auth.uid())));
create policy own_insert on public.practice_progress for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy own_update on public.practice_progress for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
