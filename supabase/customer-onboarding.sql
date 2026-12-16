-- PushUp Credit: customer onboarding database
-- Run this entire script in Supabase Dashboard -> SQL Editor -> New query.
create extension if not exists pgcrypto;

create table if not exists public.customer_onboardings (
  id uuid primary key default gen_random_uuid(),
  customer_code text not null unique default ('PU-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  full_name text not null,
  phone text not null,
  national_id text not null,
  residence text not null,
  guarantor_full_name text not null,
  guarantor_phone text not null,
  guarantor_national_id text not null,
  requested_amount numeric(12,2) not null check (requested_amount between 1000 and 50000),
  repayment_days integer not null check (repayment_days in (14,21,30)),
  document_paths jsonb not null default '{}'::jsonb,
  status text not null default 'Pending' check (status in ('Pending','Approved','Declined')),
  terms_acknowledged boolean not null default false check (terms_acknowledged = true),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_onboardings_created_at_idx
  on public.customer_onboardings (created_at desc);
create index if not exists customer_onboardings_name_idx
  on public.customer_onboardings (lower(full_name));
create index if not exists customer_onboardings_phone_idx
  on public.customer_onboardings (phone);

create or replace function public.set_customer_onboarding_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists customer_onboardings_updated_at on public.customer_onboardings;
create trigger customer_onboardings_updated_at
before update on public.customer_onboardings
for each row execute function public.set_customer_onboarding_updated_at();

alter table public.customer_onboardings enable row level security;

drop policy if exists "Authenticated staff can read customer onboardings" on public.customer_onboardings;
create policy "Authenticated staff can read customer onboardings"
on public.customer_onboardings for select to authenticated using (true);

drop policy if exists "Authenticated staff can create customer onboardings" on public.customer_onboardings;
create policy "Authenticated staff can create customer onboardings"
on public.customer_onboardings for insert to authenticated
with check (auth.uid() is not null and (created_by is null or created_by = auth.uid()));

drop policy if exists "Authenticated staff can update customer onboardings" on public.customer_onboardings;
create policy "Authenticated staff can update customer onboardings"
on public.customer_onboardings for update to authenticated
using (auth.uid() is not null) with check (auth.uid() is not null);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pushup-customer-documents', 'pushup-customer-documents', false, 5242880,
        array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "Authenticated staff can upload customer documents" on storage.objects;
create policy "Authenticated staff can upload customer documents"
on storage.objects for insert to authenticated
with check (bucket_id = 'pushup-customer-documents' and auth.uid() is not null);

drop policy if exists "Authenticated staff can view customer documents" on storage.objects;
create policy "Authenticated staff can view customer documents"
on storage.objects for select to authenticated
using (bucket_id = 'pushup-customer-documents' and auth.uid() is not null);

drop policy if exists "Authenticated staff can update customer documents" on storage.objects;
create policy "Authenticated staff can update customer documents"
on storage.objects for update to authenticated
using (bucket_id = 'pushup-customer-documents' and auth.uid() is not null)
with check (bucket_id = 'pushup-customer-documents' and auth.uid() is not null);

-- No anonymous/public policies are created: customer identity documents stay private.
