-- Subscriptions table to store canonical billing state
create table if not exists subscriptions (
  id bigserial primary key,
  user_id uuid not null references profiles(user_id) on delete cascade,
  subscription_id text not null,
  status text not null,
  variant_id text,
  product_id text,
  customer_id text,
  store_id text,
  plan_tier text,
  renews_at timestamptz,
  ends_at timestamptz,
  trial_ends_at timestamptz,
  paused boolean default false,
  updated_at timestamptz not null default now()
);

create unique index if not exists subscriptions_user_subscription_uidx
  on subscriptions(user_id, subscription_id);

create index if not exists subscriptions_user_idx on subscriptions(user_id);
create index if not exists subscriptions_status_idx on subscriptions(status);
create index if not exists subscriptions_ends_at_idx on subscriptions(ends_at);

-- Simple idempotency ledger for webhook events
create table if not exists billing_webhook_events (
  event_key text primary key,
  received_at timestamptz not null default now()
);


