import renderListOptions from './pages/listOptionsPage';
import renderDecisionPicker from './pages/decisionPickerPage';
import renderErrorPage from './pages/errorPage';

const routes: Record<string, () => void> = {
  '#/': renderListOptions,
  '#decision-picker': renderDecisionPicker,
};

export function handleRouteChange(): void {
  const route = window.location.hash || '#/';
  (routes[route] || renderErrorPage)();
}

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    window.location.hash = '#/';
  }
  handleRouteChange();
});
