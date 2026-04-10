alter table public.app584_savorweek_dishes enable row level security;
alter table public.app584_savorweek_dish_ingredients enable row level security;
alter table public.app584_savorweek_week_plans enable row level security;
alter table public.app584_savorweek_weekday_assignments enable row level security;

drop policy if exists app584_savorweek_dishes_select on public.app584_savorweek_dishes;
create policy app584_savorweek_dishes_select on public.app584_savorweek_dishes
for select using (created_by = auth.uid());

drop policy if exists app584_savorweek_dishes_insert on public.app584_savorweek_dishes;
create policy app584_savorweek_dishes_insert on public.app584_savorweek_dishes
for insert with check (created_by = auth.uid());

drop policy if exists app584_savorweek_dishes_update on public.app584_savorweek_dishes;
create policy app584_savorweek_dishes_update on public.app584_savorweek_dishes
for update using (created_by = auth.uid()) with check (created_by = auth.uid());

drop policy if exists app584_savorweek_dishes_delete on public.app584_savorweek_dishes;
create policy app584_savorweek_dishes_delete on public.app584_savorweek_dishes
for delete using (created_by = auth.uid());

drop policy if exists app584_savorweek_dish_ingredients_select on public.app584_savorweek_dish_ingredients;
create policy app584_savorweek_dish_ingredients_select on public.app584_savorweek_dish_ingredients
for select using (
  created_by = auth.uid()
  and exists (
    select 1 from public.app584_savorweek_dishes d
    where d.id = dish_id and d.created_by = auth.uid()
  )
);

drop policy if exists app584_savorweek_dish_ingredients_insert on public.app584_savorweek_dish_ingredients;
create policy app584_savorweek_dish_ingredients_insert on public.app584_savorweek_dish_ingredients
for insert with check (
  created_by = auth.uid()
  and exists (
    select 1 from public.app584_savorweek_dishes d
    where d.id = dish_id and d.created_by = auth.uid()
  )
);

drop policy if exists app584_savorweek_dish_ingredients_update on public.app584_savorweek_dish_ingredients;
create policy app584_savorweek_dish_ingredients_update on public.app584_savorweek_dish_ingredients
for update using (created_by = auth.uid()) with check (
  created_by = auth.uid()
  and exists (
    select 1 from public.app584_savorweek_dishes d
    where d.id = dish_id and d.created_by = auth.uid()
  )
);

drop policy if exists app584_savorweek_dish_ingredients_delete on public.app584_savorweek_dish_ingredients;
create policy app584_savorweek_dish_ingredients_delete on public.app584_savorweek_dish_ingredients
for delete using (created_by = auth.uid());

drop policy if exists app584_savorweek_week_plans_select on public.app584_savorweek_week_plans;
create policy app584_savorweek_week_plans_select on public.app584_savorweek_week_plans
for select using (created_by = auth.uid());

drop policy if exists app584_savorweek_week_plans_insert on public.app584_savorweek_week_plans;
create policy app584_savorweek_week_plans_insert on public.app584_savorweek_week_plans
for insert with check (created_by = auth.uid());

drop policy if exists app584_savorweek_week_plans_update on public.app584_savorweek_week_plans;
create policy app584_savorweek_week_plans_update on public.app584_savorweek_week_plans
for update using (created_by = auth.uid()) with check (created_by = auth.uid());

drop policy if exists app584_savorweek_week_plans_delete on public.app584_savorweek_week_plans;
create policy app584_savorweek_week_plans_delete on public.app584_savorweek_week_plans
for delete using (created_by = auth.uid());

drop policy if exists app584_savorweek_weekday_assignments_select on public.app584_savorweek_weekday_assignments;
create policy app584_savorweek_weekday_assignments_select on public.app584_savorweek_weekday_assignments
for select using (
  created_by = auth.uid()
  and exists (
    select 1 from public.app584_savorweek_week_plans p
    where p.id = week_plan_id and p.created_by = auth.uid()
  )
);

drop policy if exists app584_savorweek_weekday_assignments_insert on public.app584_savorweek_weekday_assignments;
create policy app584_savorweek_weekday_assignments_insert on public.app584_savorweek_weekday_assignments
for insert with check (
  created_by = auth.uid()
  and exists (
    select 1 from public.app584_savorweek_week_plans p
    where p.id = week_plan_id and p.created_by = auth.uid()
  )
  and exists (
    select 1 from public.app584_savorweek_dishes d
    where d.id = dish_id and d.created_by = auth.uid()
  )
);

drop policy if exists app584_savorweek_weekday_assignments_update on public.app584_savorweek_weekday_assignments;
create policy app584_savorweek_weekday_assignments_update on public.app584_savorweek_weekday_assignments
for update using (created_by = auth.uid()) with check (
  created_by = auth.uid()
  and exists (
    select 1 from public.app584_savorweek_week_plans p
    where p.id = week_plan_id and p.created_by = auth.uid()
  )
  and exists (
    select 1 from public.app584_savorweek_dishes d
    where d.id = dish_id and d.created_by = auth.uid()
  )
);

drop policy if exists app584_savorweek_weekday_assignments_delete on public.app584_savorweek_weekday_assignments;
create policy app584_savorweek_weekday_assignments_delete on public.app584_savorweek_weekday_assignments
for delete using (created_by = auth.uid());