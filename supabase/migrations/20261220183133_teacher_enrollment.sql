create schema if not exists sborka_private;
revoke all on schema sborka_private from public, anon, authenticated;
create table sborka_private.teacher_invites (email text primary key);
revoke all on sborka_private.teacher_invites from public, anon, authenticated;
alter table sborka_private.teacher_invites enable row level security;

-- Одноразовое назначение учителя после подтверждения почты.
create function sborka_private.activate_teacher() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email_confirmed_at is not null and new.email is not null
     and new.raw_app_meta_data ->> 'provider' = 'email'
     and new.last_sign_in_at is not null then
    delete from sborka_private.teacher_invites where email = lower(new.email);
    if found then
      insert into public.profiles(id, display_name, role)
      values (new.id, 'Учитель', 'teacher');
    end if;
  end if;
  return new;
end;
$$;
revoke all on function sborka_private.activate_teacher() from public, anon, authenticated;
create trigger sborka_activate_teacher after insert or update of last_sign_in_at, email_confirmed_at on auth.users
for each row execute function sborka_private.activate_teacher();

create unique index classes_teacher_name on public.classes(teacher_id,name);
alter table public.classes alter column teacher_id set default auth.uid();
grant insert(name) on public.classes to authenticated;
create policy teacher_add_class on public.classes for insert to authenticated
with check (teacher_id = (select auth.uid()) and exists (
  select 1 from public.profiles where id = (select auth.uid()) and role = 'teacher'
));
