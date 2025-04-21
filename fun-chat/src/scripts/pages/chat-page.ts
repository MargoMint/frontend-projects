import createAboutButton from '../elements/about-button';
import createElement from '../utils/create-element';
import createButton from '../utils/create-button';
import renderPage from '../utils/render-page';
import logo from '@/img/logo.png';
import {
  logoutUser,
  getAllUsers,
  getSocket,
  waitForSocketOpen,
  connectWebSocket,
} from '../sockets/websocket';
import type { UserStatus, ResponseMessage } from '../sockets/types';

export default async function renderChatPage(): Promise<void> {
  const userLogin = localStorage.getItem('login');
  const userPassword = localStorage.getItem('password');

  if (!userLogin || !userPassword) {
    window.location.hash = '#/';
    return;
  }

  connectWebSocket();
  await waitForSocketOpen();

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

  const chatButtonsContainer = createElement('div', {
    classNames: ['page__chat-buttons'],
  });

  const exitButton = createButton({
    text: 'Выход',
    classNames: ['page__btn-exit'],
    id: 'exit',
    onClick: async () => {
      await logoutUser(userLogin, userPassword);
      localStorage.removeItem('login');
      localStorage.removeItem('password');
      window.location.hash = '#/';
    },
  });

  const aboutButton = createAboutButton();

  chatButtonsContainer.append(aboutButton, exitButton);
  chatHeader.append(appName, chatUserName, chatButtonsContainer);

  const mainContent = createElement('div', {
    classNames: ['page__chat-content'],
  });

  const sidebar = createElement('div', {
    classNames: ['page__chat-sidebar'],
  });

  const usersList = createElement('ul', {
    classNames: ['page__chat-users'],
  });

  const searchInput = createElement('input', {
    classNames: ['page__chat-search-input'],
    attributes: {
      type: 'text',
      placeholder: 'Поиск пользователя...',
      name: 'search-user',
    },
  });

  const socket = getSocket();
  if (socket) {
    socket.addEventListener('message', (event: MessageEvent<string>) => {
      const data: ResponseMessage<unknown> = JSON.parse(event.data);
      if (isUserStatusUpdate(data)) {
        const updatedUser = data.payload.user;
        const existingUser = allUsers.find((user) => user.login === updatedUser.login);
        if (existingUser) {
          existingUser.isLogined = updatedUser.isLogined;
          allUsers.push(existingUser);
        } else {
          allUsers.push(updatedUser);
        }

        renderUsersList(usersList, allUsers, userLogin, currentSearch);
      }
    });
  }

  let currentSearch = '';

  let serverUsers: UserStatus[] = [];
  try {
    serverUsers = await getAllUsers();
  } catch (error) {
    console.error('Ошибка загрузки пользователей:', error);
    serverUsers = [];
  }
  const allUsers: UserStatus[] = serverUsers;

  renderUsersList(usersList, allUsers, userLogin, currentSearch);

  searchInput.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      currentSearch = target.value;
      renderUsersList(usersList, allUsers, userLogin, currentSearch);
    }
  });

  sidebar.append(searchInput, usersList);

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

function renderUsersList(
  usersList: HTMLUListElement,
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string
): void {
  while (usersList.firstChild) {
    usersList.removeChild(usersList.firstChild);
  }

  const filteredUsers = users
    .filter((user) => user.login !== currentUserLogin)
    .filter((user) => user.login.toLowerCase().includes(searchTerm.toLowerCase()));

  filteredUsers.forEach((user) => {
    const userItem = createElement('li', {
      classNames: ['page__chat-users-item'],
    });

    const statusDot = createElement('span', {
      classNames: [
        'page__chat-users-status',
        user.isLogined ? 'status--online' : 'status--offline',
      ],
    });

    const nameSpan = createElement('span', {
      textContent: user.login,
      classNames: ['page__chat-users-name'],
    });

    userItem.append(statusDot, nameSpan);

    if (user.unreadMessages && user.unreadMessages > 0) {
      const unreadBadge = createElement('span', {
        textContent: user.unreadMessages.toString(),
        classNames: ['page__chat-users-unread'],
      });
      userItem.appendChild(unreadBadge);
    }

    usersList.appendChild(userItem);
  });
}

function isUserStatusUpdate(
  message: ResponseMessage<unknown>
): message is ResponseMessage<{ user: UserStatus }> {
  return (
    (message.type === 'USER_LOGIN' ||
      message.type === 'USER_LOGOUT' ||
      message.type === 'USER_EXTERNAL_LOGIN' ||
      message.type === 'USER_EXTERNAL_LOGOUT') &&
    typeof message.payload === 'object' &&
    message.payload !== null &&
    'user' in message.payload
  );
}
