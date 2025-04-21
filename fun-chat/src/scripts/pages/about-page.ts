import createElement from '../utils/create-element';
import createButton from '../utils/create-button';
import renderPage from '../utils/render-page';
import { getPreviousRoute } from '../router';

export default async function renderAboutPage(): Promise<void> {
  const wrapperForAboutInformation = createElement('div', {
    classNames: ['page__about'],
  });

  const heading = createElement('p', {
    textContent: 'О проекте "Весёлый чатик"',
    classNames: ['page__about-title'],
  });

  const description = createElement('p', {
    textContent:
      'Весело, приватно и по делу. Свой чат — свои правила. Это приложение создано в рамках курса RSSchool JS/FE 2024Q4. Приложение сделано с душой и WebSocketами.',
    classNames: ['page__about-description'],
  });

  const author = createElement('p', {
    textContent: 'Автор: ',
    classNames: ['page__about-author'],
  });

  const link = createElement('a', {
    textContent: 'MargoMint, фанатка фронтенда',
    classNames: ['page__about-link'],
    attributes: {
      href: 'https://github.com/MargoMint',
      target: '_blank',
    },
  });

  author.appendChild(link);
  wrapperForAboutInformation.append(heading, description, author);

  const backButton = createButton({
    text: 'Назад',
    classNames: ['page__btn-back'],
    id: 'back',
    onClick: () => {
      const backRoute = getPreviousRoute() || '#/';
      window.location.hash = backRoute;
    },
  });

  renderPage([wrapperForAboutInformation, backButton]);
}
