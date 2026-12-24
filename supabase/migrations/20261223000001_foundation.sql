-- Phase 3 Part 1: people, stores, drafts, published versions, products, photos.
--
-- Who can read what:
--  * Everything lives in the schema "app". Supabase's Data API only serves "public", so nothing here is reachable through it.
--    On top of that every table has row-level security and no rights for Supabase's public roles.
--  * store_editor: the editor's server switches to this role for each request and says which user is asking
--    (set_config('app.user_id', ...)). The policies below then only show rows of stores that user belongs to.
--  * store_reader: the public store. It can call app.live_store() and nothing else, so drafts can't leak.
--  * Sign-in tables have no policy at all: only the server's own sign-in code (the table owner) reaches them.
--
-- Orders and customers come in Part 2. They will hang off app.stores(id) and copy product names and prices
-- at the time of the order, so nothing here needs to change for them.

create schema if not exists app;
revoke all on schema app from public;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'store_editor') then create role store_editor nologin; end if;
  if not exists (select 1 from pg_roles where rolname = 'store_reader') then create role store_reader nologin; end if;
  execute format('grant store_editor, store_reader to %I', current_user);
end $$;
grant usage on schema app to store_editor, store_reader;

-- ---------- sign-in (column names follow Better Auth) ----------
create table app.users (
  id text primary key,
  name text not null default '',
  email text not null unique,
  email_verified boolean not null default false,
  image text,
  locale text not null default 'en' check (locale in ('en', 'th', 'id')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table app.sessions (
  id text primary key,
  user_id text not null references app.users(id) on delete cascade,
  token text not null unique,
  expires_at timestamptz not null,
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index sessions_user on app.sessions(user_id);
create table app.accounts (
  id text primary key,
  user_id text not null references app.users(id) on delete cascade,
  account_id text not null,
  provider_id text not null,
  access_token text, refresh_token text, id_token text,
  access_token_expires_at timestamptz, refresh_token_expires_at timestamptz,
  scope text, password text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index accounts_user on app.accounts(user_id);
create table app.verifications (
  id text primary key,
  identifier text not null,
  value text not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index verifications_identifier on app.verifications(identifier);
create table app.rate_limits (
  id text primary key,
  key text not null unique,
  count integer not null,
  last_request bigint not null
);
-- One row per code sent. Counted before sending, so nobody can flood an inbox or run up a bill.
create table app.code_sends (
  id bigint generated always as identity primary key,
  channel text not null check (channel in ('email', 'sms', 'whatsapp')),
  recipient_hash text not null,
  ip_hash text not null,
  sent_at timestamptz not null default now()
);
create index code_sends_recipient on app.code_sends(recipient_hash, sent_at);
create index code_sends_ip on app.code_sends(ip_hash, sent_at);

-- ---------- stores ----------
create table app.stores (
  id uuid primary key,
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$'),
  country text not null check (country in ('TH', 'ID')),
  chat_handle text check (length(chat_handle) <= 40),
  created_by text not null references app.users(id),
  created_at timestamptz not null default now(),
  content_rev integer not null default 1, -- goes up when products or store settings change; compared with the published version
  live_version_id uuid,
  first_published_at timestamptz
);
create table app.store_members (
  store_id uuid not null references app.stores(id) on delete cascade,
  user_id text not null references app.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner')), -- staff roles come with the plans
  created_at timestamptz not null default now(),
  primary key (store_id, user_id)
);
create index store_members_user on app.store_members(user_id);

create table app.drafts (
  store_id uuid primary key references app.stores(id) on delete cascade,
  doc jsonb not null,
  revision integer not null default 1, -- a save must name the revision it started from
  updated_at timestamptz not null default now(),
  updated_by text not null references app.users(id)
);
create table app.published_versions (
  id uuid primary key,
  store_id uuid not null references app.stores(id) on delete cascade,
  number integer not null,
  doc jsonb not null,       -- the seller's full document, for "Restore"
  snapshot jsonb not null,  -- the public copy: the only thing a buyer's browser ever gets
  draft_revision integer not null,
  content_rev integer not null,
  summary jsonb not null default '[]',
  name text check (length(name) <= 60),
  restored_from integer,
  published_at timestamptz not null default now(),
  published_by text not null references app.users(id),
  unique (store_id, number),
  unique (store_id, id)
);
alter table app.stores add constraint stores_live_version foreign key (id, live_version_id) references app.published_versions(store_id, id) deferrable initially deferred;

-- ---------- products ----------
create table app.products (
  id uuid primary key,
  store_id uuid not null references app.stores(id) on delete cascade,
  code text not null unique check (code ~ '^[a-z0-9]{8}$'),
  name text not null check (length(name) between 1 and 240),
  description text not null default '',
  price_minor bigint not null check (price_minor > 0),
  compare_at_minor bigint check (compare_at_minor > 0),
  photos text[] not null default '{}' check (cardinality(photos) <= 9),
  hidden boolean not null default false,
  hide_when_sold_out boolean not null default false,
  track_stock boolean not null default false,
  stock integer check (stock >= 0),
  translations jsonb,
  position integer not null default 0,
  revision integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (store_id, id)
);
create index products_store on app.products(store_id, position);
create table app.product_options (
  product_id uuid not null,
  store_id uuid not null,
  position smallint not null check (position between 0 and 2),
  name text not null,
  choices text[] not null check (cardinality(choices) between 1 and 50),
  primary key (product_id, position),
  foreign key (store_id, product_id) references app.products(store_id, id) on delete cascade
);
create table app.product_variants (
  product_id uuid not null,
  store_id uuid not null,
  key text not null, -- "Red / M"
  price_minor bigint check (price_minor > 0), -- empty = the product's price
  stock integer check (stock >= 0),
  primary key (product_id, key),
  foreign key (store_id, product_id) references app.products(store_id, id) on delete cascade
);
create index product_options_store on app.product_options(store_id);
create index product_variants_store on app.product_variants(store_id);

create table app.images (
  id uuid primary key,
  store_id uuid not null references app.stores(id) on delete cascade,
  width integer not null check (width > 0),
  height integer not null check (height > 0),
  bytes integer not null check (bytes > 0),
  created_at timestamptz not null default now(),
  created_by text not null references app.users(id)
);
create index images_store on app.images(store_id, created_at);

-- ---------- who is asking ----------
create function app.me() returns text language sql stable set search_path = '' as $$ select nullif(current_setting('app.user_id', true), '') $$;
create function app.is_member(p_store uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from app.store_members m where m.store_id = p_store and m.user_id = app.me())
$$;
-- The person who made a store may join it once, while it still has no members.
create function app.can_claim(p_store uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from app.stores s where s.id = p_store and s.created_by = app.me())
     and not exists (select 1 from app.store_members m where m.store_id = p_store)
$$;
-- "Is this address free?" without showing whose it is.
create function app.slug_taken(p_slug text, p_except uuid) returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from app.stores s where s.slug = p_slug and s.id is distinct from p_except)
$$;
-- The public store. known = the address exists; snapshot is empty until the first publish.
create function app.live_store(p_slug text) returns table (store_id uuid, version integer, published_at timestamptz, snapshot jsonb)
language sql stable security definer set search_path = '' as $$
  select s.id, v.number, v.published_at, v.snapshot
  from app.stores s left join app.published_versions v on v.id = s.live_version_id and v.store_id = s.id
  where s.slug = p_slug
$$;
revoke all on all functions in schema app from public;
grant execute on function app.me(), app.is_member(uuid), app.can_claim(uuid), app.slug_taken(text, uuid) to store_editor;
grant execute on function app.live_store(text) to store_reader;

-- ---------- rights and row-level security ----------
grant select, insert on app.stores to store_editor;
grant update (slug, chat_handle, content_rev, live_version_id, first_published_at) on app.stores to store_editor;
grant select, insert on app.store_members to store_editor;
grant select, insert on app.drafts to store_editor;
grant update (doc, revision, updated_at, updated_by) on app.drafts to store_editor;
grant select, insert on app.published_versions to store_editor;
grant update (name) on app.published_versions to store_editor;
grant select, insert, update, delete on app.products, app.product_options, app.product_variants to store_editor;
grant select, insert on app.images to store_editor;

do $$
declare t text; r text;
begin
  for t in select tablename from pg_tables where schemaname = 'app' loop
    execute format('alter table app.%I enable row level security', t);
    execute format('revoke all on app.%I from public', t);
    -- Supabase's public roles. They don't exist on a plain Postgres.
    foreach r in array array['anon', 'authenticated', 'service_role'] loop
      if exists (select 1 from pg_roles where rolname = r) then execute format('revoke all on app.%I from %I', t, r); end if;
    end loop;
  end loop;
  foreach r in array array['anon', 'authenticated', 'service_role'] loop
    if exists (select 1 from pg_roles where rolname = r) then execute format('revoke all on schema app from %I', r); end if;
  end loop;
end $$;

create policy member_reads on app.stores for select to store_editor using (app.is_member(id));
create policy member_changes on app.stores for update to store_editor using (app.is_member(id)) with check (app.is_member(id));
create policy anyone_creates on app.stores for insert to store_editor with check (created_by = app.me());
create policy member_reads on app.store_members for select to store_editor using (app.is_member(store_id));
create policy creator_joins on app.store_members for insert to store_editor with check (user_id = app.me() and app.can_claim(store_id));
create policy member_all on app.drafts for all to store_editor using (app.is_member(store_id)) with check (app.is_member(store_id));
create policy member_all on app.published_versions for all to store_editor using (app.is_member(store_id)) with check (app.is_member(store_id));
create policy member_all on app.products for all to store_editor using (app.is_member(store_id)) with check (app.is_member(store_id));
create policy member_all on app.product_options for all to store_editor using (app.is_member(store_id)) with check (app.is_member(store_id));
create policy member_all on app.product_variants for all to store_editor using (app.is_member(store_id)) with check (app.is_member(store_id));
create policy member_all on app.images for all to store_editor using (app.is_member(store_id)) with check (app.is_member(store_id));
