import { createElement } from './create-element';
import { createButton } from './create-button';

export function createNavigation(
  onGarageClick: () => void,
  onWinnersClick: () => void,
): HTMLElement {
  const buttonsHeader = createElement('div', {
    classNames: ['page__btn-header'],
  });

  const toGarageButton = createButton({
    text: 'To garage',
    classNames: ['btn-garage'],
    onClick: onGarageClick,
  });

  const toWinnersButton = createButton({
    text: 'To winners',
    classNames: ['btn-winners'],
    onClick: onWinnersClick,
  });

  buttonsHeader.appendChild(toGarageButton);
  buttonsHeader.appendChild(toWinnersButton);

  updateButtonsState(toGarageButton, toWinnersButton);

  window.addEventListener('hashchange', () =>
    updateButtonsState(toGarageButton, toWinnersButton),
  );

  return buttonsHeader;
}

function updateButtonsState(
  toGarageButton: HTMLButtonElement,
  toWinnersButton: HTMLButtonElement,
): void {
  const hash = window.location.hash;

  toGarageButton.disabled = hash === '#/';
  toWinnersButton.disabled = hash === '#winners';

  toGarageButton.classList.toggle('disabled', hash === '#/');
  toWinnersButton.classList.toggle('disabled', hash === '#winners');
}

export function navigateTo(hash: string): void {
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  }
}
