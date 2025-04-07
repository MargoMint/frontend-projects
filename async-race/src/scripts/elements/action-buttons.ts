import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';
import { updatePaginationButtons, updateCars } from '../utils/pagination';
import { generateHundredCars } from '../utils/generate-hundred-cars';
import { resetAllCarPositions, raceAllCars } from '../utils/car-animation';

export function createActionButtons(): HTMLDivElement {
  const actionButtonsContainer = createElement('div', {
    classNames: ['page__action-container'],
  });

  const raceButton = createButton({
    text: 'Race',
    classNames: ['btn-race'],
    onClick: async () => {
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
