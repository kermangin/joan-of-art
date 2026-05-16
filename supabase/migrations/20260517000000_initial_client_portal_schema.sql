-- Phase 1/2 client portal foundation.
-- This creates the core records the dashboard will eventually read from.
-- Payments remain intentionally generic here; Stripe-specific tables/webhooks come later.

create extension if not exists "pgcrypto";

create type public.project_offer as enum (
  'cocoon_consult',
  'winged_in_a_week',
  'in_full_flight'
);

create type public.project_status as enum (
  'lead',
  'intake',
  'audit',
  'blueprint',
  'build',
  'launched',
  'paused',
  'complete'
);

create type public.task_status as enum (
  'upcoming',
  'active',
  'blocked',
  'complete'
);

create type public.edit_request_status as enum (
  'submitted',
  'triage',
  'ai_assisted_draft',
  'studio_review',
  'studio_escalation',
  'approved',
  'complete',
  'cancelled'
);

create type public.edit_request_risk as enum (
  'low',
  'medium',
  'high'
);

create type public.subscription_status as enum (
  'trialing',
  'active',
  'paused',
  'past_due',
  'cancelled',
  'ended'
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text not null,
  brand_name text,
  website_url text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint clients_email_format check (position('@' in email) > 1)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  name text not null,
  offer public.project_offer not null,
  status public.project_status not null default 'intake',
  summary text,
  next_step text,
  progress integer not null default 0,
  start_date date,
  target_launch_date date,
  launched_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_progress_range check (progress >= 0 and progress <= 100)
);

create table public.questionnaire_responses (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  project_id uuid references public.projects(id) on delete cascade,
  response jsonb not null default '{}'::jsonb,
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.build_tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  status public.task_status not null default 'upcoming',
  sort_order integer not null default 0,
  due_date date,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.edit_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null,
  description text not null,
  category text,
  status public.edit_request_status not null default 'submitted',
  risk public.edit_request_risk,
  page_url text,
  requested_at timestamptz not null default now(),
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  offer public.project_offer not null default 'in_full_flight',
  status public.subscription_status not null default 'trialing',
  trial_ends_at timestamptz,
  current_period_starts_at timestamptz,
  current_period_ends_at timestamptz,
  cancelled_at timestamptz,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint subscriptions_in_full_flight_only check (offer = 'in_full_flight')
);

create index clients_user_id_idx on public.clients(user_id);
create index clients_email_idx on public.clients(email);
create index projects_client_id_idx on public.projects(client_id);
create index projects_status_idx on public.projects(status);
create index questionnaire_responses_client_id_idx on public.questionnaire_responses(client_id);
create index questionnaire_responses_project_id_idx on public.questionnaire_responses(project_id);
create index build_tasks_project_id_sort_order_idx on public.build_tasks(project_id, sort_order);
create index build_tasks_status_idx on public.build_tasks(status);
create index edit_requests_client_id_idx on public.edit_requests(client_id);
create index edit_requests_project_id_idx on public.edit_requests(project_id);
create index edit_requests_status_idx on public.edit_requests(status);
create index subscriptions_client_id_idx on public.subscriptions(client_id);
create index subscriptions_status_idx on public.subscriptions(status);

create trigger clients_set_updated_at
before update on public.clients
for each row execute function public.set_updated_at();

create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

create trigger questionnaire_responses_set_updated_at
before update on public.questionnaire_responses
for each row execute function public.set_updated_at();

create trigger build_tasks_set_updated_at
before update on public.build_tasks
for each row execute function public.set_updated_at();

create trigger edit_requests_set_updated_at
before update on public.edit_requests
for each row execute function public.set_updated_at();

create trigger subscriptions_set_updated_at
before update on public.subscriptions
for each row execute function public.set_updated_at();

alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.questionnaire_responses enable row level security;
alter table public.build_tasks enable row level security;
alter table public.edit_requests enable row level security;
alter table public.subscriptions enable row level security;

create policy "Clients can read their own client record"
on public.clients for select
to authenticated
using (user_id = auth.uid());

create policy "Clients can update their own client record"
on public.clients for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Clients can read their own projects"
on public.projects for select
to authenticated
using (
  exists (
    select 1
    from public.clients
    where clients.id = projects.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Clients can read their own questionnaire responses"
on public.questionnaire_responses for select
to authenticated
using (
  exists (
    select 1
    from public.clients
    where clients.id = questionnaire_responses.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Clients can insert their own questionnaire responses"
on public.questionnaire_responses for insert
to authenticated
with check (
  exists (
    select 1
    from public.clients
    where clients.id = questionnaire_responses.client_id
      and clients.user_id = auth.uid()
  )
  and (
    questionnaire_responses.project_id is null
    or exists (
      select 1
      from public.projects
      where projects.id = questionnaire_responses.project_id
        and projects.client_id = questionnaire_responses.client_id
    )
  )
);

create policy "Clients can update their own questionnaire responses"
on public.questionnaire_responses for update
to authenticated
using (
  exists (
    select 1
    from public.clients
    where clients.id = questionnaire_responses.client_id
      and clients.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.clients
    where clients.id = questionnaire_responses.client_id
      and clients.user_id = auth.uid()
  )
  and (
    questionnaire_responses.project_id is null
    or exists (
      select 1
      from public.projects
      where projects.id = questionnaire_responses.project_id
        and projects.client_id = questionnaire_responses.client_id
    )
  )
);

create policy "Clients can read their own build tasks"
on public.build_tasks for select
to authenticated
using (
  exists (
    select 1
    from public.projects
    join public.clients on clients.id = projects.client_id
    where projects.id = build_tasks.project_id
      and clients.user_id = auth.uid()
  )
);

create policy "Clients can read their own edit requests"
on public.edit_requests for select
to authenticated
using (
  exists (
    select 1
    from public.clients
    where clients.id = edit_requests.client_id
      and clients.user_id = auth.uid()
  )
);

create policy "Clients can insert their own edit requests"
on public.edit_requests for insert
to authenticated
with check (
  exists (
    select 1
    from public.clients
    where clients.id = edit_requests.client_id
      and clients.user_id = auth.uid()
  )
  and (
    edit_requests.project_id is null
    or exists (
      select 1
      from public.projects
      where projects.id = edit_requests.project_id
        and projects.client_id = edit_requests.client_id
    )
  )
);

create policy "Clients can read their own subscriptions"
on public.subscriptions for select
to authenticated
using (
  exists (
    select 1
    from public.clients
    where clients.id = subscriptions.client_id
      and clients.user_id = auth.uid()
  )
);
