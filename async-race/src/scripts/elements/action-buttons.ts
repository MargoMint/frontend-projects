import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';
import { updatePaginationButtons, updateCars } from '../utils/pagination';
import { generateHundredCars } from '../utils/generate-hundred-cars';
import { resetAllCarPositions, raceAllCars } from '../utils/car-animation';
import { resetRace } from '../api/api';

export function createActionButtons(): HTMLDivElement {
  const selectorsToDisable = [
    '.btn-generate',
    '.btn-reset',
    '.btn-next',
    '.btn-prev',
    '.btn-race',
    '.btn-garage',
    '.btn-winners',
    '.btn-create',
    '.btn-select',
    '.btn-remove',
    '.btn-start',
    '.btn-stop',
  ];

  const selectorsToEnable = [
    '.btn-generate',
    '.btn-reset',
    '.btn-race',
    '.btn-winners',
    '.btn-create',
    '.btn-select',
    '.btn-remove',
    '.btn-start',
  ];

  const actionButtonsContainer = createElement('div', {
    classNames: ['page__action-container'],
  });

  const raceButton = createButton({
    text: 'Race',
    classNames: ['btn-race'],
    onClick: async () => {
      toggleButtons(selectorsToDisable, true);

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
      toggleButtons(selectorsToEnable, false);

      const allStopButtons =
        document.querySelectorAll<HTMLButtonElement>('.btn-stop');
      allStopButtons.forEach((button) => {
        button.disabled = true;
        button.classList.add('disabled');
      });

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

export function toggleButtons(selectors: string[], disabled: boolean): void {
  selectors.forEach((selector) => {
    const buttons = document.querySelectorAll<HTMLButtonElement>(selector);
    buttons.forEach((button) => {
      button.disabled = disabled;
      button.classList.toggle('disabled', disabled);
    });
  });
}
