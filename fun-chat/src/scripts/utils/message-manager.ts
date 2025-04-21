import { updateUsersListElement } from './render-chat-page';
import type { UserStatus } from '../sockets/types';

export default function callUpdateUsersListElement(
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string | null
): void {
  updateUsersListElement(users, currentUserLogin, searchTerm);
}
