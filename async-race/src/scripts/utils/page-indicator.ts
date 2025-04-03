import { createElement } from './create-element';
import { getCurrentPage } from './pagination';

const PAGE_STORAGE_KEY = 'currentPage';

export function createPageIndicator(): HTMLDivElement {
  const isFirstVisit = sessionStorage.getItem('visited');

  const currentPage = isFirstVisit
    ? 1
    : Number(localStorage.getItem(PAGE_STORAGE_KEY)) || getCurrentPage();

  if (isFirstVisit) {
    localStorage.setItem(PAGE_STORAGE_KEY, '1');
    sessionStorage.setItem('visited', 'true');
  }

  const pageIndicator = createElement('div', {
    classNames: ['page__indicator'],
    textContent: `Page #${currentPage}`,
  });

  return pageIndicator;
}

export function updatePageIndicator(): void {
  const pageIndicator = document.querySelector('.page__indicator');

  if (pageIndicator instanceof HTMLElement) {
    const currentPage = getCurrentPage();
    pageIndicator.textContent = `Page #${currentPage}`;
    localStorage.setItem(PAGE_STORAGE_KEY, String(currentPage));
  }
}
