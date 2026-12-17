-- Leads from the website quote form.
-- Row level security is on with no policies, so browser keys cannot read or write.
-- Only the server, using the service role key, can access this table.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  language text not null default 'en' check (language in ('en', 'ms')),
  name text not null check (char_length(name) between 1 and 120),
  company text check (char_length(company) <= 160),
  email text not null check (char_length(email) between 3 and 254),
  whatsapp text check (char_length(whatsapp) <= 32),
  target_country text not null check (char_length(target_country) <= 80),
  product text not null check (product in (
    'balm', 'lip_balm', 'skincare', 'white_pepper',
    'black_pepper', 'private_label_spices', 'other'
  )),
  order_quantity text not null check (char_length(order_quantity) <= 60),
  stage text not null check (stage in ('idea', 'existing_brand', 'importer', 'retailer')),
  message text check (char_length(message) <= 2000),
  source_page text check (char_length(source_page) <= 300),
  landing_page text check (char_length(landing_page) <= 300),
  referrer text check (char_length(referrer) <= 500),
  utm jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in (
    'new', 'contacted', 'qualified', 'sample_sent', 'quoted', 'won', 'lost', 'spam'
  )),
  webhook_status text not null default 'pending' check (webhook_status in (
    'pending', 'sent', 'failed'
  ))
);

alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
