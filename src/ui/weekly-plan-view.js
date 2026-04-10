const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

export function renderWeeklyPlanView(state) {
  const options = state.dishes.map((dish) => `<option value="${dish.id}">${dish.title}</option>`).join('');
  const cards = DAYS.map((day) => {
    const pick = state.assignments.find((item) => item.weekday === day);
    const dish = state.dishes.find((item) => item.id === pick?.dish_id);
    return `<article class="day-card ${state.loading ? 'loading' : ''}"><h3>${day}</h3><p class="muted">${dish ? `Dinner: ${dish.title}` : 'No dish assigned yet.'}</p><select data-day="${day}" ${state.loading || !state.dishes.length ? 'disabled' : ''}><option value="">Open night</option>${options}</select></article>`.replace(`value="${pick?.dish_id}"`, `value="${pick?.dish_id}" selected`);
  }).join('');
  const empty = !state.dishes.length ? `<div class="empty">Start by adding a dish to your library, then assign it to a weekday.</div>` : '';
  return `<section class="section"><div class="section-head"><p class="eyebrow">Weekly plan</p><h2>Monday to Friday dinners</h2><p class="muted">Pick one saved dish for each weekday.</p></div>${empty}<div class="week-grid">${cards}</div></section>`;
}

export function bindWeeklyPlanView(root, actions) {
  root.querySelectorAll('[data-day]').forEach((select) => {
    select.value = select.querySelector(`option[selected]`)?.value || select.value;
    select.addEventListener('change', () => actions.onAssign(select.dataset.day, select.value));
  });
}