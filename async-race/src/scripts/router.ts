import { renderGaragePage } from './pages/garage-page';
import { renderWinnersPage } from './pages/winners-page';

const routes: Record<string, () => Promise<void>> = {
  '#/': async () => await renderGaragePage(),
  '#winners': async () => await renderWinnersPage(),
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

window.addEventListener('load', () => {
  localStorage.removeItem('currentPage');
});
