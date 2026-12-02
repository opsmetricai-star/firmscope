-- Run in the Supabase SQL editor after schema.sql. Safe to run more than once.

-- Plans
alter table public.profiles drop constraint if exists profiles_plan_check;
update public.profiles set plan = 'pro' where plan = 'team';
alter table public.profiles add constraint profiles_plan_check check (plan in ('trial', 'starter', 'plus', 'pro'));
alter table public.profiles add column if not exists stripe_subscription_id text;

create or replace function public.consume_credits(amount int) returns boolean language plpgsql security definer set search_path = '' as $$
declare allowance int; month date := date_trunc('month', now())::date; ok int;
begin
  if auth.uid() is null or amount < 1 then return false; end if;
  select case plan when 'pro' then 3000 when 'plus' then 1000 when 'starter' then 500 else 50 end into allowance
    from public.profiles where id = auth.uid();
  insert into public.usage (user_id, period) values (auth.uid(), month) on conflict do nothing;
  update public.usage set used = used + amount
    where user_id = auth.uid() and period = month and used + amount <= allowance;
  get diagnostics ok = row_count;
  return ok = 1;
end $$;
revoke execute on function public.consume_credits(int) from public, anon;
grant execute on function public.consume_credits(int) to authenticated;

-- Table privileges (needed when the project does not expose new tables automatically). RLS still applies.
revoke all on public.profiles, public.usage, public.accounts, public.contacts, public.source_records,
  public.lists, public.list_members, public.ai_briefs, public.leads from anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.profiles, public.usage to authenticated;
grant update (full_name, company) on public.profiles to authenticated;
grant select, insert, update, delete on public.accounts, public.contacts, public.source_records,
  public.lists, public.list_members, public.ai_briefs to authenticated;
grant insert on public.leads to anon, authenticated;
grant select, update on public.profiles to service_role;
grant select on public.leads to service_role;
