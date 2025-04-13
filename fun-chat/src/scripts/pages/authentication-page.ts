import createElement from '../utils/create-element';
import createButton from '../utils/create-button';
import createAboutButton from '../elements/about-button';
import renderPage from '../utils/render-page';

export default function renderAuthenticationPage(): void {
  const pageForm = createElement('form', {
    classNames: ['page__form'],
  });

  const inputsContainer = createElement('div', {
    classNames: ['page__form-container'],
  });

  const usernameInput = createElement('input', {
    classNames: ['page__form-input', 'page__form-input-name'],
    attributes: {
      type: 'text',
      placeholder: 'Имя пользователя',
      name: 'username',
      required: 'true',
    },
  });

  const passwordInput = createElement('input', {
    classNames: ['page__form-input', 'page__form-input-password'],
    attributes: {
      type: 'password',
      placeholder: 'Пароль',
      name: 'password',
      required: 'true',
    },
  });

  const toChatButton = createButton({
    text: 'Войти в приложение',
    classNames: ['page__btn-authentication'],
    id: 'authentication',
    onClick: () => (window.location.hash = '#chat'),
  });

  inputsContainer.append(usernameInput, passwordInput);
  pageForm.append(inputsContainer, toChatButton);

  const aboutButton = createAboutButton();

  renderPage([pageForm, aboutButton]);
}
