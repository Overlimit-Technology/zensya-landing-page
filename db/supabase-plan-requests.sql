create extension if not exists pgcrypto;

create table if not exists public.plan_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  request_type text not null check (request_type in ('contact', 'plan')),
  status text not null check (status in ('new', 'pending_payment', 'payment_submitted', 'paid', 'cancelled')),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  clinic_name text,
  staff_size text,
  selected_plan text,
  billing_cycle text check (billing_cycle in ('monthly', 'yearly')),
  message text not null,
  payment_provider text,
  payment_reference text,
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists plan_requests_status_idx on public.plan_requests (status);
create index if not exists plan_requests_email_idx on public.plan_requests (email);
create index if not exists plan_requests_created_at_idx on public.plan_requests (created_at desc);

create or replace function public.set_plan_requests_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_plan_requests_updated_at on public.plan_requests;

create trigger trg_plan_requests_updated_at
before update on public.plan_requests
for each row
execute function public.set_plan_requests_updated_at();
