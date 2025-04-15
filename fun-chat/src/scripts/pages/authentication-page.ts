import createElement from '../utils/create-element';
import createButton from '../utils/create-button';
import createAboutButton from '../elements/about-button';
import renderPage from '../utils/render-page';
import { connectWebSocket, sendMessage, getSocket } from '../sockets/websocket';
import type {
  UserLoginPayload,
  UserCredentials,
  ResponseMessage,
  LoginResponsePayload,
} from '../sockets/types';
import showFormError from '../elements/modal';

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
    onClick: async () => {
      const user: UserCredentials = {
        login: usernameInput.value.trim(),
        password: passwordInput.value.trim(),
      };

      const passwordRegex = /^[A-Za-z0-9]{6,}$/;

      const existingError = document.querySelector('.page__form-error');
      if (existingError) {
        existingError.remove();
      }

      if (!user.login || !user.password) {
        showFormError('Пожалуйста, заполните все поля');
        return;
      }

      if (!passwordRegex.test(user.password)) {
        showFormError(
          'Пароль должен содержать минимум 6 символов и включать только латинские буквы и цифры.'
        );
        return;
      }

      try {
        connectWebSocket();
        await waitForSocketOpen();

        const response: ResponseMessage<unknown> = await sendMessage<UserLoginPayload>(
          'USER_LOGIN',
          { user }
        );

        if (isLoginResponsePayload(response)) {
          if (response.payload.user.isLogined) {
            sessionStorage.setItem('login', user.login);
            sessionStorage.setItem('password', user.password);
            window.location.hash = '#chat';
          } else {
            showFormError('Неверный логин или пароль');
          }
        } else {
          showFormError('Ошибка входа. Проверьте данные.');
        }
      } catch (error) {
        if (error instanceof Error) {
          showFormError(`Ошибка подключения: ${error.message}`);
        } else {
          showFormError('Неизвестная ошибка подключения');
        }
      }
    },
  });

  inputsContainer.append(usernameInput, passwordInput);
  pageForm.append(inputsContainer, toChatButton);

  const aboutButton = createAboutButton();

  renderPage([pageForm, aboutButton]);
}

function waitForSocketOpen(): Promise<void> {
  const socket = getSocket();

  return new Promise((resolve, reject) => {
    if (!socket) return reject(new Error('WebSocket не поддерживается'));

    if (socket.readyState === WebSocket.OPEN) {
      resolve();
    } else {
      socket.addEventListener('open', () => resolve());
      socket.addEventListener('error', () => reject(new Error('Ошибка WebSocket')));
    }
  });
}

function isLoginResponsePayload(
  response: ResponseMessage<unknown>
): response is ResponseMessage<LoginResponsePayload> {
  return (
    response.type === 'USER_LOGIN' &&
    typeof response.payload === 'object' &&
    response.payload !== null &&
    'user' in response.payload &&
    typeof response.payload?.user === 'object' &&
    response.payload.user !== null &&
    'isLogined' in response.payload.user &&
    typeof response.payload?.user?.isLogined === 'boolean'
  );
}
