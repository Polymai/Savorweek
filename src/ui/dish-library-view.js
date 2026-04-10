const esc = (value) => String(value || '').replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const row = (item = {}) => `<div class="ingredient-item"><input class="ing-name" value="${esc(item.ingredient_name)}" placeholder="Ingredient"><input class="ing-amt" value="${esc(item.amount_text)}" placeholder="Amount"><button type="button" class="ghost small" data-remove-ingredient>Remove</button></div>`;

export function renderDishLibraryView(state) {
  const active = state.dishes.find((dish) => dish.id === state.editorDishId) || { title: '', notes: '', ingredients: [{}] };
  const rows = (active.ingredients.length ? active.ingredients : [{}]).map(row).join('');
  const cards = state.dishes.length ? state.dishes.map((dish) => `<article class="dish-card card"><div class="split"><div><h3>${esc(dish.title)}</h3><p class="muted">${esc(dish.notes || 'No notes yet.')}</p></div><div class="form-actions"><button class="ghost small" data-edit-dish="${dish.id}">Edit</button><button class="ghost small" data-delete-dish="${dish.id}">Delete</button></div></div>${dish.ingredients.length ? `<div class="pill-list">${dish.ingredients.map((item) => `<div class="pill">${esc(item.amount_text)} ${esc(item.ingredient_name)}</div>`).join('')}</div>` : `<p class="muted">No ingredients yet.</p>`}</article>`).join('') : `<div class="empty">Your dish library is empty. Add your first dinner favorite here.</div>`;
  return `<section class="section"><div class="section-head"><p class="eyebrow">Dish library</p><h2>Save favorites once, reuse all season</h2></div><div class="library"><form id="dish-form" class="card panel stack"><div><h3>${state.editorDishId ? 'Edit dish' : 'New dish'}</h3><p class="muted">Capture the meal name, notes, and ingredients.</p></div><input name="title" value="${esc(active.title)}" placeholder="Dish name" required><textarea name="notes" placeholder="Notes, sides, or reminder">${esc(active.notes)}</textarea><div id="ingredient-rows" class="ingredient-rows">${rows}</div><div class="form-actions"><button type="button" id="ingredient-add" class="ghost small">Add ingredient</button>${state.editorDishId ? `<button type="button" id="dish-cancel" class="ghost small">Cancel</button>` : ''}<button class="primary">${state.editorDishId ? 'Save changes' : 'Add dish'}</button></div></form><div class="dish-list">${cards}</div></div></section>`;
}

export function bindDishLibraryView(root, state, actions) {
  const rows = root.querySelector('#ingredient-rows');
  root.querySelector('#ingredient-add')?.addEventListener('click', () => rows?.insertAdjacentHTML('beforeend', row()));
  rows?.addEventListener('click', (event) => {
    if (!event.target.matches('[data-remove-ingredient]')) return;
    if (rows.children.length > 1) event.target.closest('.ingredient-item')?.remove();
  });
  root.querySelector('#dish-cancel')?.addEventListener('click', () => actions.onEdit(''));
  root.querySelectorAll('[data-edit-dish]').forEach((button) => button.addEventListener('click', () => actions.onEdit(button.dataset.editDish)));
  root.querySelectorAll('[data-delete-dish]').forEach((button) => button.addEventListener('click', async () => {
    if (confirm('Delete this dish from your library?')) await actions.onDelete(button.dataset.deleteDish);
  }));
  root.querySelector('#dish-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const ingredients = [...rows.querySelectorAll('.ingredient-item')].map((item) => ({
      ingredient_name: item.querySelector('.ing-name').value.trim(),
      amount_text: item.querySelector('.ing-amt').value.trim()
    })).filter((item) => item.ingredient_name);
    await actions.onSave({ id: state.editorDishId, title: form.get('title').trim(), notes: form.get('notes').trim(), ingredients });
  });
}