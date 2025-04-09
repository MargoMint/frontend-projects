import { createCar } from '../api/api';
import { renderCarRow } from '../elements/race-table';
import { pagination } from './pagination';
import { updateCars } from './pagination';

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

  await updateCars();

  for (const car of cars) {
    renderCarRow(car, fragment, pagination);
  }

  carContainer.appendChild(fragment);
}
