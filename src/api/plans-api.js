import { supabase } from '../config/supabase.js';

const PLANS = 'app584_savorweek_week_plans';
const ASSIGNMENTS = 'app584_savorweek_weekday_assignments';

export function getWeekStart(date = new Date()) {
  const copy = new Date(date);
  const offset = (copy.getDay() + 6) % 7;
  copy.setDate(copy.getDate() - offset);
  return copy.toISOString().slice(0, 10);
}

export async function getCurrentWeekPlan() {
  const weekStart = getWeekStart();
  const found = await supabase.from(PLANS).select('id,week_start,label').eq('week_start', weekStart).maybeSingle();
  if (found.error) throw found.error;
  const plan = found.data || (await supabase.from(PLANS).insert([{ week_start: weekStart, label: `Week of ${weekStart}` }]).select('id,week_start,label').single()).data;
  const { data: assignments, error } = await supabase.from(ASSIGNMENTS).select('id,weekday,dish_id').eq('week_plan_id', plan.id);
  if (error) throw error;
  return { weekPlan: plan, assignments };
}

export async function saveAssignment(weekPlanId, weekday, dishId) {
  if (!dishId) {
    const { error } = await supabase.from(ASSIGNMENTS).delete().eq('week_plan_id', weekPlanId).eq('weekday', weekday);
    if (error) throw error;
    return;
  }
  const { error } = await supabase.from(ASSIGNMENTS).upsert([{ week_plan_id: weekPlanId, weekday, dish_id: dishId }], { onConflict: 'week_plan_id,weekday' });
  if (error) throw error;
}