const esc = (value) => String(value || '').replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));

export function renderAuthView(state) {
  const note = state.error ? `<div class="notice error">${esc(state.error)}</div>` : state.message ? `<div class="notice success">${esc(state.message)}</div>` : '';
  if (state.user) {
    return `<header class="topbar card"><div><p class="eyebrow">Savorweek</p><h1>Your calm weeknight planner</h1><p class="muted">Keep dinner choices, rotate favorites, and shop from one tidy list.</p></div><div class="account"><div class="inline-meta"><strong>${esc(state.user.email)}</strong><p class="muted">Household account</p></div><button id="signout-btn" class="ghost">Sign out</button></div></header>${note}`;
  }
  return `<section class="hero card"><div class="hero-grid"><div class="hero-copy"><p class="eyebrow">Savorweek</p><h1>Weeknight dinner, mapped before the rush.</h1><p>Build a dish library, plan Monday to Friday in one view, and roll every ingredient into a single shopping list.</p><div class="hero-points"><div><strong>Fast planning</strong><p class="muted">Assign dishes to weekdays in seconds.</p></div><div><strong>Reusable favorites</strong><p class="muted">Store recipes once and reuse them every week.</p></div><div><strong>Instant shopping list</strong><p class="muted">Aggregate ingredients from your current plan automatically.</p></div></div></div><div class="auth-panels"><section class="panel card"><h2>Sign in</h2><form id="signin-form"><input name="email" type="email" placeholder="Email" required><input name="password" type="password" placeholder="Password" required><button class="primary" ${state.authBusy ? 'disabled' : ''}>${state.authBusy ? 'Working...' : 'Sign in'}</button></form></section><section class="panel card"><h2>Create household account</h2><form id="signup-form"><input name="email" type="email" placeholder="Email" required><input name="password" type="password" minlength="6" placeholder="Password" required><button class="ghost" ${state.authBusy ? 'disabled' : ''}>${state.authBusy ? 'Working...' : 'Create account'}</button></form></section></div></div>${note}</section>`;
}

export function bindAuthView(root, actions) {
  root.querySelector('#signin-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await actions.onSignIn(form.get('email'), form.get('password'));
  });
  root.querySelector('#signup-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await actions.onSignUp(form.get('email'), form.get('password'));
  });
  root.querySelector('#signout-btn')?.addEventListener('click', actions.onSignOut);
}