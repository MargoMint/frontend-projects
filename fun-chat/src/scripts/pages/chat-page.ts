import createAboutButton from '../elements/about-button';
import createElement from '../utils/create-element';
import createButton from '../utils/create-button';
import renderPage from '../utils/render-page';
import logo from '@/img/logo.png';
import { logoutUser } from '../sockets/websocket';

export default function renderChatPage(): void {
  const userLogin = sessionStorage.getItem('login');
  const userPassword = sessionStorage.getItem('password');

  if (!userLogin || !userPassword) {
    window.location.hash = '#/';
    return;
  }

  const chatContainer = createElement('div', {
    classNames: ['page__chat'],
  });

  const chatHeader = createElement('div', {
    classNames: ['page__chat-header'],
  });

  const appName = createElement('h1', {
    textContent: 'Fun Chat',
    classNames: ['page__chat-title'],
  });

  let chatUserName = createElement('h2', {
    textContent: userLogin,
    classNames: ['page__chat-user-name'],
  });

  const charButtonsContainer = createElement('div', {
    classNames: ['page__chat-buttons'],
  });

  const exitButton = createButton({
    text: 'Выход',
    classNames: ['page__btn-exit'],
    id: 'exit',
    onClick: async () => {
      await logoutUser(userLogin, userPassword);
      sessionStorage.removeItem('login');
      sessionStorage.removeItem('password');
      window.location.hash = '#/';
    },
  });

  const aboutButton = createAboutButton();

  charButtonsContainer.append(aboutButton, exitButton);
  chatHeader.append(appName, chatUserName, charButtonsContainer);

  const mainContent = createElement('div', {
    classNames: ['page__chat-content'],
  });

  const sidebar = createElement('div', {
    classNames: ['page__chat-sidebar'],
  });

  const searchInput = createElement('input', {
    classNames: ['page__chat-search-input'],
    attributes: {
      type: 'text',
      placeholder: 'Поиск пользователя...',
      name: 'search-user',
    },
  });

  sidebar.appendChild(searchInput);

  const chatArea = createElement('div', {
    classNames: ['page__chat-area'],
  });

  const chatAreaHeader = createElement('div', {
    classNames: ['page__chat-area-header'],
  });

  const chatAreaUserStatus = createElement('p', {
    textContent: 'Онлайн',
    classNames: ['page__chat-area-status'],
  });

  chatAreaHeader.appendChild(chatAreaUserStatus);

  const chatAreaMain = createElement('div', {
    classNames: ['page__chat-area-main'],
  });

  const chatAreaMainEmpty = createElement('p', {
    textContent: 'Начните общение с пользователем',
    classNames: ['page__chat-area-main_empty'],
  });

  chatAreaMain.appendChild(chatAreaMainEmpty);

  const chatAreaSendMessage = createElement('div', {
    classNames: ['page__chat-area-send'],
  });

  const chatAreaSendMessageForm = createElement('form', {
    classNames: ['page__chat-area-form'],
  });

  const chatAreaSendMessageInput = createElement('input', {
    classNames: ['page__chat-area-input'],
    attributes: {
      type: 'text',
      placeholder: 'Введите сообщение...',
      name: 'send-message',
    },
  });

  const chatAreaSendMessageSubmit = createButton({
    text: 'Отправить',
    classNames: ['page__chat-area-button'],
    id: 'send-message',
    onClick: () => console.log('1'),
  });

  chatAreaSendMessageForm.append(chatAreaSendMessageInput, chatAreaSendMessageSubmit);

  chatAreaSendMessage.appendChild(chatAreaSendMessageForm);
  chatArea.append(chatAreaHeader, chatAreaMain, chatAreaSendMessage);
  mainContent.append(sidebar, chatArea);

  const chatFooter = createElement('div', {
    classNames: ['page__chat-footer'],
  });

  const schoolLink = createElement('a', {
    attributes: {
      href: 'https://rs.school/',
      target: '_blank',
    },
    classNames: ['page__chat-footer-school'],
  });

  const schoolLogo = createElement('img', {
    attributes: {
      src: logo,
      alt: 'RS School logo',
    },
    classNames: ['page__chat-footer-logo'],
  });

  schoolLink.appendChild(schoolLogo);

  const authorLink = createElement('a', {
    textContent: '© MargoMint, 2025',
    classNames: ['page__chat-footer-author'],
    attributes: {
      href: 'https://github.com/MargoMint',
      target: '_blank',
    },
  });

  chatFooter.append(schoolLink, authorLink);
  chatContainer.append(chatHeader, mainContent, chatFooter);

  renderPage([chatContainer]);
}
