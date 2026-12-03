create or replace function public.touch_blog_post()
returns trigger language plpgsql set search_path = public as $$
begin
  new.title_bg := btrim(new.title_bg);
  new.title_en := btrim(new.title_en);
  new.body_bg := btrim(new.body_bg);
  new.body_en := btrim(new.body_en);
  if new.published and not ((new.title_bg <> '' and new.body_bg <> '') or (new.title_en <> '' and new.body_en <> '')) then
    raise exception 'A published post needs a title and text in at least one language';
  end if;
  new.updated_at := now();
  if new.published and new.published_at is null then new.published_at := now(); end if;
  return new;
end;
$$;
create or replace function public.grant_author_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.email_confirmed_at is not null and lower(new.email) = 'venerasokolova@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict (user_id, role) do nothing;
  else
    delete from public.user_roles where user_id = new.id and role = 'admin';
  end if;
  return new;
end;
$$;
revoke execute on function public.grant_author_role() from public, anon, authenticated;