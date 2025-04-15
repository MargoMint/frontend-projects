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
