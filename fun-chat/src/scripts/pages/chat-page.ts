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
  getChatAreaHeader,
  getChatAreaUserStatus,
  getChatAreaUserName,
  getChatAreaMain,
  getChatAreaMainEmpty,
  getChatAreaSendMessage,
  getChatAreaSendMessageForm,
  getChatAreaSendMessageInput,
  createChatContent,
  createChatFooter,
} from '../utils/render-chat-page';
import renderPage from '../utils/render-page';
import {
  addExitButtonEventListener,
  addSendButtonEventListener,
  addSearchButtonEventListener,
} from '../utils/chat-handlers';

export async function initializeChatPage(): Promise<void> {
  await connectWebSocket();
  await waitForSocketOpen();
  let serverUsers: UserStatus[] = [];

  const credentials = getUserCredentials();
  if (credentials) {
    const { login, password } = credentials;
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

    renderChatPage(login, serverUsers);
    updateUsersListElement(serverUsers, login, null);
  }
}

export default function renderChatPage(userLogin: string, users: UserStatus[]): void {
  const chatContainer = createChatContainer();

  const exitButton = createExitButton();
  const sendMessageButton = createSendMessageButton();

  const chatHeader = createChatHeader(userLogin, exitButton);

  const chatSidebar = createChatSidebar();

  addExitButtonEventListener(exitButton);
  addSendButtonEventListener(sendMessageButton);

  const chatSidebarInput = createChatSidebarInput();
  addSearchButtonEventListener(chatSidebarInput, users, userLogin);

  const userListElement = getUserListElement();

  const chatArea = createChatArea();

  chatSidebar.append(chatSidebarInput, userListElement);

  const mainContent = createChatContent();
  mainContent.append(chatSidebar, chatArea);

  const chatAreaHeader = getChatAreaHeader();
  const chatAreaUserStatus = getChatAreaUserStatus();
  const chatAreaUserName = getChatAreaUserName();
  chatAreaHeader.append(chatAreaUserName, chatAreaUserStatus);

  const chatAreaMain = getChatAreaMain();
  const chatAreaMainEmpty = getChatAreaMainEmpty();
  chatAreaMain.append(chatAreaMainEmpty);

  const chatAreaSendMessage = getChatAreaSendMessage();
  const chatAreaSendMessageForm = getChatAreaSendMessageForm();
  const chatAreaSendMessageInput = getChatAreaSendMessageInput();
  chatAreaSendMessageForm.append(chatAreaSendMessageInput, sendMessageButton);
  chatAreaSendMessage.appendChild(chatAreaSendMessageForm);

  chatArea.append(chatAreaHeader, chatAreaMain, chatAreaSendMessage);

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
