import { logoutUser } from '../sockets/websocket';
import { getUserCredentials } from '../pages/chat-page';
import type { UserStatus } from '../sockets/types';
import callUpdateUsersListElement from '../utils/message-manager';
import {
  getChatAreaUserName,
  getChatAreaMainEmpty,
  getChatAreaUserStatus,
} from './render-chat-page';

export function addExitButtonEventListener(exitButton: HTMLButtonElement): void {
  if (exitButton) {
    exitButton.addEventListener('click', async () => {
      const credentials = getUserCredentials();
      if (credentials) {
        const { login, password } = credentials;
        localStorage.removeItem('login');
        localStorage.removeItem('password');
        await logoutUser(login, password);

        window.location.hash = '#/';
      }
    });
  }
}

export function addSendButtonEventListener(sendButton: HTMLButtonElement): void {
  if (sendButton) {
    sendButton.addEventListener('click', () => {
      console.log('1');
    });
  }
}

export function addUserListItemEventListener(userListItem: HTMLLIElement): void {
  if (userListItem) {
    userListItem.addEventListener('click', () => {
      const chatAreaUserName = getChatAreaUserName();
      const userNameElement = userListItem.querySelector('.page__chat-users-name');

      if (userNameElement && userNameElement instanceof HTMLElement) {
        chatAreaUserName.textContent = userNameElement.textContent;
      } else {
        return;
      }

      let chatAreaMainEmpty = getChatAreaMainEmpty();
      chatAreaMainEmpty.textContent = 'Начните общение с пользователем';

      const chatAreaUserStatus = getChatAreaUserStatus();

      const statusElement = userListItem.firstElementChild;

      if (statusElement && statusElement instanceof HTMLElement) {
        const isOnline = statusElement.classList.contains('status--online');
        chatAreaUserStatus.textContent = isOnline ? 'Онлайн' : 'Офлайн';
      }
    });
  }
}

export function addSearchButtonEventListener(
  searchButton: HTMLInputElement,
  users: UserStatus[],
  userLogin: string
): void {
  if (searchButton) {
    searchButton.addEventListener('input', (event) => {
      const target = event.target;
      if (target instanceof HTMLInputElement) {
        let currentSearch = target.value;
        callUpdateUsersListElement(users, userLogin, currentSearch);
      }
    });
  }
}
