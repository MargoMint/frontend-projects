import { createElement } from './create-element';
import { getCurrentPage } from './pagination';

export function createPageIndicator(isGarage: boolean = true): HTMLDivElement {
  const currentPage = getCurrentPage(isGarage);

  const pageIndicator = createElement('div', {
    classNames: ['page__indicator'],
    textContent: `Page #${currentPage}`,
  });

  return pageIndicator;
}

export function updatePageIndicator(isGarage: boolean = true): void {
  const pageIndicator = document.querySelector('.page__indicator');

  if (pageIndicator instanceof HTMLElement) {
    const currentPage = getCurrentPage(isGarage);
    pageIndicator.textContent = `Page #${currentPage}`;
  }
}
