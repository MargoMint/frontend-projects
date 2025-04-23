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
} from './render-chat-page';
import type {
  UserStatus,
  ResponseMessageSend,
  ResponseMessageEdit,
} from '../sockets/types';

export function callUpdateUsersListElement(
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string | null
): void {
  updateUsersListElement(users, currentUserLogin, searchTerm);
}

export function handleIncomingMessage(response: ResponseMessageSend): void {
  const userName = createUserName(null).textContent;
  const responseMessage = response.payload.message;

  if (userName === responseMessage.to) {
    hideEmptyMessagePlaceholder();
    const chatAreaMain = getChatAreaMain();

    const messageContainer = getMessageContainer('');
    messageContainer.classList.add('page__message-container--from-other', 'message--received');

    const deliveredTime = new Date(responseMessage.datetime);
    const hours = deliveredTime.getHours().toString().padStart(2, '0');
    const minutes = deliveredTime.getMinutes().toString().padStart(2, '0');

    const messageHeader = getMessageHeader();
    const messageSendler = getMessageSendler();
    const messageTime = getMessageTime();
    const messageContent = getMessageContent();
    const messageFooter = getMessageFooter();
    const messageChanges = getMessageChanges();

    messageSendler.textContent = response.payload.message.from;
    messageTime.textContent = `${hours}:${minutes}`;
    messageContent.textContent = responseMessage.text;
    messageChanges.textContent = responseMessage.status.isEdited === true ? 'Изменено' : '';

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
    messageFooter.append(messageChanges);
    messageContainer.append(messageHeader, messageContent, messageFooter);

    chatAreaMain.appendChild(messageContainer);

    chatAreaMain.scrollTo({ top: chatAreaMain.scrollHeight, behavior: 'smooth' });
  }
}

export function handleEditMessage(response: ResponseMessageEdit): void {
  const responseMessageId = response.payload.message.id;
  getMessageContainer(responseMessageId);
}

function hideEmptyMessagePlaceholder(): void {
  const emptyPlaceholder = getChatAreaMainEmpty();
  if (emptyPlaceholder && emptyPlaceholder.parentElement) {
    emptyPlaceholder.parentElement.removeChild(emptyPlaceholder);
  }
}
