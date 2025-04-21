import createElement from '../utils/create-element';

export default function createUserList(): HTMLUListElement {
  return createElement('ul', {
    classNames: ['page__chat-users'],
  });
}
