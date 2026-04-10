const esc = (value) => String(value || '').replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));

export function renderIngredientListView(state) {
  const body = state.ingredients.length ? state.ingredients.map((item) => `<div class="shopping-item"><div><strong>${esc(item.name)}</strong><p class="muted">${esc(item.dishes.join(', '))}</p></div><strong>${esc(item.amount || 'As needed')}</strong></div>`).join('') : `<div class="empty">Assign dishes to weekdays and your ingredient rollup will appear here.</div>`;
  return `<section class="section"><div class="section-head"><p class="eyebrow">Ingredient rollup</p><h2>One list for the whole week</h2><p class="muted">Shared ingredients stay grouped so shopping stays simple.</p></div><div class="shopping-list">${body}</div></section>`;
}