import { restoreSession, onAuthChange, signIn, signUp, signOut } from './auth/session.js';
import { listDishes, createDish, updateDish, deleteDish } from './api/dishes-api.js';
import { getCurrentWeekPlan, saveAssignment } from './api/plans-api.js';
import { rollupIngredients } from './lib/ingredient-rollup.js';
import { getState, setState, subscribe } from './state/planner-state.js';
import { renderAuthView, bindAuthView } from './ui/auth-view.js';
import { renderWeeklyPlanView, bindWeeklyPlanView } from './ui/weekly-plan-view.js';
import { renderDishLibraryView, bindDishLibraryView } from './ui/dish-library-view.js';
import { renderIngredientListView } from './ui/ingredient-list-view.js';

const root = document.querySelector('#app');
const blank = { dishes: [], assignments: [], ingredients: [], weekPlanId: '', editorDishId: '' };

async function loadPlanner() {
  if (!getState().user) return setState({ ...blank, loading: false });
  setState({ loading: true, error: '' });
  try {
    const [dishes, plan] = await Promise.all([listDishes(), getCurrentWeekPlan()]);
    setState({ dishes, assignments: plan.assignments, ingredients: rollupIngredients(dishes, plan.assignments), weekPlanId: plan.weekPlan.id, loading: false });
  } catch (error) { setState({ loading: false, error: error.message || 'Unable to load planner.' }); }
}

function render() {
  const state = getState();
  root.innerHTML = `<div class="app-shell">${renderAuthView(state)}${state.user ? `<main class="dashboard">${renderWeeklyPlanView(state)}${renderDishLibraryView(state)}${renderIngredientListView(state)}</main>` : ''}</div>`;
  bindAuthView(root, { onSignIn: handleSignIn, onSignUp: handleSignUp, onSignOut: handleSignOut });
  bindWeeklyPlanView(root, { onAssign: handleAssign });
  bindDishLibraryView(root, state, { onEdit: (id) => setState({ editorDishId: id, message: '' }), onSave: handleSaveDish, onDelete: handleDeleteDish });
}

async function handleSignIn(email, password) {
  setState({ authBusy: true, error: '', message: '' });
  try { await signIn(email, password); } catch (error) { setState({ error: error.message || 'Unable to sign in.' }); }
  setState({ authBusy: false });
}

async function handleSignUp(email, password) {
  setState({ authBusy: true, error: '', message: '' });
  try {
    const data = await signUp(email, password);
    const message = data.session ? 'Account created. You are signed in.' : 'Check your email to confirm your account.';
    setState({ message });
  } catch (error) { setState({ error: error.message || 'Unable to create account.' }); }
  setState({ authBusy: false });
}

async function handleSignOut() {
  try { await signOut(); } catch (error) { setState({ error: error.message || 'Unable to sign out.' }); }
}

async function handleAssign(weekday, dishId) {
  try { await saveAssignment(getState().weekPlanId, weekday, dishId || null); await loadPlanner(); }
  catch (error) { setState({ error: error.message || 'Unable to update plan.' }); }
}

async function handleSaveDish(payload) {
  try { payload.id ? await updateDish(payload) : await createDish(payload); setState({ editorDishId: '', message: 'Dish saved.', error: '' }); await loadPlanner(); }
  catch (error) { setState({ error: error.message || 'Unable to save dish.' }); }
}

async function handleDeleteDish(id) {
  try { await deleteDish(id); setState({ message: 'Dish removed.', error: '' }); await loadPlanner(); }
  catch (error) { setState({ error: error.message || 'Unable to delete dish.' }); }
}

subscribe(render);
render();
restoreSession().then((session) => { setState({ session, user: session?.user || null }); return loadPlanner(); }).catch((error) => setState({ loading: false, error: error.message || 'Unable to start app.' }));
onAuthChange(async (session) => { setState({ session, user: session?.user || null, message: '', ...blank }); await loadPlanner(); });