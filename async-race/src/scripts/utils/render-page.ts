import { createElement } from './create-element';

export function renderPage(
  title: string,
  contentElements: HTMLElement[],
): void {
  const root = document.body;
  root.replaceChildren();

  const container = createElement('div', { classNames: ['page'] });
  const header = createElement('h1', {
    classNames: ['page__title'],
    textContent: title,
    attributes: { id: 'title' },
  });

  root.appendChild(container);
  container.appendChild(header);
  contentElements.forEach((element) => container.appendChild(element));
}
