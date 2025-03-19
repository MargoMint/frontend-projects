import { createElement } from './create-element';
import { createButton } from './button-manager';

export function createModal(message: string, onClose: () => void): HTMLElement {
  const modal = createElement('div', { classNames: ['modal'] });

  const modalContent = createElement('div', {
    classNames: ['modal__content'],
  });

  const modalMessage = createElement('p', {
    textContent: message,
    classNames: ['modal__message'],
  });

  const closeModalButton = createButton({
    text: 'Close',
    classNames: ['btn-close-modal'],
    onClick: () => closeModal(modal, onClose),
  });

  modalContent.append(modalMessage, closeModalButton);
  modal.appendChild(modalContent);

  handleModalClick(modal, onClose);

  return modal;
}

export function closeModal(modal: HTMLElement, onClose: () => void): void {
  if (modal.parentElement) {
    modal.parentElement.removeChild(modal);
  }
  onClose();
}

export function handleModalClick(
  modal: HTMLElement,
  onClose: () => void,
): void {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal(modal, onClose);
    }
  });
}
