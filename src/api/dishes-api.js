import { supabase } from '../config/supabase.js';

const DISHES = 'app584_savorweek_dishes';
const INGREDIENTS = 'app584_savorweek_dish_ingredients';

export async function listDishes() {
  const { data: dishes, error } = await supabase.from(DISHES).select('id,title,notes,updated_at').order('title');
  if (error) throw error;
  if (!dishes.length) return [];
  const ids = dishes.map((dish) => dish.id);
  const query = supabase.from(INGREDIENTS).select('id,dish_id,ingredient_name,amount_text,position');
  const { data: ingredients, error: ingredientsError } = await query.in('dish_id', ids).order('position');
  if (ingredientsError) throw ingredientsError;
  return dishes.map((dish) => ({ ...dish, ingredients: ingredients.filter((item) => item.dish_id === dish.id) }));
}

export async function createDish(payload) {
  const { data, error } = await supabase.from(DISHES).insert([{ title: payload.title, notes: payload.notes }]).select('id').single();
  if (error) throw error;
  if (payload.ingredients.length) {
    const rows = payload.ingredients.map((item, index) => ({ dish_id: data.id, ingredient_name: item.ingredient_name, amount_text: item.amount_text, position: index }));
    const { error: ingredientError } = await supabase.from(INGREDIENTS).insert(rows);
    if (ingredientError) throw ingredientError;
  }
}

export async function updateDish(payload) {
  const stamp = new Date().toISOString();
  const update = await supabase.from(DISHES).update({ title: payload.title, notes: payload.notes, updated_at: stamp }).eq('id', payload.id);
  if (update.error) throw update.error;
  const wipe = await supabase.from(INGREDIENTS).delete().eq('dish_id', payload.id);
  if (wipe.error) throw wipe.error;
  if (payload.ingredients.length) {
    const rows = payload.ingredients.map((item, index) => ({ dish_id: payload.id, ingredient_name: item.ingredient_name, amount_text: item.amount_text, position: index }));
    const { error } = await supabase.from(INGREDIENTS).insert(rows);
    if (error) throw error;
  }
}

export async function deleteDish(id) {
  const { error } = await supabase.from(DISHES).delete().eq('id', id);
  if (error) throw error;
}