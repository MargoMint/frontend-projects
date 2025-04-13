import createButton from '../utils/create-button';

export default function createAboutButton(): HTMLButtonElement {
  return createButton({
    text: 'О сайте',
    classNames: ['page__btn-about'],
    id: 'about',
    onClick: () => (window.location.hash = '#about'),
  });
}
