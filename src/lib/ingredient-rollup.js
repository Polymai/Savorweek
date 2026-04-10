export function rollupIngredients(dishes, assignments) {
  const byDish = Object.fromEntries(dishes.map((dish) => [dish.id, dish]));
  const rollup = new Map();
  assignments.forEach((slot) => {
    const dish = byDish[slot.dish_id];
    if (!dish) return;
    dish.ingredients.forEach((item) => {
      const key = `${item.ingredient_name.trim().toLowerCase()}|${item.amount_text.trim().toLowerCase()}`;
      const row = rollup.get(key) || { name: item.ingredient_name.trim(), amount: item.amount_text.trim(), dishes: [] };
      row.dishes.push(dish.title);
      rollup.set(key, row);
    });
  });
  return [...rollup.values()].sort((a, b) => a.name.localeCompare(b.name));
}