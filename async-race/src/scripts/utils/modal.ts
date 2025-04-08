import { createElement } from './create-element';
import { createButton } from './create-button';

export function showModal(carName: string, time: number): void {
  const modal = createElement('div', {
    classNames: ['page__modal'],
  });

  const modalContent = createElement('div', {
    classNames: ['page__modal-content'],
  });

  const modalText = createElement('p', {
    textContent: `${carName} finished in ${time} seconds.`,
  });

  const closeButton = createButton({
    text: 'Close',
    classNames: ['btn-close'],
    onClick: () => modal.remove(),
  });

  modalContent.append(modalText, closeButton);
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
}
