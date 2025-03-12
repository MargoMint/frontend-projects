import { renderPage } from '../utils/render-page';
import { createElement } from '../utils/create-element';

export function renderErrorPage(): void {
  const message = createElement('p', { textContent: 'Page not found.' });

  const button = createElement('button', {
    textContent: 'Back',
    events: {
      click: () => (window.location.hash = '#list-options'),
    },
  });
  renderPage('Error Page', [message, button]);
}
