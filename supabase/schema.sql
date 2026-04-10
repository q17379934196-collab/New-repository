create extension if not exists "pgcrypto";

create table if not exists study_items (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  kind text not null check (kind in ('word', 'sentence', 'note')),
  front text not null,
  back text,
  tags text[] not null default '{}',
  review_level int not null default 0,
  next_review_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_study_items_user_next_date
  on study_items(user_id, next_review_date);

create table if not exists review_logs (
  id uuid primary key default gen_random_uuid(),
  study_item_id uuid not null references study_items(id) on delete cascade,
  rating text not null check (rating in ('again', 'good')),
  reviewed_at timestamptz not null default now()
);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_set_updated_at on study_items;
create trigger trg_set_updated_at
before update on study_items
for each row execute function set_updated_at();
