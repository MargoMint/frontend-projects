import { logoutUser, sendMessage } from '../sockets/websocket';
import { getUserCredentials } from '../pages/chat-page';
import type {
  UserStatus,
  RequestMessagePayload,
  ResponseMessageSend,
  RequestMessageEditPayload,
  RequestMessageDeletePayload,
  RequestMessageFromUserPayload,
  ResponseMessageFromUser,
  message,
} from '../sockets/types';
import {
  callUpdateUsersListElement,
  handleIncomingMessage,
  handleFromMeMessage,
} from '../utils/message-manager';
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
  getContextMenu,
  getOptionContextMenu,
  getDeleteOption,
  getEditInput,
  getChatAreaMain,
  getAbortController,
  ClearReferences,
  createUserName,
} from './render-chat-page';

let savedEditTextContent: string = '';

export function addExitButtonEventListener(exitButton: HTMLButtonElement): void {
  if (exitButton) {
    exitButton.addEventListener('click', async () => {
      const credentials = getUserCredentials();
      if (credentials) {
        const { login, password } = credentials;
        sessionStorage.removeItem('login');
        sessionStorage.removeItem('password');
        await logoutUser(login, password);

        const abortController = getAbortController();
        ClearReferences();
        abortController.abort();

        window.location.hash = '#/';
      }
    });
  }
}

export function addSendButtonEventListener(sendButton: HTMLButtonElement): void {
  if (sendButton) {
    const abortController = getAbortController();

    sendButton.addEventListener(
      'click',
      async () => {
        await sendMessageHelper();
      },
      {
        signal: abortController.signal,
      }
    );
  }
}

export function addInputEventListenerByEnter(input: HTMLInputElement): void {
  if (input) {
    const abortController = getAbortController();

    input.addEventListener(
      'keydown',
      async (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          await sendMessageHelper();
        }
      },
      {
        signal: abortController.signal,
      }
    );
  }
}

export function addUserListItemEventListener(userListItem: HTMLLIElement): void {
  if (userListItem) {
    const abortController = getAbortController();

    userListItem.addEventListener(
      'click',
      async () => {
        const chatAreaUserName = getChatAreaUserName();
        const userNameElement = userListItem.querySelector('.page__chat-users-name');

        if (userNameElement && userNameElement instanceof HTMLElement) {
          chatAreaUserName.textContent = userNameElement.textContent;
        } else {
          return;
        }

        const body: RequestMessageFromUserPayload = {
          user: {
            login: chatAreaUserName.textContent ?? '',
          },
        };

        const chatAreaMain = getChatAreaMain();

        while (chatAreaMain.firstChild) {
          chatAreaMain.removeChild(chatAreaMain.firstChild);
        }

        let resp = await sendMessage<RequestMessageFromUserPayload>('MSG_FROM_USER', body);
        const response: ResponseMessageFromUser = JSON.parse(JSON.stringify(resp, null, 2));
        const messages = response.payload.messages;

        if (messages.length === 0) {
          const chatAreaMainEmpty = getChatAreaMainEmpty();
          chatAreaMain.appendChild(chatAreaMainEmpty);
        } else {
          const userName = createUserName(null).textContent;

          messages.forEach(async (message) => {
            if (userName === message.to) {
              handleIncomingMessage(message);
            } else if (userName === message.from) {
              handleFromMeMessage(message);
            }
          });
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

        setupSendButtonAvailability();
      },
      {
        signal: abortController.signal,
      }
    );
  }
}

export function addSearchButtonEventListener(
  searchButton: HTMLInputElement,
  users: UserStatus[],
  userLogin: string
): void {
  if (searchButton) {
    const abortController = getAbortController();

    searchButton.addEventListener(
      'input',
      (event) => {
        const target = event.target;
        if (target instanceof HTMLInputElement) {
          let currentSearch = target.value;
          callUpdateUsersListElement(users, userLogin, currentSearch);
        }
      },
      {
        signal: abortController.signal,
      }
    );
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
  if (!inputElement || inputElement.value === '') return;

  const messageText = inputElement.value.trim();
  const userCredentials = getUserCredentials();
  if (!userCredentials) return;

  const { login } = userCredentials;

  const chatAreaUserName = getChatAreaUserName();

  const body: RequestMessagePayload = {
    message: {
      to: chatAreaUserName.textContent ?? '',
      text: messageText,
    },
  };

  let resp = await sendMessage<RequestMessagePayload>('MSG_SEND', body);
  const parsedData: ResponseMessageSend = JSON.parse(JSON.stringify(resp, null, 2));
  const messageContainer = getMessageContainer(parsedData.payload.message.id);
  messageContainer.classList.add('page__message-container--from-me');

  const messageHeader = getMessageHeader();
  const messageSendler = getMessageSendler();
  const messageTime = getMessageTime();
  const messageContent = getMessageContent();
  const messageFooter = getMessageFooter();
  const statusOfSendingMessage = getStatusOfSendingMessage();
  const messageChanges = getMessageChanges();

  const deliveredTime = new Date(parsedData.payload.message.datetime);
  const hours = deliveredTime.getHours().toString().padStart(2, '0');
  const minutes = deliveredTime.getMinutes().toString().padStart(2, '0');

  messageSendler.textContent = login;
  messageTime.textContent = `${hours}:${minutes}`;
  messageContent.textContent = messageText;

  const status = parsedData.payload.message.status;

  let textContent = status.isReaded
    ? 'Прочитанно'
    : status.isDelivered
      ? 'Доставлено'
      : 'Отправлено';

  statusOfSendingMessage.textContent = textContent;

  messageChanges.textContent =
    parsedData.payload.message.status.isEdited === true ? 'Изменено' : '';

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

  const abortController = getAbortController();

  messageContainer.addEventListener(
    'contextmenu',
    (event: MouseEvent) => {
      const parsedData: ResponseMessageSend = JSON.parse(JSON.stringify(resp, null, 2));

      contextMenuHandler(
        event,
        parsedData.payload.message,
        messageContainer,
        messageContent,
        messageChanges
      );
    },
    {
      signal: abortController.signal,
    }
  );

  chatAreaMain.append(messageContainer);

  inputElement.value = '';

  chatAreaMain.scrollTo({ top: chatAreaMain.scrollHeight, behavior: 'smooth' });

  setupSendButtonAvailability();
}

export function contextMenuHandler(
  event: MouseEvent,
  message: message,
  messageContainer: HTMLDivElement,
  messageContent: HTMLDivElement,
  messageChanges: HTMLParagraphElement
): void {
  event.preventDefault();

  const existingMenu = document.querySelector('.page__context-menu');
  if (existingMenu) {
    existingMenu.remove();
  }

  const contextMenu = getContextMenu();
  contextMenu.style.top = `${event.clientY}px`;
  contextMenu.style.left = `${event.clientX}px`;

  const optionContextMenu = getOptionContextMenu();
  const deleteOption = getDeleteOption();

  contextMenu.append(optionContextMenu, deleteOption);
  document.body.appendChild(contextMenu);

  handleOptionClick(optionContextMenu, messageContent, messageChanges, message, contextMenu);
  handleDeleteOptionClick(deleteOption, messageContainer, message.id);
}

function handleDeleteOptionClick(
  deleteOption: HTMLDivElement,
  messageContainer: HTMLDivElement,
  id: string
): void {
  if (deleteOption) {
    const abortController = getAbortController();

    deleteOption.addEventListener(
      'click',
      async () => {
        messageContainer.remove();

        const editBody = {
          message: {
            id: id,
          },
        };
        await sendMessage<RequestMessageDeletePayload>('MSG_DELETE', editBody);
      },
      {
        signal: abortController.signal,
      }
    );
  }
}

function handleOptionClick(
  optionContextMenu: HTMLDivElement,
  messageContent: HTMLDivElement,
  messageChanges: HTMLParagraphElement,
  message: message,
  contextMenu: HTMLDivElement
): void {
  if (optionContextMenu) {
    optionContextMenu.addEventListener('click', async () => {
      contextMenu.remove();

      savedEditTextContent = messageContent.textContent ?? '';
      messageContent.textContent = '';
      let editInput = getEditInput();
      editInput.value = savedEditTextContent ?? '';
      messageContent.append(editInput);
      editInput.focus();

      setTimeout(() => {
        messageContent.classList.add('edit-in-progress');
      }, 100);

      const abortController = getAbortController();

      editInput.addEventListener(
        'keydown',
        async (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            const newTextContent = editInput.value;

            if (
              savedEditTextContent !== null &&
              savedEditTextContent !== '' &&
              savedEditTextContent !== newTextContent
            ) {
              const editBody = {
                message: {
                  id: message.id,
                  text: newTextContent,
                },
              };
              await sendMessage<RequestMessageEditPayload>('MSG_EDIT', editBody);

              messageChanges.textContent = 'Изменено';
              messageContent.classList.remove('edit-in-progress');
            }

            messageContent.removeChild(editInput);
            messageContent.textContent = newTextContent;
          }
        },
        {
          signal: abortController.signal,
        }
      );
    });
  }
}

document.addEventListener('click', () => {
  const contextMenu = document.querySelector('.page__context-menu');
  if (contextMenu) {
    contextMenu.remove();
  }
  closeContextHandler();
});

document.addEventListener('contextmenu', () => {
  if (savedEditTextContent.length === 0) {
    return;
  }
  closeContextHandler();
});

function closeContextHandler(): void {
  const messageContentEdited = document.querySelector('.edit-in-progress');

  if (messageContentEdited) {
    const editInput = messageContentEdited.querySelector('.page__edit-input');
    if (editInput) {
      messageContentEdited.removeChild(editInput);
      messageContentEdited.classList.remove('edit-in-progress');
      messageContentEdited.textContent = savedEditTextContent;
    }
  }
}

function setupSendButtonAvailability(): void {
  const input = document.querySelector<HTMLInputElement>('.page__chat-area-input');
  const sendButton = document.querySelector<HTMLButtonElement>('.page__chat-area-button');
  if (!input || !sendButton) return;

  sendButton.setAttribute('disabled', 'true');
  sendButton.classList.add('disabled');

  input.addEventListener('input', () => {
    if (input.value.length > 0) {
      sendButton.removeAttribute('disabled');
      sendButton.classList.remove('disabled');
    } else {
      sendButton.setAttribute('disabled', 'true');
      sendButton.classList.add('disabled');
    }
  });
}
