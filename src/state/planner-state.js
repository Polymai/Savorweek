const state = { session: null, user: null, dishes: [], assignments: [], ingredients: [], weekPlanId: '', loading: true, error: '', message: '', authBusy: false, editorDishId: '' };
const listeners = new Set();

export const getState = () => state;
export const subscribe = (fn) => (listeners.add(fn), () => listeners.delete(fn));
export const setState = (patch) => { Object.assign(state, patch); listeners.forEach((fn) => fn(state)); };