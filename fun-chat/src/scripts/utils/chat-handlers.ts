import { logoutUser, sendMessage } from '../sockets/websocket';
import { getUserCredentials } from '../pages/chat-page';
import type { UserStatus, RequestMessageSend } from '../sockets/types';
import callUpdateUsersListElement from '../utils/message-manager';
import {
  getChatAreaUserName,
  getChatAreaMainEmpty,
  getChatAreaUserStatus,
  getMessageContainer,
  getMessageHeader,
  getMessageSendler,
  getMessageTime,
  getMessageContent,
  getMessageFooter,
  getStatusOfSendingMessage,
  getMessageChanges,
  getChatAreaSendMessageInput,
  createSendMessageButton,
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
    sendButton.addEventListener('click', async () => {
      await sendMessageHelper();
    });
  }
}

export function addInputEventListenerByEnter(input: HTMLInputElement): void {
  if (input) {
    input.addEventListener('keydown', async (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        await sendMessageHelper();
      }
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

      const input = getChatAreaSendMessageInput();
      input.removeAttribute('disabled');

      const sendMessageButton = createSendMessageButton();
      sendMessageButton.removeAttribute('disabled');
      sendMessageButton.classList.remove('disabled');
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

async function sendMessageHelper(): Promise<void> {
  const chatAreaMain = document.querySelector('.page__chat-area-main');
  if (!chatAreaMain) return;

  const chatAreaMainEmpty = getChatAreaMainEmpty();
  if (chatAreaMainEmpty && chatAreaMainEmpty.parentElement) {
    chatAreaMainEmpty.parentElement.removeChild(chatAreaMainEmpty);
  }

  const inputElement: HTMLInputElement | null = document.querySelector('.page__chat-area-input');
  if (!inputElement || inputElement.value.trim() === '') return;

  const messageText = inputElement.value.trim();
  const userCredentials = getUserCredentials();
  if (!userCredentials) return;

  const { login } = userCredentials;
  const currentTime = new Date();
  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const messageContainer = getMessageContainer();
  const messageHeader = getMessageHeader();
  const messageSendler = getMessageSendler();
  const messageTime = getMessageTime();
  const messageContent = getMessageContent();
  const messageFooter = getMessageFooter();
  const statusOfSendingMessage = getStatusOfSendingMessage();
  const messageChanges = getMessageChanges();
  const chatAreaUserName = getChatAreaUserName();

  messageSendler.textContent = login;
  messageTime.textContent = formattedTime;
  messageContent.textContent = messageText;
  statusOfSendingMessage.textContent = 'Отправлено';
  messageChanges.textContent = '';

  messageContainer.classList.add('page__message-container--from-me');
  messageContainer.innerHTML = '';
  messageHeader.innerHTML = '';
  messageFooter.innerHTML = '';

  messageHeader.append(messageSendler, messageTime);
  messageFooter.append(messageChanges, statusOfSendingMessage);
  messageContainer.append(messageHeader, messageContent, messageFooter);

  chatAreaMain.append(messageContainer);

  const body: RequestMessageSend = {
    id: '',
    type: 'MSG_SEND',
    payload: {
      message: {
        text: messageText,
        to: chatAreaUserName.textContent ?? '',
      },
    },
  };

  await sendMessage<RequestMessageSend>('MSG_SEND', body);
  inputElement.value = '';
}
