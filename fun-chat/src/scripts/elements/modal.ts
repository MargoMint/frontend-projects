import createElement from '../utils/create-element';

export default function showFormError(message: string): void {
  const errorMessage = createElement('p', {
    textContent: message,
    classNames: ['page__form-error'],
  });

  const form = document.querySelector('.page__form');
  if (form) {
    form.prepend(errorMessage);
  }
}

export function reconnectModal(): void {
  if (document.querySelector('.page__reconnect-modal')) return;

  const overlay = createElement('div', {
    classNames: ['page__reconnect-overlay'],
  });

  const reconnectModal = createElement('div', {
    classNames: ['page__reconnect-modal'],
  });

  const reconnectModalMessage = createElement('p', {
    textContent: 'Потеряно соединение с сервером. Пытаемся восстановить...',
    classNames: ['page__reconnect-modal-message'],
  });

  reconnectModal.appendChild(reconnectModalMessage);
  overlay.appendChild(reconnectModal);
  document.body.appendChild(overlay);
}
