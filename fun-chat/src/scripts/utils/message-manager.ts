import { updateUsersListElement } from './render-chat-page';
import { UserStatus } from '../sockets/types';

export default function updateUserStatus(
  users: UserStatus[],
  currentUserLogin: string,
  searchTerm: string
): void {
  updateUsersListElement(users, currentUserLogin, searchTerm);
}
