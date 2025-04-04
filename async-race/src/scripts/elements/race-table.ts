import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';
import { renderCar } from '../utils/render-car';
import { Car, deleteCar } from '../api/api';
import { updateSelectedCar } from './car-form';
import { previousPage } from '../utils/pagination';
import { CARS_PER_PAGE } from '../utils/pagination';

export function createCarContainer(): HTMLDivElement {
  const carContainer = createElement('div', {
    classNames: ['page__cars-container'],
  });

  const pageElement = document.querySelector('.page');
  if (pageElement) {
    pageElement.appendChild(carContainer);
  }

  return carContainer;
}

export function renderCarRow(
  car: Car,
  container: HTMLElement | DocumentFragment,
  pagination: { currentPage: number; totalCarsCount: number },
): HTMLDivElement {
  const carRow = createElement('div', {
    classNames: ['page__car-row'],
  });

  const carRowHeader = createElement('div', {
    classNames: ['page__car-row-header'],
  });

  const carControls = createElement('div', {
    classNames: ['page__car-controls'],
  });

  const selectButton = createButton({
    text: 'Select',
    classNames: ['btn-select'],
    onClick: () => updateSelectedCar(car),
  });

  const removeButton = createButton({
    text: 'Remove',
    classNames: ['btn-remove'],
    onClick: async () => {
      await deleteCar(car.id);
      carRow.remove();

      const carContainer = document.querySelector('.page__cars-container');
      const isPageEmpty = carContainer && carContainer.children.length === 0;
      const isLastPage =
        pagination.currentPage * CARS_PER_PAGE >= pagination.totalCarsCount;

      if (pagination.totalCarsCount > 0) {
        pagination.totalCarsCount--;
      }

      const previousButton = document.querySelector('.btn-prev');
      const nextButton = document.querySelector('.btn-next');

      if (
        isPageEmpty &&
        isLastPage &&
        previousButton instanceof HTMLButtonElement &&
        nextButton instanceof HTMLButtonElement
      ) {
        await previousPage(previousButton, nextButton);
      }
    },
  });

  const carName = createElement('div', {
    classNames: ['page__car-name'],
    textContent: car.name,
  });

  const carRowMain = createElement('div', {
    classNames: ['page__car-row-main'],
  });

  const carActionsContainer = createElement('div', {
    classNames: ['page__car-actions'],
  });

  const startButton = createButton({
    text: 'A',
    classNames: ['btn-start'],
    onClick: () => console.log('Start', car.id),
  });

  const stopButton = createButton({
    text: 'B',
    classNames: ['btn-stop'],
    onClick: () => console.log('Stop', car.id),
  });

  carControls.append(selectButton, removeButton);
  carRowHeader.append(carControls, carName);
  carActionsContainer.append(startButton, stopButton);
  carRowMain.append(carActionsContainer);

  renderCar(car, carRowMain);

  carRow.append(carRowHeader, carRowMain);
  container.appendChild(carRow);

  return carRow;
}
