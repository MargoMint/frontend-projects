import { logoutUser } from '../sockets/websocket';
import { getUserCredentials } from './chat-page-manager';

export function setupExitButtonEventListener(exitButton: HTMLButtonElement): void {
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

export function setupSendButtonEventListener(sendButton: HTMLButtonElement): void {
  if (sendButton) {
    sendButton.addEventListener('click', () => {
      console.log('1');
    });
  }
}
