-- =====================================================================
-- Run this ONCE in Supabase Dashboard > SQL Editor.
-- BEFORE running: replace YOUR_EMAIL@example.com below with your admin email,
-- and create that user in Authentication > Users (with a NEW strong password).
-- AFTER running: Authentication > Providers > Email > turn OFF "Allow new users to sign up".
-- =====================================================================

-- 1) Who is the admin? (only this email passes the policies below)
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() ->> 'email') = 'shabaanammar597@gmail.com', false);
$$;

-- 2) The old password table was readable by every visitor. Remove it.
drop table if exists public.password;

-- 3) Enable RLS and remove every old (probably permissive) policy
alter table public.posts   enable row level security;
alter table public.text    enable row level security;
alter table public.imgpro  enable row level security;
alter table public.contant enable row level security;

do $$
declare r record;
begin
  for r in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('posts', 'text', 'imgpro', 'contant')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;

  for r in
    select policyname from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and (coalesce(qual, '') || ' ' || coalesce(with_check, ''))
          ~ $re$bucket_id\s*=\s*'(img|imgpro)'$re$
  loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

-- 4) Public content: everyone can read, only the admin can write
create policy "public read posts"  on public.posts  for select using (true);
create policy "admin write posts"  on public.posts  for all
  using (public.is_admin()) with check (public.is_admin());

create policy "public read text"   on public.text   for select using (true);
create policy "admin write text"   on public.text   for all
  using (public.is_admin()) with check (public.is_admin());

create policy "public read imgpro" on public.imgpro for select using (true);
create policy "admin write imgpro" on public.imgpro for all
  using (public.is_admin()) with check (public.is_admin());

-- 5) Contact messages: anyone can SEND (with length limits), only the admin can read/delete
create policy "anyone can send message" on public.contant
  for insert to anon, authenticated
  with check (
    char_length(name)   between 1 and 100 and
    char_length(email)  between 3 and 200 and
    char_length(massge) between 1 and 2000
  );
create policy "admin manage messages" on public.contant for all
  using (public.is_admin()) with check (public.is_admin());

-- 6) Storage buckets "img" and "imgpro": public files, only the admin uploads/deletes
create policy "public read site images" on storage.objects
  for select using (bucket_id in ('img', 'imgpro'));
create policy "admin write site images" on storage.objects for all
  using (bucket_id in ('img', 'imgpro') and public.is_admin())
  with check (bucket_id in ('img', 'imgpro') and public.is_admin());
