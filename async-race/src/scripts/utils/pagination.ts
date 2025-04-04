import { getCars } from '../api/api';
import { createButton } from './create-button';
import { createElement } from './create-element';
import { renderCarRow } from '../elements/race-table';
import { updatePageIndicator } from './page-indicator';

export const CARS_PER_PAGE = 7;

export const pagination = {
  currentPage: 1,
  totalCarsCount: 0,
};

export function getCurrentPage(): number {
  return pagination.currentPage;
}

export async function nextPage(
  previousButton: HTMLButtonElement,
  nextButton: HTMLButtonElement,
): Promise<void> {
  if (pagination.currentPage * CARS_PER_PAGE < pagination.totalCarsCount) {
    pagination.currentPage++;
    await updateCars(previousButton, nextButton);
    updatePageIndicator();
  }
}

export async function previousPage(
  previousButton: HTMLButtonElement,
  nextButton: HTMLButtonElement,
): Promise<void> {
  if (pagination.currentPage > 1) {
    pagination.currentPage--;
    await updateCars(previousButton, nextButton);
    updatePageIndicator();
    updatePaginationButtons(previousButton, nextButton);
  }
}

export async function updateCars(
  previousButton?: HTMLButtonElement,
  nextButton?: HTMLButtonElement,
): Promise<void> {
  pagination.totalCarsCount = (await getCars(1, 1000)).length;

  const cars = await getCars(pagination.currentPage, CARS_PER_PAGE);
  const carContainer = document.querySelector('.page__cars-container');

  if (carContainer instanceof HTMLElement) {
    while (carContainer.firstChild) {
      carContainer.removeChild(carContainer.firstChild);
    }
    cars.forEach((car) => {
      renderCarRow(car, carContainer, pagination);
    });
  }

  if (previousButton && nextButton) {
    updatePaginationButtons(previousButton, nextButton);
  }
}

export async function setupPaginationControls(): Promise<void> {
  pagination.totalCarsCount = (await getCars(1, 1000)).length;

  const pageElement = document.querySelector('.page');
  if (!pageElement) return;

  const oldpaginationButtonsContainer = pageElement.querySelector(
    '.page__pagination-buttons-container',
  );
  if (oldpaginationButtonsContainer) {
    oldpaginationButtonsContainer.remove();
  }

  const paginationButtonsContainer = createElement('div', {
    classNames: ['page__pagination-buttons-container'],
  });

  const previousButton = createButton({
    text: 'Previous',
    classNames: ['btn-prev'],
    onClick: async () => await previousPage(previousButton, nextButton),
  });

  const nextButton = createButton({
    text: 'Next',
    classNames: ['btn-next'],
    onClick: async () => await nextPage(previousButton, nextButton),
  });

  paginationButtonsContainer.append(previousButton, nextButton);
  pageElement.appendChild(paginationButtonsContainer);

  updatePaginationButtons(previousButton, nextButton);
}

export function updatePaginationButtons(
  previousButton: HTMLButtonElement,
  nextButton: HTMLButtonElement,
): void {
  const isFirstPage = pagination.currentPage === 1;
  const isLastPage =
    pagination.currentPage * CARS_PER_PAGE >= pagination.totalCarsCount;

  previousButton.disabled = isFirstPage;
  nextButton.disabled = isLastPage;

  previousButton.classList.toggle('disabled', isFirstPage);
  nextButton.classList.toggle('disabled', isLastPage);
}
