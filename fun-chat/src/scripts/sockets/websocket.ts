import type { RequestMessage, ResponseMessage, MessageType, UserLogoutPayload } from './types';

const SERVER_URL = 'ws://localhost:4000';
let socket: WebSocket | null = null;

const pendingRequests: Record<string, (response: ResponseMessage<unknown>) => void> = {};

export function connectWebSocket(): void {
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
