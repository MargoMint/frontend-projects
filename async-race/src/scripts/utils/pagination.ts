import { getCars } from '../api/api';
import { createButton } from './create-button';
import { createElement } from './create-element';
import { renderCarRow } from '../elements/race-table';
import { updatePageIndicator } from './page-indicator';
import { Car, Winner, getWinners } from '../api/api';
import { fillWinnersContainer } from '../pages/winners-page';

export const CARS_PER_PAGE = 7;
export const WINNERS_PER_PAGE = 10;

export const pagination = {
  currentPage: 1,
  totalCarsCount: 0,
};

export const winnersPagination = {
  currentPage: 1,
  totalCarsCount: 0,
};

export function getCurrentPage(isGarage: boolean = true): number {
  const pag = isGarage ? pagination : winnersPagination;

  return pag.currentPage;
}

export async function nextPage(
  previousButton: HTMLButtonElement,
  nextButton: HTMLButtonElement,
  isGarage: boolean,
): Promise<void> {
  const pag = isGarage ? pagination : winnersPagination;

  if (pag.currentPage * (isGarage ? CARS_PER_PAGE : WINNERS_PER_PAGE) < pag.totalCarsCount) {
    pag.currentPage++;
    await updateCars(previousButton, nextButton, isGarage);
    updatePageIndicator(isGarage);
  }
}

export async function previousPage(
  previousButton: HTMLButtonElement,
  nextButton: HTMLButtonElement,
  isGarage: boolean,
): Promise<void> {
  const pag = isGarage ? pagination : winnersPagination;
  
  if (pag.currentPage > 1) {
    pag.currentPage--;
    await updateCars(previousButton, nextButton, isGarage);
    updatePageIndicator(isGarage);
    updatePaginationButtons(previousButton, nextButton, isGarage);
  }
}

export async function updateCars(
  previousButton?: HTMLButtonElement,
  nextButton?: HTMLButtonElement,
  isGarage = true,
): Promise<void> {
  const pag = isGarage ? pagination : winnersPagination;

  const limit = isGarage ? CARS_PER_PAGE : WINNERS_PER_PAGE;

  let cars: Car[] = [];
  let winners: Winner[] = [];

  if (isGarage) {
    cars = await getCars(pag.currentPage, limit);
  } else {
    winners = await getWinners(pag.currentPage, limit);
  }


  pag.totalCarsCount = isGarage
    ? (await getCars(1, 1000)).length
    : (await getWinners(1, 1000)).length;

  const container = isGarage
    ? document.querySelector('.page__cars-container')
    : document.querySelector('.page__winners-container');

  if (container instanceof HTMLElement) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    if (isGarage) {
      cars.forEach((car) => {
        renderCarRow(car, container, pag);
      });
    } else {
      await fillWinnersContainer(
        winners,
        container,
        pag.currentPage,
        limit,
      );
    }
  }

  if (previousButton && nextButton) {
    updatePaginationButtons(previousButton, nextButton, isGarage);
  }
}

export async function setupPaginationControls(isGarage = true): Promise<void> {
  const pag = isGarage ? pagination : winnersPagination;
  
  pag.totalCarsCount = isGarage
    ? (await getCars(1, 1000)).length
    : (await getWinners(1, 1000)).length;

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
    onClick: async () =>
      await previousPage(previousButton, nextButton, isGarage),
  });

  const nextButton = createButton({
    text: 'Next',
    classNames: ['btn-next'],
    onClick: async () => await nextPage(previousButton, nextButton, isGarage),
  });

  paginationButtonsContainer.append(previousButton, nextButton);
  pageElement.appendChild(paginationButtonsContainer);

  updatePaginationButtons(previousButton, nextButton, isGarage);
}

export function updatePaginationButtons(
  previousButton: HTMLButtonElement,
  nextButton: HTMLButtonElement,
  isGarage = true,
): void {
  const pag = isGarage ? pagination : winnersPagination;

  const limit = isGarage ? CARS_PER_PAGE : WINNERS_PER_PAGE;

  const isFirstPage = pag.currentPage === 1;
  const isLastPage =
  pag.currentPage * limit >= pag.totalCarsCount;

  previousButton.disabled = isFirstPage;
  nextButton.disabled = isLastPage;

  previousButton.classList.toggle('disabled', isFirstPage);
  nextButton.classList.toggle('disabled', isLastPage);
}
