import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';
import { updatePaginationButtons, updateCars } from '../utils/pagination';
import { generateHundredCars } from '../utils/generate-hundred-cars';
import { resetAllCarPositions, raceAllCars } from '../utils/car-animation';
import { resetRace } from '../api/api';

export function createActionButtons(): HTMLDivElement {
  const actionButtonsContainer = createElement('div', {
    classNames: ['page__action-container'],
  });

  const raceButton = createButton({
    text: 'Race',
    classNames: ['btn-race'],
    onClick: async () => {
      const generateHundredCarsButton = document.querySelector('.btn-generate');
      if (generateHundredCarsButton instanceof HTMLButtonElement) {
        generateHundredCarsButton.disabled = true;
        generateHundredCarsButton.classList.add('disabled');
      }

      const resetButton = document.querySelector('.btn-reset');
      if (resetButton instanceof HTMLButtonElement) {
        resetButton.disabled = true;
        resetButton.classList.add('disabled');
      }

      const nextButton = document.querySelector('.btn-next');
      if (nextButton instanceof HTMLButtonElement) {
        nextButton.disabled = true;
        nextButton.classList.add('disabled');
      }

      const previousButton = document.querySelector('.btn-prev');
      if (previousButton instanceof HTMLButtonElement) {
        previousButton.disabled = true;
        previousButton.classList.add('disabled');
      }

      raceButton.disabled = true;
      raceButton.classList.add('disabled');

      const carElements =
        document.querySelectorAll<HTMLElement>('[id^="car-"]');
      await raceAllCars(carElements);
    },
  });

  const resetButton = createButton({
    text: 'Reset',
    classNames: ['btn-reset'],
    onClick: () => {
      const carElements =
        document.querySelectorAll<HTMLElement>('[id^="car-"]');
      resetAllCarPositions(carElements);

      resetRace();

      const generateHundredCarsButton = document.querySelector('.btn-generate');
      if (generateHundredCarsButton instanceof HTMLButtonElement) {
        generateHundredCarsButton.disabled = false;
        generateHundredCarsButton.classList.remove('disabled');
      }

      const raceButton = document.querySelector('.btn-race');
      if (raceButton instanceof HTMLButtonElement) {
        raceButton.disabled = false;
        raceButton.classList.remove('disabled');
      }

      const nextButton = document.querySelector('.btn-next');
      if (nextButton instanceof HTMLButtonElement) {
        nextButton.disabled = false;
        nextButton.classList.remove('disabled');
      }

      const previousButton = document.querySelector('.btn-prev');
      if (previousButton instanceof HTMLButtonElement) {
        previousButton.disabled = false;
        previousButton.classList.remove('disabled');
      }
    },
  });

  const generateHundredCarsButton = createButton({
    text: 'Generate cars',
    classNames: ['btn-generate'],
    onClick: async () => {
      await generateHundredCars();
      await updateCars();

      const previousButton = document.querySelector('.btn-prev');
      const nextButton = document.querySelector('.btn-next');
      if (
        previousButton instanceof HTMLButtonElement &&
        nextButton instanceof HTMLButtonElement
      ) {
        updatePaginationButtons(previousButton, nextButton);
      }
    },
  });

  actionButtonsContainer.append(
    raceButton,
    resetButton,
    generateHundredCarsButton,
  );

  return actionButtonsContainer;
}
