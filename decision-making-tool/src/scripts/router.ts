import { renderListOptions } from './pages/listOptions';
import { renderDecisionPicker } from './pages/decisionPicker';
import { renderErrorPage } from './pages/errorPage';

const routes: Record<string, () => void> = {
  '#list-options': renderListOptions,
  '#decision-picker': renderDecisionPicker,
};

export function handleRouteChange(): void {
  const route = window.location.hash;
  (routes[route] || renderErrorPage)();
}

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('DOMContentLoaded', handleRouteChange);
