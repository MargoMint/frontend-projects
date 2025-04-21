import { getUserListElement, updateUsersListElement } from '../utils/render-chat-page';
import {
  getAllUsers,
  waitForSocketOpen,
  connectWebSocket,
  sendMessage,
} from '../sockets/websocket';
import type { UserStatus, UserLoginPayload, UserCredentials } from '../sockets/types';
import {
  createChatContainer,
  createChatHeader,
  createChatSidebar,
  createChatSidebarInput,
  createExitButton,
  createSendMessageButton,
  createChatArea,
  createChatContent,
  createChatFooter,
} from '../utils/render-chat-page';
import renderPage from '../utils/render-page';
import { setupExitButtonEventListener, setupSendButtonEventListener } from '../utils/chat-handlers';

export async function initializeChatPage(): Promise<void> {
  await connectWebSocket();
  await waitForSocketOpen();

  const credentials = getUserCredentials();
  if (credentials) {
    const { login, password } = credentials;
    let currentSearch = '';
    let serverUsers: UserStatus[] = [];
    try {
      serverUsers = await getAllUsers();

      let filteredUsers = serverUsers.filter(
        (user) => user.login === login && user.isLogined === true
      ).length;

      if (filteredUsers === 0) {
        const user: UserCredentials = {
          login: login,
          password: password,
        };

        await sendMessage<UserLoginPayload>('USER_LOGIN', {
          user,
        });
      }
    } catch (error) {
      console.error('Ошибка загрузки пользователей:', error);
      serverUsers = [];
    }

    renderChatPage(login);
    updateUsersListElement(serverUsers, login, currentSearch);
  }
}

export default function renderChatPage(userLogin: string): void {
  const chatContainer = createChatContainer();

  const exitButton = createExitButton();
  const sendMessageButton = createSendMessageButton();

  const chatHeader = createChatHeader(userLogin, exitButton);

  const chatSidebar = createChatSidebar();

  setupExitButtonEventListener(exitButton);
  setupSendButtonEventListener(sendMessageButton);

  const chatSidebarInput = createChatSidebarInput();
  const userListElement = getUserListElement();
  const chatArea = createChatArea(sendMessageButton);

  chatSidebar.append(chatSidebarInput, userListElement);

  const mainContent = createChatContent();
  mainContent.append(chatSidebar, chatArea);

  const chatFooter = createChatFooter();

  chatContainer.append(chatHeader, mainContent, chatFooter);
  renderPage([chatContainer]);
}

export function getUserCredentials(): { login: string; password: string } | undefined {
  const userLogin = localStorage.getItem('login');
  const userPassword = localStorage.getItem('password');

  if (!userLogin || !userPassword) {
    window.location.hash = '#/';
    return;
  }

  return { login: userLogin, password: userPassword };
}
