import { renderGaragePage } from './pages/garage-page';
import { renderWinnersPage } from './pages/winners-page';

const routes: Record<string, () => void> = {
  '#/': renderGaragePage,
  '#winners': renderWinnersPage,
};

export function handleRouteChange(): void {
  const route = window.location.hash || '#/';
  const renderPage = routes[route];

  if (renderPage) {
    renderPage();
  }
}

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    window.location.hash = '#/';
  }
  handleRouteChange();
});
