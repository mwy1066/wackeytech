begin;
create schema if not exists wackey_private;
revoke all on schema wackey_private from public, anon, authenticated;

create table public.wt_admin_members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.wt_admin_members enable row level security;
grant select on public.wt_admin_members to authenticated;
create policy wt_member_self on public.wt_admin_members for select to authenticated using (user_id = (select auth.uid()));
create function public.wt_is_admin() returns boolean language sql stable security invoker set search_path = '' as $$
 select auth.uid() is not null and exists (select 1 from public.wt_admin_members where user_id = auth.uid());
$$;
revoke all on function public.wt_is_admin() from public, anon;
grant execute on function public.wt_is_admin() to authenticated;
insert into public.wt_admin_members(user_id) select id from auth.users where lower(email) = 'mwy1066@gmail.com' and email_confirmed_at is not null;

create table public.wt_records (
 id uuid primary key default gen_random_uuid(),
 kind text not null check(kind in ('clients','projects','quotations','invoices')),
 reference bigint generated always as identity unique,
 data jsonb not null check(jsonb_typeof(data) = 'object' and octet_length(data::text) <= 150000),
 client_id uuid references public.wt_records(id) on delete restrict,
 project_id uuid references public.wt_records(id) on delete restrict,
 source_id uuid references public.wt_records(id) on delete restrict,
 archived boolean not null default false,
 revision integer not null default 1,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index wt_records_kind_date on public.wt_records(kind, updated_at desc);
create index wt_records_client on public.wt_records(client_id);
create index wt_records_project on public.wt_records(project_id);
create unique index wt_one_invoice_per_quote on public.wt_records(source_id) where kind = 'invoices' and source_id is not null;

create table public.wt_leads (
 id text primary key, data jsonb not null default '{}'::jsonb,
 status text not null default 'new' check(status in ('new','contacted','qualified','won','lost','archived')),
 notes text not null default '' check(length(notes) <= 20000),
 client_id uuid references public.wt_records(id) on delete restrict,
 revision integer not null default 1,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index wt_leads_client on public.wt_leads(client_id);
create table public.wt_content (
 id text primary key, draft jsonb not null, revision integer not null default 1,
 published_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check(octet_length(draft::text) <= 500000)
);
create table public.wt_published (
 id text primary key references public.wt_content(id) on delete cascade,
 body jsonb not null, updated_at timestamptz not null default now()
);
create table public.wt_content_versions (
 id bigint generated always as identity primary key,
 content_id text not null references public.wt_content(id) on delete cascade,
 body jsonb not null, created_at timestamptz not null default now(), actor uuid references auth.users(id) on delete set null
);
create index wt_content_versions_key on public.wt_content_versions(content_id,created_at desc);
create index wt_content_versions_actor on public.wt_content_versions(actor);
create table public.wt_activity (
 id bigint generated always as identity primary key, actor uuid references auth.users(id) on delete set null,
 entity text not null, entity_id text not null, action text not null,
 created_at timestamptz not null default now()
);
create index wt_activity_actor on public.wt_activity(actor);

do $$ declare t text; begin
 foreach t in array array['wt_records','wt_leads','wt_content','wt_published'] loop
  execute format('alter table public.%I enable row level security', t);
  execute format('revoke all on public.%I from anon, authenticated', t);
  execute format('grant select, insert, update on public.%I to authenticated', t);
  execute format('create policy wt_owner_select on public.%I for select to authenticated using ((select public.wt_is_admin()))', t);
  execute format('create policy wt_owner_insert on public.%I for insert to authenticated with check ((select public.wt_is_admin()))', t);
  execute format('create policy wt_owner_update on public.%I for update to authenticated using ((select public.wt_is_admin())) with check ((select public.wt_is_admin()))', t);
 end loop;
end $$;
alter table public.wt_activity enable row level security;
alter table public.wt_content_versions enable row level security;
revoke all on public.wt_activity, public.wt_content_versions from anon, authenticated;
grant select on public.wt_activity, public.wt_content_versions to authenticated;
create policy wt_owner_activity on public.wt_activity for select to authenticated using ((select public.wt_is_admin()));
create policy wt_owner_versions on public.wt_content_versions for select to authenticated using ((select public.wt_is_admin()));
grant select on public.wt_published to anon;
create policy wt_public_published on public.wt_published for select to anon using (true);
grant usage on sequence public.wt_records_reference_seq to authenticated;

create function wackey_private.record_change() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 if TG_OP = 'UPDATE' then new.revision := old.revision + 1; new.created_at := old.created_at; end if;
 new.updated_at := now();
 insert into public.wt_activity(actor,entity,entity_id,action) values(auth.uid(),TG_TABLE_NAME,new.id::text,lower(TG_OP));
 return new;
end $$;
revoke all on function wackey_private.record_change() from public, anon, authenticated;
create trigger wt_records_change before insert or update on public.wt_records for each row execute function wackey_private.record_change();
create trigger wt_leads_change before insert or update on public.wt_leads for each row execute function wackey_private.record_change();
create trigger wt_content_change before insert or update on public.wt_content for each row execute function wackey_private.record_change();

create function wackey_private.content_version() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 if not public.wt_is_admin() then raise exception 'Owner access required'; end if;
 insert into public.wt_content_versions(content_id,body,actor) values(new.id,new.body,auth.uid());
 return new;
end $$;
revoke all on function wackey_private.content_version() from public, anon, authenticated;
create trigger wt_published_version after insert or update on public.wt_published for each row execute function wackey_private.content_version();

create function public.wt_publish_content(content_key text, expected_revision integer) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare item public.wt_content; begin
 if not public.wt_is_admin() then raise exception 'Owner access required'; end if;
 select * into item from public.wt_content where id=content_key and revision=expected_revision for update;
 if not found then raise exception 'Content changed. Reload before publishing.'; end if;
 insert into public.wt_published(id,body,updated_at) values(item.id,item.draft,now()) on conflict(id) do update set body=excluded.body,updated_at=excluded.updated_at;
 update public.wt_content set published_at=now() where id=item.id returning * into item;
 return to_jsonb(item);
end $$;
revoke all on function public.wt_publish_content(text,integer) from public, anon;
grant execute on function public.wt_publish_content(text,integer) to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('wt-media','wt-media',true,4194304,array['image/png','image/jpeg','image/webp']);
create policy wt_media_read on storage.objects for select to authenticated using (bucket_id='wt-media' and (select public.wt_is_admin()));
create policy wt_media_upload on storage.objects for insert to authenticated with check (bucket_id='wt-media' and (select public.wt_is_admin()));
commit;
