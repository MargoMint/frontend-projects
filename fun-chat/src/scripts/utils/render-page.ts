import createElement from './create-element';

export default function renderPage(contentElements: HTMLElement[]): void {
  const root = document.body;

  const container = createElement('div', { classNames: ['page'] });

  contentElements.forEach((element) => container.appendChild(element));

  root.replaceChildren(container);
}
