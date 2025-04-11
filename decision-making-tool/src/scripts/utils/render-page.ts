import createElement from './create-element';

export default function renderPage(
  title: string,
  contentElements: HTMLElement[],
): void {
  const root = document.body;

  const container = createElement('div', { classNames: ['page'] });
  const header = createElement('h1', {
    classNames: ['page__title'],
    textContent: title,
  });

  container.appendChild(header);
  contentElements.forEach((element) => container.appendChild(element));

  root.replaceChildren(container);
}
