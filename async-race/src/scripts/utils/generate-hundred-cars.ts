import { createElement } from './create-element';
import { createButton } from './create-button';
import { createCar } from '../api/api';
import { renderCarRow } from '../elements/race-table';
import { pagination, updatePaginationButtons, updateCars } from './pagination';

const carsBrands = [
  'Tesla',
  'Ford',
  'BMW',
  'Audi',
  'Mercedes',
  'Toyota',
  'Honda',
  'Nissan',
  'Chevrolet',
  'Hyundai',
  'Porsche',
  'Lexus',
  'Volvo',
  'Mazda',
  'Subaru',
  'Jeep',
  'Cadillac',
  'Kia',
  'Volkswagen',
];
const carsModels = [
  'Model S',
  'Mustang',
  'X5',
  'A4',
  'C-4',
  'C-Class',
  'Corolla',
  'Civic',
  'GT-R',
  'Camaro',
  'Elantra',
  'Model X',
  'F-150',
  'X3',
  'A6',
  'E-Class',
  'RAV4',
  'Accord',
  'Macan',
  'XC90',
  'CX-5',
  'Outback',
  'Wrangler',
  'Escalade',
  'Stinger',
  'Golf',
  'Supra',
  'Charger',
  'Q7',
  'CR-V',
];

export function getRandomIndexForCar(length: number): number {
  return Math.floor(Math.random() * length);
}

export function getRandomColorForCar(): string {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')}`;
}

export async function generateHundredCars() {
  const carContainer = document.querySelector('.page__cars-container');
  if (!(carContainer instanceof HTMLElement)) return;

  const fragment = document.createDocumentFragment();

  const createCarPromises = Array.from({ length: 100 }, () => {
    const carName = `${carsBrands[getRandomIndexForCar(carsBrands.length)]} ${carsModels[getRandomIndexForCar(carsModels.length)]}`;
    const carColor = getRandomColorForCar();
    return createCar(carName, carColor);
  });

  const cars = await Promise.all(createCarPromises);

  for (const car of cars) {
    renderCarRow(car, fragment, pagination);
  }

  carContainer.appendChild(fragment);
}

export function createActionButtons(): HTMLDivElement {
  const actionButtonsContainer = createElement('div', {
    classNames: ['page__action-container'],
  });

  const raceButton = createButton({
    text: 'Race',
    classNames: ['btn-race'],
    onClick: () => {
      console.log('Race button clicked');
    },
  });

  const resetButton = createButton({
    text: 'Reset',
    classNames: ['btn-reset'],
    onClick: () => {
      console.log('Reset button clicked');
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
