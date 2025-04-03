import { createElement } from './create-element';
import { getCurrentPage } from './pagination';

const PAGE_STORAGE_KEY = 'currentPage';

export function createPageIndicator(): HTMLDivElement {
  const storedPage = localStorage.getItem(PAGE_STORAGE_KEY);
  const currentPage = storedPage ? Number(storedPage) : getCurrentPage();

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
