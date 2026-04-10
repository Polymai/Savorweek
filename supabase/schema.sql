create extension if not exists pgcrypto;

create table if not exists public.app584_savorweek_dishes (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists app584_savorweek_dishes_created_by_idx
  on public.app584_savorweek_dishes (created_by);

create table if not exists public.app584_savorweek_dish_ingredients (
  id uuid primary key default gen_random_uuid(),
  dish_id uuid not null references public.app584_savorweek_dishes(id) on delete cascade,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  ingredient_name text not null,
  amount_text text not null default '',
  position integer not null default 0,
  created_at timestamptz not null default now(),
  unique (dish_id, position)
);

create index if not exists app584_savorweek_dish_ingredients_dish_id_idx
  on public.app584_savorweek_dish_ingredients (dish_id);

create index if not exists app584_savorweek_dish_ingredients_created_by_idx
  on public.app584_savorweek_dish_ingredients (created_by);

create table if not exists public.app584_savorweek_week_plans (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  week_start date not null,
  label text not null default '',
  created_at timestamptz not null default now(),
  unique (created_by, week_start)
);

create index if not exists app584_savorweek_week_plans_created_by_idx
  on public.app584_savorweek_week_plans (created_by);

create table if not exists public.app584_savorweek_weekday_assignments (
  id uuid primary key default gen_random_uuid(),
  week_plan_id uuid not null references public.app584_savorweek_week_plans(id) on delete cascade,
  dish_id uuid not null references public.app584_savorweek_dishes(id) on delete cascade,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  weekday text not null check (
    weekday in ('monday','tuesday','wednesday','thursday','friday')
  ),
  created_at timestamptz not null default now(),
  unique (week_plan_id, weekday)
);

create index if not exists app584_savorweek_weekday_assignments_week_plan_idx
  on public.app584_savorweek_weekday_assignments (week_plan_id);

create index if not exists app584_savorweek_weekday_assignments_created_by_idx
  on public.app584_savorweek_weekday_assignments (created_by);