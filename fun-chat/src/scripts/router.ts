import renderAuthenticationPage from './pages/authentication-page';
import renderAboutPage from './pages/about-page';
import { initializeChatPage } from './utils/chat-page-manager';

let previousRoute = '';

export function setPreviousRoute(route: string): void {
  previousRoute = route;
}

export function getPreviousRoute(): string {
  return previousRoute;
}

const routes: Record<string, () => Promise<void>> = {
  '#/': async () => await renderAuthenticationPage(),
  '#chat': async () => {
    await initializeChatPage();
  },
  '#about': async () => await renderAboutPage(),
};

let currentRoute = window.location.hash || '#/';

export function handleRouteChange(): void {
  const newRoute = window.location.hash || '#/';

  if (newRoute === '#about') {
    setPreviousRoute(currentRoute);
  }

  currentRoute = newRoute;

  const renderPage = routes[newRoute];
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
