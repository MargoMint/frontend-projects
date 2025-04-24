import {
  updateUsersListElement,
  getChatAreaMain,
  createUserName,
  getMessageContainer,
  getMessageHeader,
  getMessageSendler,
  getMessageTime,
  getMessageContent,
  getMessageFooter,
  getMessageChanges,
  getChatAreaMainEmpty,
  getStatusOfSendingMessage,
  getAbortController,
  getChatAreaUserName,
} from './render-chat-page';
import type {
  UserStatus,
  ResponseMessageEdit,
  message,
  ResponseMessageDelete,
  ResponseMessageReaded,
  RequestMessageReadPayload,
} from '../sockets/types';
import { contextMenuHandler } from './chat-handlers';
import { sendMessage } from '../sockets/websocket';

export function callUpdateUsersListElement(
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string | null
): void {
  updateUsersListElement(users, currentUserLogin, searchTerm);
}

export async function handleIncomingMessage(message: message): Promise<void> {
  const userName = getChatAreaUserName().textContent;

  if (userName === message.from) {
    hideEmptyMessagePlaceholder();
    const chatAreaMain = getChatAreaMain();

    const messageContainer = getMessageContainer(message.id);
    messageContainer.classList.add('page__message-container--from-other');

    if (!message.status.isReaded) {
      await sendMessage<RequestMessageReadPayload>('MSG_READ', {
        message: {
          id: message.id,
        },
      });
    }

    handleMessageHelper(message, messageContainer, chatAreaMain, false);
  }
}

export function handleFromMeMessage(message: message): void {
  const userName = createUserName(null).textContent;

  if (userName === message.from) {
    hideEmptyMessagePlaceholder();
    const chatAreaMain = getChatAreaMain();

    const messageContainer = getMessageContainer(message.id);
    messageContainer.classList.add('page__message-container--from-me');

    handleMessageHelper(message, messageContainer, chatAreaMain, true);
  }
}

export function handleEditMessage(response: ResponseMessageEdit): void {
  const message = response.payload.message;
  if (!message.status.isEdited) {
    return;
  }

  const responseMessageId = message.id;

  const messageElement = document.getElementById(responseMessageId);

  const footerChandes = messageElement?.querySelector('.page__message-chandes');
  if (footerChandes) {
    footerChandes.textContent = 'Изменено';
  }

  const messageContent = messageElement?.querySelector('.page__message-content');
  if (messageContent) {
    messageContent.textContent = message.text;
  }
}

export function handleReadMessage(response: ResponseMessageReaded): void {
  const message = response.payload.message;
  if (!message.status.isReaded) {
    return;
  }

  const responseMessageId = message.id;
  const messageElement = document.getElementById(responseMessageId);
  const footerStatus = messageElement?.querySelector('.page__message-status');

  if (footerStatus) {
    footerStatus.textContent = 'Прочитанно';
  }
}

export function handleDeleteMessage(response: ResponseMessageDelete): void {
  const message = response.payload.message;
  if (!message.status.isDeleted) {
    return;
  }

  const responseMessageId = message.id;

  const messageElement = document.getElementById(responseMessageId);

  if (messageElement) {
    messageElement.remove();
  }
}

function hideEmptyMessagePlaceholder(): void {
  const emptyPlaceholder = getChatAreaMainEmpty();
  if (emptyPlaceholder && emptyPlaceholder.parentElement) {
    emptyPlaceholder.parentElement.removeChild(emptyPlaceholder);
  }
}

function handleMessageHelper(
  message: message,
  messageContainer: HTMLDivElement,
  chatAreaMain: HTMLDivElement,
  ifForMe: boolean
): void {
  const deliveredTime = new Date(message.datetime);
  const hours = deliveredTime.getHours().toString().padStart(2, '0');
  const minutes = deliveredTime.getMinutes().toString().padStart(2, '0');

  const messageHeader = getMessageHeader();
  const messageSendler = getMessageSendler();
  const messageTime = getMessageTime();
  const messageContent = getMessageContent();
  const messageFooter = getMessageFooter();
  const messageChanges = getMessageChanges();
  const statusOfSendingMessage = getStatusOfSendingMessage();

  messageSendler.textContent = message.from;
  messageTime.textContent = `${hours}:${minutes}`;
  messageContent.textContent = message.text;
  messageChanges.textContent = message.status.isEdited === true ? 'Изменено' : '';

  if (ifForMe) {
    const abortController = getAbortController();

    const status = message.status;

    let textContent = status.isReaded
      ? 'Прочитанно'
      : status.isDelivered
        ? 'Доставлено'
        : 'Отправлено';

    statusOfSendingMessage.textContent = textContent;

    messageContainer.addEventListener(
      'contextmenu',
      (event: MouseEvent) => {
        contextMenuHandler(event, message, messageContainer, messageContent, messageChanges);
      },
      {
        signal: abortController.signal,
      }
    );
  }

  while (messageContainer.firstChild) {
    messageContainer.removeChild(messageContainer.firstChild);
  }
  while (messageHeader.firstChild) {
    messageHeader.removeChild(messageHeader.firstChild);
  }
  while (messageFooter.firstChild) {
    messageFooter.removeChild(messageFooter.firstChild);
  }

  messageHeader.append(messageSendler, messageTime);
  messageFooter.append(messageChanges, statusOfSendingMessage);
  messageContainer.append(messageHeader, messageContent, messageFooter);

  chatAreaMain.appendChild(messageContainer);

  chatAreaMain.scrollTo({ top: chatAreaMain.scrollHeight, behavior: 'smooth' });
}
