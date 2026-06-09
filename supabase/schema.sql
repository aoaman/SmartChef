create table if not exists pantry_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists user_equipment (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  equipment_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, equipment_id)
);
