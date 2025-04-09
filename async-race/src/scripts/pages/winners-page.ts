import { renderPage } from '../utils/render-page';
import { createNavigation, navigateTo } from '../utils/create-navigation';
import { setupPaginationControls } from '../utils/pagination';
import { Car, getCar, getWinners, Winner } from '../api/api';
import { createElement } from '../utils/create-element';
import { renderCar } from '../utils/render-car';
import { updateWinnersTitle } from '../utils/update-title';
import { winnersPagination } from '../utils/pagination';
import { createPageIndicator } from '../utils/page-indicator';

let currentSort: 'wins' | 'time' = 'wins';
let currentOrder: 'ASC' | 'DESC' = 'DESC';

export async function renderWinnersPage(): Promise<void> {
  const navigation = createNavigation(
    () => navigateTo('#/'),
    () => navigateTo('#winners'),
  );

  renderPage('Winners', [navigation]);
  await updateWinnersTitle();

  const page = document.querySelector('.page');
  if (!page) return;

  const pageNumber = winnersPagination.currentPage;
  const limit = 10;

  page.append(createPageIndicator(false));

  const winners = await getWinners(pageNumber, limit, currentSort, currentOrder);

  const winnerItemsContainer = createElement('div', {
    classNames: ['page__winners-container'],
  });

  await fillWinnersContainer(winners, winnerItemsContainer, pageNumber, limit);

  page.append(createWinnersHeader(), winnerItemsContainer);

  await setupPaginationControls(false);
}

export async function fillWinnersContainer(
  winners: Winner[],
  parentContainer: HTMLElement,
  pageNumber: number,
  limit: number,
): Promise<void> {
  let index = (pageNumber - 1) * limit + 1;

  const cars = await Promise.all(winners.map((winner) => getCar(winner.id)));

  const winnerElements = cars.map((car, i) => {
    const winner = winners[i];
    return createWinnerItem(index + i, car, car.name, winner.wins, winner.time);
  });

  parentContainer.append(...winnerElements);
}

function createWinnersHeader(): HTMLElement {
  const winnersHeader = createElement('div', {
    classNames: ['page__winners-header'],
  });

  /* const titles = ['#', 'Car', 'Name', 'Wins', 'Best time'];
  for (const title of titles) {
    const winnersHeaderItem = createElement('div', {
      classNames: ['page__winners-header-item'],
      textContent: title,
    });

    winnersHeader.appendChild(winnersHeaderItem);
  }

  return winnersHeader; */

  const headers = [
    { label: '#', sortKey: null },
    { label: 'Car', sortKey: null },
    { label: 'Name', sortKey: null },
    { label: 'Wins', sortKey: 'wins' },
    { label: 'Best time', sortKey: 'time' },
  ];

  for (const { label, sortKey } of headers) {
    const item = createElement('div', {
      classNames: ['page__winners-header-item'],
      textContent: label,
    });

    if (sortKey) {
      item.classList.add('sortable');
      item.style.cursor = 'pointer';
      item.addEventListener('click', async () => {
        if (currentSort === sortKey) {
          currentOrder = currentOrder === 'ASC' ? 'DESC' : 'ASC';
        } else {
          currentSort = sortKey as 'wins' | 'time';
          currentOrder = 'ASC';
        }

        await reRenderWinners();
      });
    }

    winnersHeader.appendChild(item);
  }

  return winnersHeader;
}

async function reRenderWinners(): Promise<void> {
  const page = document.querySelector('.page');
  if (!page) return;

  const container = document.querySelector('.page__winners-container');
  if (!(container instanceof HTMLElement)) return;
  
  if (container) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
  }

  const pageNumber = winnersPagination.currentPage;
  const limit = 10;
  const winners = await getWinners(pageNumber, limit, currentSort, currentOrder);

  await fillWinnersContainer(winners, container, pageNumber, limit);
}


function createWinnerItem(
  index: number,
  car: Car,
  name: string,
  wins: number,
  time: number,
): HTMLElement {
  const winnerItem = createElement('div', {
    classNames: ['page__winners-item'],
  });

  const carNumber = createElement('div', {
    classNames: ['page__winners-item-number'],
    textContent: index.toString(),
  });

  const carElementImage = createElement('div', {
    classNames: ['page__winners-car'],
  });
  renderCar(car, carElementImage);

  const carName = createElement('div', {
    classNames: ['page__winners-item-name'],
    textContent: name,
  });

  const carWins = createElement('div', {
    classNames: ['page__winners-item-wins'],
    textContent: wins ? wins.toString() : '0',
  });

  const bestTime = createElement('div', {
    classNames: ['page__winners-item-time'],
    textContent: time.toFixed(2) + 's',
  });

  winnerItem.append(carNumber, carElementImage, carName, carWins, bestTime);

  return winnerItem;
}
