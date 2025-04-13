import createAboutButton from '../elements/about-button';
import createButton from '../utils/create-button';
import renderPage from '../utils/render-page';

export default function renderChatPage(): void {
  const exitButton = createButton({
    text: 'Выход',
    classNames: ['page__btn-exit'],
    id: 'exit',
    onClick: () => (window.location.hash = '#/'),
  });

  const aboutButton = createAboutButton();

  renderPage([exitButton, aboutButton]);
}
