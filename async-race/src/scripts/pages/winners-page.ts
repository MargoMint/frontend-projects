import { renderPage } from '../utils/render-page';
import { createNavigation, navigateTo } from '../utils/create-navigation';
import { setupPaginationControls } from '../utils/pagination';
import { Car, getCar, getWinners } from '../api/api';
import { createElement } from '../utils/create-element';
import { renderCar } from '../utils/render-car';
import { updateWinnersTitle } from '../utils/update-title';

export async function renderWinnersPage(): Promise<void> {
  const navigation = createNavigation(
    () => navigateTo('#/'),
    () => navigateTo('#winners'),
  );

  renderPage('Winners', [navigation]);
  await updateWinnersTitle();

  const page = document.querySelector('.page');
  if (!page) return;

  const pageNumber = 1;
  const limit = 10;
  const sort = 'wins';
  const order = 'DESC';

  const winners = await getWinners(pageNumber, limit, sort, order);

  let index = (pageNumber - 1) * limit + 1;

  const winnerItemsContainer = createElement('div', {
    classNames: ['page__winners-container'],
  });

  for (const winner of winners) {
    const car = await getCar(winner.id);
    const item = createWinnerItem(
      index,
      car,
      car.name,
      winner.wins,
      winner.time,
    );
    winnerItemsContainer.appendChild(item);
    index++;
  }

  page.append(createWinnersHeader(), winnerItemsContainer);

  await setupPaginationControls();
}

function createWinnersHeader(): HTMLElement {
  const winnersHeader = createElement('div', {
    classNames: ['page__winners-header'],
  });

  const titles = ['#', 'Car', 'Name', 'Wins', 'Best time'];
  for (const title of titles) {
    const winnersHeaderItem = createElement('div', {
      classNames: ['page__winners-header-item'],
      textContent: title,
    });

    winnersHeader.appendChild(winnersHeaderItem);
  }

  return winnersHeader;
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
