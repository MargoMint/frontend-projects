import { renderPage } from '../utils/render-page';
import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';
import {
  createOptionsState,
  renderOptions,
  addOption,
} from '../utils/option-manager';

export function renderListOptions(): void {
  const optionsList = createElement('ul', {
    classNames: ['page__options'],
  });

  const state = createOptionsState();

  const buttonContainer = createElement('div', {
    classNames: ['page__btn-container'],
  });

  const buttons = {
    addOption: createButton({
      text: 'Add option',
      classNames: ['btn-add'],
      onClick: () => {
        addOption(state);
        renderOptions(state, optionsList);
      },
    }),
    pasteList: createButton({
      text: 'Paste list',
      classNames: ['btn-paste'],
      onClick: () => console.log('Paste list clicked'),
    }),
    clearList: createButton({
      text: 'Clear list',
      classNames: ['btn-clear'],
      onClick: () => {
        state.options = [];
        state.nextId = 1;
        renderOptions(state, optionsList);
      },
    }),
    saveList: createButton({
      text: 'Save list to JSON',
      classNames: ['btn-save'],
      onClick: () => console.log('Save list clicked'),
    }),
    loadList: createButton({
      text: 'Load list from JSON',
      classNames: ['btn-load'],
      onClick: () => console.log('Load list clicked'),
    }),
    start: createButton({
      text: 'Start',
      classNames: ['btn-start'],
      onClick: () => (window.location.hash = '#decision-picker'),
    }),
  };

  Object.values(buttons).forEach((button) =>
    buttonContainer.appendChild(button),
  );

  renderPage('Decision Making Tool', [optionsList, buttonContainer]);
  renderOptions(state, optionsList);
}
