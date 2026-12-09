-- ZIS English — Supabase sxemasi. Supabase: SQL Editor → shu faylni to'liq joylang → Run.
-- Qayta ishga tushirsa ham xavfsiz (idempotent).
-- Rollar: admin (hammasi), teacher (o'z o'quvchilari, huquqlari perms da), student.
-- Login "ali.valiyev" ichkarida "ali.valiyev@zis.local" email sifatida saqlanadi.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  login text unique not null check (login ~ '^[a-z0-9._-]{3,32}$'),
  name text not null,
  role text not null default 'student' check (role in ('admin','teacher','student')),
  access text[] not null default '{}',
  until date,
  teacher_id uuid references public.profiles(id) on delete set null,
  perms jsonb not null default '{}',   -- ustoz: create, edit, password, delete, stats
  created_at timestamptz not null default now()
);

create table if not exists public.activity (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('login','view','result')),
  section text not null default '' check (length(section) <= 40),
  title text not null default '' check (length(title) <= 160),
  score text not null default '' check (length(score) <= 80),
  created_at timestamptz not null default now()
);
create index if not exists activity_user_time on public.activity (user_id, created_at desc);
create index if not exists activity_time on public.activity (created_at desc);

-- yordamchilar (security definer: RLS ichida rekursiyasiz)
create or replace function public.my_role() returns text language sql stable security definer set search_path = public
as $$ select role from profiles where id = auth.uid() and (until is null or until >= current_date) $$;
create or replace function public.my_perm(p text) returns boolean language sql stable security definer set search_path = public
as $$ select coalesce((select role = 'admin' or (role = 'teacher' and coalesce((perms->>p)::boolean, false))
  from profiles where id = auth.uid() and (until is null or until >= current_date)), false) $$;
create or replace function public.is_my_student(u uuid) returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from profiles where id = u and role = 'student' and teacher_id = auth.uid()) $$;

alter table public.profiles enable row level security;
alter table public.activity enable row level security;

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or my_role() = 'admin' or (my_role() = 'teacher' and (teacher_id = auth.uid() or role = 'teacher')));

drop policy if exists activity_insert on public.activity;
create policy activity_insert on public.activity for insert to authenticated with check (user_id = auth.uid());
drop policy if exists activity_read on public.activity;
create policy activity_read on public.activity for select to authenticated
  using (user_id = auth.uid() or my_role() = 'admin' or (my_perm('stats') and is_my_student(user_id)));
-- profiles ga to'g'ridan-to'g'ri yozish yo'q: faqat quyidagi funksiyalar orqali
revoke insert, update, delete on public.profiles from anon, authenticated;
revoke update, delete on public.activity from anon, authenticated;
revoke all on public.activity from anon;
revoke all on public.profiles from anon;

-- ruxsat: admin hammasi; ustoz faqat o'z o'quvchisi ustida va admin bergan huquq bilan
create or replace function public._can(p text, target uuid) returns boolean language sql stable security definer set search_path = public
as $$ select my_role() = 'admin' or (my_perm(p) and is_my_student(target)) $$;

-- birinchi admin: tizimda admin yo'q bo'lsa, birinchi chaqiruv (login'siz) faqat admin yarata oladi
create or replace function public.zis_create_user(p_login text, p_password text, p_name text, p_role text default 'student',
  p_access text[] default '{}', p_until date default null, p_teacher uuid default null, p_perms jsonb default '{}')
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare uid uuid := gen_random_uuid(); em text; boot boolean := not exists (select 1 from profiles where role = 'admin');
begin
  p_login := lower(trim(p_login));
  if boot then
    if p_role <> 'admin' then raise exception 'Avval admin yarating'; end if;
  elsif my_role() is distinct from 'admin' then
    if not my_perm('create') or p_role <> 'student' then raise exception 'Bu amal uchun huquqingiz yo‘q'; end if;
    p_teacher := auth.uid();
  end if;
  if p_login !~ '^[a-z0-9._-]{3,32}$' then raise exception 'Login faqat lotin harf, raqam, nuqta va chiziqdan iborat bo‘lsin (3–32)'; end if;
  if length(coalesce(p_password, '')) < 8 then raise exception 'Parol kamida 8 belgi bo‘lsin'; end if;
  if length(trim(coalesce(p_name, ''))) < 2 then raise exception 'Ismni kiriting'; end if;
  if p_role not in ('admin','teacher','student') then raise exception 'Noto‘g‘ri rol'; end if;
  if exists (select 1 from profiles where login = p_login) then raise exception 'Bu login band'; end if;
  em := p_login || '@zis.local';
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', em, crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, jsonb_build_object('sub', uid::text, 'email', em, 'email_verified', true), 'email', now(), now(), now());
  insert into profiles (id, login, name, role, access, until, teacher_id, perms)
  values (uid, p_login, trim(p_name), p_role, coalesce(p_access, '{}'), p_until,
    case when p_role = 'student' then p_teacher end,
    case when p_role = 'teacher' and not boot and my_role() = 'admin' then coalesce(p_perms, '{}') else '{}' end);
  return uid;
end $$;

create or replace function public.zis_update_user(p_id uuid, p_name text, p_role text, p_access text[], p_until date, p_teacher uuid, p_perms jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if my_role() = 'admin' then
    if p_id = auth.uid() and p_role <> 'admin' then raise exception 'O‘zingizni admin rolidan chiqara olmaysiz'; end if;
    if p_role not in ('admin','teacher','student') then raise exception 'Noto‘g‘ri rol'; end if;
    update profiles set name = trim(p_name), role = p_role, access = coalesce(p_access, '{}'), until = p_until,
      teacher_id = case when p_role = 'student' then p_teacher end,
      perms = case when p_role = 'teacher' then coalesce(p_perms, '{}') else '{}' end where id = p_id;
  elsif _can('edit', p_id) then
    update profiles set name = trim(p_name), access = coalesce(p_access, '{}'), until = p_until where id = p_id;
  else raise exception 'Bu amal uchun huquqingiz yo‘q'; end if;
end $$;

create or replace function public.zis_set_password(p_id uuid, p_password text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _can('password', p_id) then raise exception 'Bu amal uchun huquqingiz yo‘q'; end if;
  if length(coalesce(p_password, '')) < 8 then raise exception 'Parol kamida 8 belgi bo‘lsin'; end if;
  update auth.users set encrypted_password = crypt(p_password, gen_salt('bf')), updated_at = now() where id = p_id;
  delete from auth.refresh_tokens where user_id = p_id::text;  -- eski sessiyalar yangilanmaydi
end $$;

create or replace function public.zis_delete_user(p_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_id = auth.uid() then raise exception 'O‘zingizni o‘chira olmaysiz'; end if;
  if not _can('delete', p_id) then raise exception 'Bu amal uchun huquqingiz yo‘q'; end if;
  delete from auth.users where id = p_id;  -- profiles va activity cascade bilan o'chadi
end $$;

create or replace function public.zis_needs_setup() returns boolean language sql stable security definer set search_path = public
as $$ select not exists (select 1 from profiles where role = 'admin') $$;

revoke execute on function public.zis_create_user, public.zis_update_user, public.zis_set_password, public.zis_delete_user,
  public._can, public.my_perm, public.is_my_student from public, anon;
grant execute on function public.zis_create_user to anon, authenticated;  -- anon faqat birinchi admin uchun (ichida tekshiriladi)
grant execute on function public.zis_update_user, public.zis_set_password, public.zis_delete_user,
  public._can, public.my_perm, public.is_my_student to authenticated;
grant execute on function public.zis_needs_setup to anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert on public.activity to authenticated;
