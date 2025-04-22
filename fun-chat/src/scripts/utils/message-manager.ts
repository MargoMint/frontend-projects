import createElement from './create-element';
import {
  updateUsersListElement,
  getChatAreaMain,
  getChatAreaSendMessageInput,
} from './render-chat-page';
import type { UserStatus, RequestMessageSend, ResponseMessageSend } from '../sockets/types';

export default function callUpdateUsersListElement(
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string | null
): void {
  updateUsersListElement(users, currentUserLogin, searchTerm);
}

export function handleMessageSendSuccess(response: RequestMessageSend): void {
  hideEmptyMessagePlaceholder();

  const chatMain = getChatAreaMain();
  const input = getChatAreaSendMessageInput();

  if (input) {
    input.value = '';
  }

  const messageElement = createElement('div', {
    textContent: response.payload.message.text,
    classNames: ['page__chat-message', 'message--sent'],
  });

  chatMain.appendChild(messageElement);

  chatMain.scrollTop = chatMain.scrollHeight;
}

export function handleIncomingMessage(response: ResponseMessageSend): void {
  hideEmptyMessagePlaceholder();

  const chatMain = getChatAreaMain();

  const messageElement = createElement('div', {
    textContent: response.payload.message.text,
    classNames: ['page__chat-message', 'message--received'],
  });

  chatMain.appendChild(messageElement);

  chatMain.scrollTop = chatMain.scrollHeight;
}

import { getChatAreaMainEmpty } from './render-chat-page';

function hideEmptyMessagePlaceholder(): void {
  const emptyPlaceholder = getChatAreaMainEmpty();
  if (emptyPlaceholder && emptyPlaceholder.parentElement) {
    emptyPlaceholder.parentElement.removeChild(emptyPlaceholder);
  }
}
