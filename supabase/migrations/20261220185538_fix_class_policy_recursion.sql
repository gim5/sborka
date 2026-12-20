create function sborka_private.current_user_is_teacher() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'teacher'
  );
$$;
revoke all on function sborka_private.current_user_is_teacher() from public, anon, authenticated;
grant execute on function sborka_private.current_user_is_teacher() to authenticated;

-- Не разворачиваем политики profiles внутри политики classes.
alter policy teacher_add_class on public.classes
  with check (
    teacher_id = (select auth.uid())
    and (select sborka_private.current_user_is_teacher())
  );
