import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';
import { createCar, updateCar } from '../api/api';
import { Car } from '../api/api';
import { updatePaginationButtons, updateCars } from '../utils/pagination';

const DEFAULT_CAR_COLOR = '#000000';
let selectedCar: Car | null = null;

export function createCarForms(): HTMLElement {
  const formWrapper = createElement('div', { classNames: ['page__form'] });

  const formCreateContainer = createElement('div', {
    classNames: ['page__form-container'],
  });

  const formCreateCar = createElement('form', {
    classNames: ['page__form-item', 'page__form_create-car'],
    attributes: { autocomplete: 'off' },
  });

  const createCarInput = createElement('input', {
    classNames: ['page__form-input', 'page__input-text'],
    attributes: {
      type: 'text',
      maxlength: '30',
      pattern: '^[a-zA-Z0-9]+$',
      placeholder: 'Car name',
    },
  });

  const createCarColor = createElement('input', {
    classNames: ['page__form-input', 'page__input-color'],
    attributes: { type: 'color' },
  });

  const createCarButton = createButton({
    text: 'Create',
    classNames: ['btn-create'],
    onClick: async () => {
      if (!createCarInput.value) return;
      await createCar(createCarInput.value, createCarColor.value);
      await updateCars();
      createCarInput.value = '';
      createCarColor.value = DEFAULT_CAR_COLOR;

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

  formCreateCar.append(createCarInput, createCarColor, createCarButton);

  const formUpdateContainer = createElement('div', {
    classNames: ['page__form-container'],
  });

  const formUpdateCar = createElement('form', {
    classNames: ['page__form-item', 'page__form_update-car'],
    attributes: { autocomplete: 'off' },
  });

  const updateCarInput = createElement('input', {
    classNames: [
      'page__form-input',
      'page__input-text',
      'page__input-update-text',
    ],
    attributes: {
      type: 'text',
      maxlength: '30',
      pattern: '^[a-zA-Z0-9]+$',
      placeholder: 'Car name',
    },
  });

  const updateCarColor = createElement('input', {
    classNames: [
      'page__form-input',
      'page__input-color',
      'page__input-update-color',
    ],
    attributes: { type: 'color' },
  });

  const updateCarButton = createButton({
    text: 'Update',
    classNames: ['btn-update', 'disabled'],
    onClick: async () => {
      if (!selectedCar) return;
      await updateCar(
        updateCarInput.value,
        updateCarColor.value,
        selectedCar?.id,
      );
      updateCarInput.value = '';
      updateCarColor.value = DEFAULT_CAR_COLOR;
      updateCarButton.setAttribute('disabled', '');
      updateCarButton.classList.add('disabled');
    },
  });
  updateCarButton.setAttribute('disabled', '');
  updateCarButton.classList.add('disabled');

  formUpdateCar.append(updateCarInput, updateCarColor, updateCarButton);

  formCreateContainer.append(formCreateCar);
  formUpdateContainer.append(formUpdateCar);

  formWrapper.append(formCreateContainer, formUpdateContainer);

  return formWrapper;
}

export function updateSelectedCar(car: Car) {
  selectedCar = car;

  const updateCarButton = document.querySelector('.btn-update');
  if (updateCarButton) {
    updateCarButton.classList.remove('disabled');
    updateCarButton.removeAttribute('disabled');
  }

  const updateCarInput = document.querySelector('.page__input-update-text');
  if (updateCarInput instanceof HTMLInputElement) {
    updateCarInput.value = car.name;
  }

  const updateCarColor = document.querySelector('.page__input-update-color');
  if (updateCarColor instanceof HTMLInputElement) {
    updateCarColor.value = car.color;
  }
}
