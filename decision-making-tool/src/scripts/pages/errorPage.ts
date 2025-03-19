import { renderPage } from '../utils/render-page';
import { createElement } from '../utils/create-element';
import { createButton } from '../utils/button-manager';

export function renderErrorPage(): void {
  const message = createElement('p', {
    textContent: 'Page not found',
    classNames: ['error-message'],
  });

  const backButton = createButton({
    text: 'Back',
    classNames: ['btn-error-back'],
    onClick: () => (window.location.hash = '#/'),
  });
  renderPage('', [message, backButton]);
}
