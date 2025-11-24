-- ============================================
-- Support Tickets (Run in Supabase SQL Editor)
-- ============================================

create table if not exists support_tickets (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles(user_id) on delete cascade,
  subject varchar(200) not null,
  category varchar(20) not null check (category in ('issue','billing','feature','other')),
  priority varchar(20) not null check (priority in ('low','normal','high','urgent')),
  message text not null,
  status varchar(20) not null default 'open',
  created_at timestamp with time zone default now()
);

-- Indexes
create index if not exists idx_support_tickets_user on support_tickets(user_id);
create index if not exists idx_support_tickets_created on support_tickets(created_at desc);

-- Enable Row Level Security
alter table support_tickets enable row level security;

-- Policies: a user can insert for self and read own tickets
do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'support_tickets' and policyname = 'Support tickets insert own'
  ) then
    create policy "Support tickets insert own" on support_tickets for insert
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'support_tickets' and policyname = 'Support tickets select own'
  ) then
    create policy "Support tickets select own" on support_tickets for select
      using (auth.uid() = user_id);
  end if;
end $$;


