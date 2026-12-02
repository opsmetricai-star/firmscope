-- Run once in the Supabase SQL editor.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default '',
  company text not null default '',
  plan text not null default 'trial' check (plan in ('trial', 'pro', 'team')),
  created_at timestamptz not null default now()
);

create table public.usage (
  user_id uuid not null references auth.users on delete cascade,
  period date not null,
  used int not null default 0,
  primary key (user_id, period)
);

create table public.accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, domain text not null default '', industry text not null default '',
  employees int check (employees >= 0), notes text not null default '',
  created_at timestamptz not null default now()
);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  full_name text not null, title text not null default '', company_domain text not null default '',
  email text not null default '', phone text not null default '',
  email_score int, phone_score int,
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.source_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  source text not null, reliability int not null check (reliability between 1 and 5),
  full_name text not null, company_domain text not null,
  email text not null default '', phone text not null default '',
  observed_at date
);

create table public.lists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table public.list_members (
  list_id uuid not null, contact_id uuid not null,
  user_id uuid not null default auth.uid(),
  primary key (list_id, contact_id),
  foreign key (list_id, user_id) references public.lists (id, user_id) on delete cascade,
  foreign key (contact_id, user_id) references public.contacts (id, user_id) on delete cascade
);

create table public.ai_briefs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  account_id uuid not null references public.accounts on delete cascade,
  content jsonb not null, created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null check (length(email) <= 254),
  name text not null default '' check (length(name) <= 200),
  topic text not null default '' check (length(topic) <= 50),
  message text not null default '' check (length(message) <= 4000),
  created_at timestamptz not null default now()
);

create index on public.accounts (user_id);
create index on public.contacts (user_id);
create index on public.source_records (user_id, company_domain);

alter table public.profiles enable row level security;
alter table public.usage enable row level security;
alter table public.accounts enable row level security;
alter table public.contacts enable row level security;
alter table public.source_records enable row level security;
alter table public.lists enable row level security;
alter table public.list_members enable row level security;
alter table public.ai_briefs enable row level security;
alter table public.leads enable row level security;

create policy own_read on public.profiles for select using (id = auth.uid());
create policy own_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- Users may edit their name and company, never their plan.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (full_name, company) on public.profiles to authenticated;

create policy own_read on public.usage for select using (user_id = auth.uid());
revoke insert, update, delete on public.usage from anon, authenticated;

create policy own_all on public.accounts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_all on public.contacts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_all on public.source_records for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_all on public.lists for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_all on public.list_members for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own_all on public.ai_briefs for all using (user_id = auth.uid())
  with check (user_id = auth.uid() and exists (select 1 from public.accounts a where a.id = account_id and a.user_id = auth.uid()));
create policy anyone_insert on public.leads for insert to anon, authenticated with check (true);

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Monthly credit allowances. Keep in step with lib/plans.ts.
create function public.consume_credits(amount int) returns boolean language plpgsql security definer set search_path = '' as $$
declare allowance int; month date := date_trunc('month', now())::date; ok int;
begin
  if auth.uid() is null or amount < 1 then return false; end if;
  select case plan when 'team' then 5000 when 'pro' then 1000 else 50 end into allowance
    from public.profiles where id = auth.uid();
  insert into public.usage (user_id, period) values (auth.uid(), month) on conflict do nothing;
  update public.usage set used = used + amount
    where user_id = auth.uid() and period = month and used + amount <= allowance;
  get diagnostics ok = row_count;
  return ok = 1;
end $$;
revoke execute on function public.consume_credits(int) from public, anon;
grant execute on function public.consume_credits(int) to authenticated;
