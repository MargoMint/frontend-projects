import createUserList from '../elements/create-user-list';
import createElement from './create-element';
import createAboutButton from '../elements/about-button';
import type { UserStatus } from '../sockets/types';
import logo from '@/img/logo.png';
import { addUserListItemEventListener } from './chat-handlers';

let chatContainer: HTMLDivElement;
let usersList: HTMLUListElement;
let chatHeader: HTMLDivElement;
let sidebar: HTMLDivElement;
let searchInput: HTMLInputElement | undefined;
let chatArea: HTMLDivElement | undefined;
let chatUserName: HTMLDivElement;
let mainContent: HTMLDivElement | undefined;
let chatFooter: HTMLDivElement;

let chatAreaHeader: HTMLDivElement | undefined;
let chatAreaUserStatus: HTMLParagraphElement | undefined;
let chatAreaUserName: HTMLParagraphElement | undefined;

let chatAreaMain: HTMLDivElement | undefined;
let chatAreaMainEmpty: HTMLParagraphElement | undefined;
let chatAreaSendMessageForm: HTMLFormElement | undefined;
let chatAreaSendMessageInput: HTMLInputElement | undefined;

let chatAreaSendMessage: HTMLDivElement | undefined;
let sendMessageButton: HTMLButtonElement | undefined;

let messageContainer: HTMLDivElement;
let messageHeader: HTMLDivElement;
let messageSendler: HTMLParagraphElement;
let messageTime: HTMLDivElement;
let messageContent: HTMLDivElement;
let messageFooter: HTMLDivElement;
let statusOfSendingMessage: HTMLParagraphElement;
let messageChanges: HTMLParagraphElement;

let contextMenu: HTMLDivElement;
let optionContextMenu: HTMLDivElement;
let deleteOption: HTMLDivElement;

let editInput: HTMLInputElement;

let abortController: AbortController;

export function updateUsersListElement(
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string | null
): void {
  while (usersList.firstChild) {
    usersList.removeChild(usersList.firstChild);
  }

  let filteredUsers = users.filter((user) => user.login !== currentUserLogin);

  if (searchTerm !== null) {
    filteredUsers = filteredUsers.filter((user) =>
      user.login.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  filteredUsers.forEach((user) => {
    const userItem = createAsideUserListItem(user);
    usersList.appendChild(userItem);
    addUserListItemEventListener(userItem);
  });
}

export function createAsideUserListItem(user: UserStatus): HTMLLIElement {
  const userItem = createElement('li', {
    classNames: ['page__chat-users-item', user.login],
  });

  const statusDot = createElement('span', {
    classNames: ['page__chat-users-status', user.isLogined ? 'status--online' : 'status--offline'],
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

  return userItem;
}

export function createChatContainer(): HTMLDivElement {
  if (chatContainer !== undefined) return chatContainer;

  chatContainer = createElement('div', {
    classNames: ['page__chat'],
  });

  return chatContainer;
}

export function createChatHeader(userLogin: string, exitButton: HTMLButtonElement): HTMLDivElement {
  if (chatHeader !== undefined) {
    createUserName(userLogin);
    return chatHeader;
  }

  chatHeader = createElement('div', {
    classNames: ['page__chat-header'],
  });

  const appName = createElement('h1', {
    textContent: 'Fun Chat',
    classNames: ['page__chat-title'],
  });

  let chatUserName = createUserName(userLogin);

  const chatButtonsContainer = createElement('div', {
    classNames: ['page__chat-buttons'],
  });

  const aboutButton = createAboutButton();
  chatButtonsContainer.append(aboutButton, exitButton);
  chatHeader.append(appName, chatUserName, chatButtonsContainer);
  return chatHeader;
}

export function createUserName(userLogin: string | null): HTMLDivElement {
  if (chatUserName !== undefined && userLogin) {
    chatUserName.textContent = userLogin;
    return chatUserName;
  }

  if (userLogin) {
    chatUserName = createElement('h2', {
      textContent: userLogin,
      classNames: ['page__chat-user-name'],
    });
  }

  return chatUserName;
}

export function createExitButton(): HTMLButtonElement {
  return createElement('button', {
    textContent: 'Выход',
    classNames: ['page__btn', 'page__btn-exit'],
    attributes: {
      type: 'button',
      id: 'exit',
    },
  });
}

export function createChatSidebar(): HTMLDivElement {
  if (sidebar !== undefined) return sidebar;

  sidebar = createElement('div', {
    classNames: ['page__chat-sidebar'],
  });
  return sidebar;
}

export function createChatSidebarInput(): HTMLInputElement {
  if (searchInput !== undefined) return searchInput;

  searchInput = createElement('input', {
    classNames: ['page__chat-search-input'],
    attributes: {
      type: 'text',
      placeholder: 'Поиск пользователя...',
      name: 'search-user',
    },
  });
  return searchInput;
}

export function getUserListElement(): HTMLUListElement {
  if (usersList === undefined) usersList = createUserList();
  return usersList;
}

export function createChatArea(): HTMLDivElement {
  if (chatArea !== undefined) return chatArea;

  chatArea = createElement('div', {
    classNames: ['page__chat-area'],
  });

  return chatArea;
}

export function getChatAreaHeader(): HTMLDivElement {
  if (chatAreaHeader !== undefined) return chatAreaHeader;

  chatAreaHeader = createElement('div', {
    classNames: ['page__chat-area-header'],
  });

  return chatAreaHeader;
}

export function getChatAreaUserStatus(): HTMLParagraphElement {
  if (chatAreaUserStatus !== undefined) return chatAreaUserStatus;

  chatAreaUserStatus = createElement('p', {
    textContent: '',
    classNames: ['page__chat-area-status'],
  });

  return chatAreaUserStatus;
}

export function getChatAreaUserName(): HTMLParagraphElement {
  if (chatAreaUserName !== undefined) return chatAreaUserName;

  chatAreaUserName = createElement('p', {
    textContent: '',
    classNames: ['page__chat-area-name'],
  });

  return chatAreaUserName;
}

export function getChatAreaMain(): HTMLDivElement {
  if (chatAreaMain !== undefined) return chatAreaMain;

  chatAreaMain = createElement('div', {
    classNames: ['page__chat-area-main'],
  });

  return chatAreaMain;
}

export function getChatAreaMainEmpty(): HTMLParagraphElement {
  if (chatAreaMainEmpty !== undefined) return chatAreaMainEmpty;

  chatAreaMainEmpty = createElement('p', {
    textContent: 'Выберите пользователя для отправки сообщения',
    classNames: ['page__chat-area-main_empty'],
  });

  return chatAreaMainEmpty;
}

export function getChatAreaSendMessage(): HTMLDivElement {
  if (chatAreaSendMessage !== undefined) return chatAreaSendMessage;

  chatAreaSendMessage = createElement('div', {
    classNames: ['page__chat-area-send'],
  });

  return chatAreaSendMessage;
}

export function getChatAreaSendMessageForm(): HTMLFormElement {
  if (chatAreaSendMessageForm !== undefined) return chatAreaSendMessageForm;

  chatAreaSendMessageForm = createElement('form', {
    classNames: ['page__chat-area-form'],
  });

  return chatAreaSendMessageForm;
}

export function getChatAreaSendMessageInput(): HTMLInputElement {
  if (chatAreaSendMessageInput !== undefined) return chatAreaSendMessageInput;

  chatAreaSendMessageInput = createElement('input', {
    classNames: ['page__chat-area-input'],
    attributes: {
      type: 'text',
      placeholder: 'Введите сообщение...',
      name: 'send-message',
    },
  });

  chatAreaSendMessageInput.setAttribute('disabled', 'true');
  return chatAreaSendMessageInput;
}

export function createSendMessageButton(): HTMLButtonElement {
  if (sendMessageButton !== undefined) return sendMessageButton;

  sendMessageButton = createElement('button', {
    textContent: 'Отправить',
    classNames: ['page__btn', 'page__chat-area-button'],
    attributes: {
      type: 'button',
      id: 'send-message',
    },
  });
  sendMessageButton.setAttribute('disabled', 'true');
  sendMessageButton.classList.add('disabled');
  return sendMessageButton;
}

export function createChatContent(): HTMLDivElement {
  if (mainContent !== undefined) return mainContent;

  mainContent = createElement('div', {
    classNames: ['page__chat-content'],
  });

  return mainContent;
}

export function createChatFooter(): HTMLDivElement {
  if (chatFooter !== undefined) return chatFooter;

  chatFooter = createElement('div', {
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
  return chatFooter;
}

export function getMessageContainer(messageId: string): HTMLDivElement {
  messageContainer = createElement('div', {
    classNames: ['page__message-container'],
    attributes: {
      id: messageId,
    },
  });

  return messageContainer;
}

export function getMessageHeader(): HTMLDivElement {
  messageHeader = createElement('div', {
    classNames: ['page__message-header'],
  });

  return messageHeader;
}

export function getMessageSendler(): HTMLParagraphElement {
  messageSendler = createElement('p', {
    classNames: ['page__message-sendler'],
  });

  return messageSendler;
}

export function getMessageTime(): HTMLDivElement {
  messageTime = createElement('div', {
    classNames: ['page__message-time'],
  });

  return messageTime;
}

export function getMessageContent(): HTMLDivElement {
  messageContent = createElement('div', {
    classNames: ['page__message-content'],
  });

  return messageContent;
}

export function getMessageFooter(): HTMLDivElement {
  messageFooter = createElement('div', {
    classNames: ['page__message-footer'],
  });

  return messageFooter;
}

export function getStatusOfSendingMessage(): HTMLParagraphElement {
  statusOfSendingMessage = createElement('p', {
    classNames: ['page__message-status'],
  });

  return statusOfSendingMessage;
}

export function getMessageChanges(): HTMLParagraphElement {
  messageChanges = createElement('p', {
    classNames: ['page__message-chandes'],
  });

  return messageChanges;
}

export function getContextMenu(): HTMLDivElement {
  contextMenu = createElement('div', {
    classNames: ['page__context-menu'],
  });

  return contextMenu;
}

export function getOptionContextMenu(): HTMLDivElement {
  optionContextMenu = createElement('div', {
    textContent: 'Изменить',
    classNames: ['page__context-option'],
  });

  return optionContextMenu;
}

export function getDeleteOption(): HTMLDivElement {
  deleteOption = createElement('div', {
    textContent: 'Удалить',
    classNames: ['page__context-delete'],
  });

  return deleteOption;
}

export function getEditInput(): HTMLInputElement {
  editInput = createElement('input', {
    classNames: ['page__edit-input'],
  });

  return editInput;
}

export function getAbortController(): AbortController {
  if (abortController !== undefined && !abortController.signal.aborted) return abortController;

  abortController = new AbortController();

  return abortController;
}

export function ClearReferences(): void {
  chatAreaHeader = undefined;
  chatAreaUserStatus = undefined;
  chatAreaUserName = undefined;

  chatAreaMain = undefined;
  chatArea = undefined;
  chatAreaSendMessageInput = undefined;
  chatAreaSendMessageForm = undefined;
  chatAreaSendMessage = undefined;
  mainContent = undefined;
  chatAreaMainEmpty = undefined;
  sendMessageButton = undefined;
}
