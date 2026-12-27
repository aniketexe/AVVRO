create extension if not exists "pgcrypto";

create type public.app_role as enum ('founder', 'manager', 'employee');
create type public.event_visibility as enum ('company', 'private', 'participants');

create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text not null default '', avatar_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.user_roles (user_id uuid primary key references public.profiles(id) on delete cascade, role public.app_role not null default 'employee', created_at timestamptz not null default now());
create table public.calendar_categories (id uuid primary key default gen_random_uuid(), name text not null unique, color text not null, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.calendar_events (id uuid primary key default gen_random_uuid(), owner_id uuid not null references public.profiles(id), title text not null, description text, starts_at timestamptz not null, ends_at timestamptz not null, all_day boolean not null default false, timezone text not null default 'UTC', category_id uuid references public.calendar_categories(id), location text, visibility public.event_visibility not null default 'company', recurrence_rule text, deleted_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), constraint calendar_events_valid_time check (ends_at > starts_at));
create table public.calendar_event_participants (event_id uuid references public.calendar_events(id) on delete cascade, user_id uuid references public.profiles(id) on delete cascade, response text not null default 'pending', created_at timestamptz not null default now(), primary key (event_id, user_id));
create table public.calendar_reminders (id uuid primary key default gen_random_uuid(), event_id uuid not null references public.calendar_events(id) on delete cascade, minutes_before integer not null check (minutes_before >= 0), created_at timestamptz not null default now());
create table public.notifications (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, title text not null, body text not null, read_at timestamptz, created_at timestamptz not null default now());
create table public.audit_logs (id uuid primary key default gen_random_uuid(), actor_id uuid references public.profiles(id), action text not null, entity_type text not null, entity_id uuid, metadata jsonb not null default '{}', created_at timestamptz not null default now());
create table public.company_settings (id uuid primary key default gen_random_uuid(), key text not null unique, value jsonb not null default '{}', updated_at timestamptz not null default now());

create index calendar_events_starts_at_idx on public.calendar_events (starts_at) where deleted_at is null;
create index calendar_events_owner_idx on public.calendar_events (owner_id) where deleted_at is null;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.calendar_events enable row level security;
alter table public.calendar_event_participants enable row level security;
alter table public.calendar_categories enable row level security;
alter table public.calendar_reminders enable row level security;

create or replace function public.current_app_role() returns public.app_role language sql stable security definer set search_path = public as $$ select role from public.user_roles where user_id = auth.uid() $$;
create policy "users can read their profile" on public.profiles for select using (id = auth.uid());
create policy "authenticated users can read categories" on public.calendar_categories for select to authenticated using (true);
create policy "users can read visible events" on public.calendar_events for select to authenticated using (deleted_at is null and (visibility = 'company' or owner_id = auth.uid() or exists (select 1 from public.calendar_event_participants p where p.event_id = id and p.user_id = auth.uid())));
create policy "users can create own events" on public.calendar_events for insert to authenticated with check (owner_id = auth.uid());
create policy "owners and managers can update events" on public.calendar_events for update to authenticated using (owner_id = auth.uid() or public.current_app_role() in ('founder', 'manager')) with check (owner_id = auth.uid() or public.current_app_role() in ('founder', 'manager'));
create policy "owners and managers can delete events" on public.calendar_events for update to authenticated using (owner_id = auth.uid() or public.current_app_role() in ('founder', 'manager'));
