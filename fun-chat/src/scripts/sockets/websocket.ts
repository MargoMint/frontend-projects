import type {
  UserStatus,
  RequestMessage,
  ResponseMessage,
  MessageType,
  UserLogoutPayload,
} from './types';

const SERVER_URL = 'ws://localhost:4000';
let socket: WebSocket | null = null;

const pendingRequests: Record<string, (response: ResponseMessage<unknown>) => void> = {};

export function connectWebSocket(): void {
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }

  socket = new WebSocket(SERVER_URL);

  socket.addEventListener('open', () => {
    console.log('WebSocket connected');
  });

  socket.addEventListener('message', (event) => {
    const response: ResponseMessage<unknown> = JSON.parse(event.data);
    if (response.id && pendingRequests[response.id]) {
      pendingRequests[response.id](response);
      delete pendingRequests[response.id];
    }
  });

  socket.addEventListener('close', () => {
    console.log('WebSocket disconnected');
  });

  socket.addEventListener('error', (error) => {
    console.error('WebSocket error:', error);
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
      reject(new Error('WebSocket не подключён'));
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

export async function getAllActiveUsers(): Promise<UserStatus[]> {
  return new Promise((resolve) => {
    const requestId = crypto.randomUUID();
    const message = {
      id: requestId,
      type: 'USER_ACTIVE',
      payload: null,
    };

    const handleMessage = (event: MessageEvent): void => {
      const data: ResponseMessage<{ users: UserStatus[] }> = JSON.parse(event.data);

      if (data.id === requestId && data.type === 'USER_ACTIVE') {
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

export async function getAllInactiveUsers(): Promise<UserStatus[]> {
  return new Promise((resolve) => {
    const requestId = crypto.randomUUID();
    const message = {
      id: requestId,
      type: 'USER_INACTIVE',
      payload: null,
    };

    const handleMessage = (event: MessageEvent): void => {
      const data: ResponseMessage<{ users: UserStatus[] }> = JSON.parse(event.data);

      if (data.id === requestId && data.type === 'USER_INACTIVE') {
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
  const activeUsers: UserStatus[] = await getAllActiveUsers();
  const inactiveUsers: UserStatus[] = await getAllInactiveUsers();

  serverUsers.push(...activeUsers, ...inactiveUsers);

  return serverUsers;
}

export function saveUserLocally(user: string): void {
  const allSavedUsers = localStorage.getItem('allUsers');
  const users = allSavedUsers ? JSON.parse(allSavedUsers) : [];

  if (!users.includes(user)) {
    users.push(user);
    localStorage.setItem('allUsers', JSON.stringify(users));
  }
}

export function getLocalUsers(): string[] {
  const allSavedUsers = localStorage.getItem('allUsers');
  return allSavedUsers ? JSON.parse(allSavedUsers) : [];
}
