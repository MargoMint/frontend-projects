import type {
  UserStatus,
  RequestMessage,
  ResponseMessage,
  ResponseMessageSend,
  ResponseMessageEdit,
  MessageType,
  UserLogoutPayload,
  ResponseMessageDelete,
  ResponseMessageReaded,
  ServerErrorPesponse,
} from './types';
import {
  handleIncomingMessage,
  callUpdateUsersListElement,
  handleEditMessage,
  handleDeleteMessage,
  handleReadMessage,
} from '../utils/message-manager';
import { reconnectModal } from '../elements/modal';

const SERVER_URL = 'ws://localhost:4000';
let socket: WebSocket | null = null;

let reconnectInterval: NodeJS.Timeout | null = null;

const pendingRequests: Record<string, (response: ResponseMessage<unknown>) => void> = {};

export async function connectWebSocket(): Promise<void> {
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }

  socket = new WebSocket(SERVER_URL);

  socket.addEventListener('open', async () => {
    console.log('WebSocket connected');

    const overlay = document.querySelector('.page__reconnect-overlay');
    if (overlay) {
      overlay.remove();
    }

    if (reconnectInterval !== null) {
      clearInterval(reconnectInterval);
      reconnectInterval = null;

      const login = sessionStorage.getItem('login');
      const password = sessionStorage.getItem('password');
      if (login && password) {
        await sendMessage('USER_LOGIN', {
          user: { login, password },
        });
      }
    }
  });

  socket.addEventListener('message', async (event) => {
    const response: ResponseMessage<unknown> = JSON.parse(event.data);
    if (response.id && pendingRequests[response.id]) {
      pendingRequests[response.id](response);
      delete pendingRequests[response.id];
    }

    if (response.type === 'USER_EXTERNAL_LOGIN' || response.type === 'USER_EXTERNAL_LOGOUT') {
      const allUsers = await getAllUsers();
      const userLogin = sessionStorage.getItem('login');
      if (!userLogin) return;
      callUpdateUsersListElement(allUsers, userLogin, null);

      setUserStatus();
    }

    const parsedData: ResponseMessageSend = JSON.parse(event.data);
    if (parsedData.type === 'MSG_SEND') {
      handleIncomingMessage(parsedData.payload.message);
      return;
    }

    const parsedDataMessageEdit: ResponseMessageEdit = JSON.parse(event.data);
    if (parsedDataMessageEdit.type === 'MSG_EDIT') {
      handleEditMessage(parsedDataMessageEdit);
      return;
    }

    const parsedDataMessageReded: ResponseMessageReaded = JSON.parse(event.data);
    if (parsedDataMessageReded.type === 'MSG_READ') {
      handleReadMessage(parsedDataMessageReded);
      return;
    }

    const parsedDataMessageDelete: ResponseMessageDelete = JSON.parse(event.data);
    if (parsedDataMessageDelete.type === 'MSG_DELETE') {
      handleDeleteMessage(parsedDataMessageDelete);
      return;
    }

    const serverErrorPesponse: ServerErrorPesponse = JSON.parse(event.data);
    if (serverErrorPesponse.type === 'ERROR') {
      return;
    }
  });

  socket.addEventListener('close', () => {
    if (reconnectInterval === null) {
      reconnectInterval = setInterval(async () => {
        reconnectModal();
        try {
          await connectWebSocket();
          await waitForSocketOpen();
        } catch {}
      }, 2000);
    }
    console.log('WebSocket disconnected');
  });
}

export function getSocket(): WebSocket | null {
  return socket;
}

export async function waitForSocketOpen(): Promise<void> {
  const socket = getSocket();

  return new Promise((resolve, reject) => {
    if (!socket) return reject(new Error('WebSocket не поддерживается'));

    if (socket.readyState === WebSocket.OPEN) {
      resolve();
    } else {
      socket.addEventListener('open', () => resolve());
      socket.addEventListener('error', () => reject(new Error('Ошибка WebSocket')));
    }
  });
}

export function sendMessage<TPayload>(
  type: MessageType,
  payload: TPayload
): Promise<ResponseMessage<unknown>> {
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();

    const message: RequestMessage<TPayload> = {
      id,
      type,
      payload,
    };

    if (socket && socket.readyState === WebSocket.OPEN) {
      pendingRequests[id] = resolve;
      socket.send(JSON.stringify(message));
    } else {
      reject();
    }
  });
}

export async function logoutUser(login: string, password: string): Promise<void> {
  const payload: UserLogoutPayload = {
    user: {
      login,
      password,
    },
  };

  await sendMessage<UserLogoutPayload>('USER_LOGOUT', payload);
}

async function getAllUsersByType(type: string): Promise<UserStatus[]> {
  return new Promise((resolve) => {
    const requestId = crypto.randomUUID();
    const message = {
      id: requestId,
      type: type,
      payload: null,
    };

    const handleMessage = (event: MessageEvent): void => {
      const data: ResponseMessage<{ users: UserStatus[] }> = JSON.parse(event.data);

      if (data.id === requestId && data.type === type) {
        resolve(data.payload.users);
        if (socket) {
          socket.removeEventListener('message', handleMessage);
        }
      }
    };

    if (socket) {
      socket.addEventListener('message', handleMessage);
      socket.send(JSON.stringify(message));
    }
  });
}

export async function getAllUsers(): Promise<UserStatus[]> {
  let serverUsers: UserStatus[] = [];
  const activeUsers: UserStatus[] = await getAllUsersByType('USER_ACTIVE');
  const inactiveUsers: UserStatus[] = await getAllUsersByType('USER_INACTIVE');

  serverUsers.push(...activeUsers, ...inactiveUsers);

  return serverUsers;
}

export function setUserStatus(): void {
  const selectedName = document.querySelector('.page__chat-area-name');

  if (selectedName?.textContent) {
    const statusElementParent = document.querySelector(`.${selectedName.textContent}`);

    const userListStatusElement = statusElementParent?.firstElementChild;

    if (userListStatusElement && userListStatusElement instanceof HTMLElement) {
      const isOnline = userListStatusElement.classList.contains('status--online');

      const statusElement = document.querySelector('.page__chat-area-status');

      if (statusElement) statusElement.textContent = isOnline ? 'Онлайн' : 'Офлайн';
    }
  }
}
