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

  return buttonsHeader;
}
