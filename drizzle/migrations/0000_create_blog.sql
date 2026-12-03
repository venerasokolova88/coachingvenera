create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles where user_id = _user_id and role = _role
  )
$$;

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_bg text not null default '',
  title_en text not null default '',
  excerpt_bg text not null default '',
  excerpt_en text not null default '',
  body_bg text not null default '',
  body_en text not null default '',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index blog_posts_published_idx on public.blog_posts (published, published_at desc);

grant select on public.blog_posts to anon;
grant select, insert, update, delete on public.blog_posts to authenticated;
grant all on public.blog_posts to service_role;
alter table public.blog_posts enable row level security;

create policy "Anyone can read published posts" on public.blog_posts
  for select to anon, authenticated using (published = true);
create policy "Author can read all posts" on public.blog_posts
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "Author can create posts" on public.blog_posts
  for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Author can edit posts" on public.blog_posts
  for update to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));
create policy "Author can delete posts" on public.blog_posts
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

do $$
begin
  if exists (select 1 from pg_policies where roles && array['public', 'anon']::name[] and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'a policy that calls has_role still applies to anon: add to authenticated before this revoke';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.touch_blog_post()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;
create trigger blog_posts_touch before insert or update on public.blog_posts
  for each row execute function public.touch_blog_post();

-- The site author is the account with Venera's verified email.
create or replace function public.grant_author_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email_confirmed_at is not null and lower(new.email) = 'venerasokolova@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end;
$$;
revoke execute on function public.grant_author_role() from public, anon, authenticated;
create trigger grant_author_role_on_signup after insert on auth.users
  for each row execute function public.grant_author_role();
create trigger grant_author_role_on_confirm after update of email_confirmed_at, email on auth.users
  for each row execute function public.grant_author_role();