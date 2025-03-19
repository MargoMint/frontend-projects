import { renderPage } from '../utils/render-page';
import { createElement } from '../utils/create-element';
import { createButton } from '../utils/button-manager';
import {
  createOptionsState,
  clearOptions,
  renderOptions,
  addOption,
} from '../utils/option-manager';
import type { OptionsState } from '../utils/option-manager';
import { createModal } from '../utils/modal-manager';
import { saveOptionsToFile, loadOptionsFromFile } from '../utils/file-manager';
import { createPasteListModal } from '../utils/paste-list-modal-manager';
import { saveOptionsState } from '../utils/option-manager';

const MODAL_MESSAGE =
  'Please add at least 2 valid options. An option is considered valid if its title is not empty and its weight is greater than 0';

function canStart(state: OptionsState): boolean {
  const validOptions = state.options.filter(
    (opt) => opt.title && opt.weight > 0,
  );
  return validOptions.length >= 2;
}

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
      onClick: () => {
        const modal = createPasteListModal((newOptions) => {
          newOptions.forEach((option) => {
            state.options.push({ id: `${state.nextId}`, ...option });
            state.nextId++;
          });

          saveOptionsState(state);
          renderOptions(state, optionsList);
        });

        modal.showModal();
        document.body.classList.add('no-scroll');
      },
    }),
    clearList: createButton({
      text: 'Clear list',
      classNames: ['btn-clear'],
      onClick: () => {
        clearOptions(state);
        renderOptions(state, optionsList);
      },
    }),
    saveList: createButton({
      text: 'Save list to JSON',
      classNames: ['btn-save'],
      onClick: () => saveOptionsToFile(state),
    }),
    loadList: createButton({
      text: 'Load list from JSON',
      classNames: ['btn-load'],
      onClick: () => {
        loadOptionsFromFile(state, () => {
          createOptionsState();
          renderOptions(state, optionsList);
        });
      },
    }),
    start: createButton({
      text: 'Start',
      classNames: ['btn-start'],
      onClick: () => {
        if (canStart(state)) {
          window.location.hash = '#decision-picker';
        } else {
          const modal = createModal(
            MODAL_MESSAGE,
            () => {
              const modalParent = modal.parentElement;
              if (modalParent) {
                modalParent.removeChild(modal);
              }
              document.body.classList.remove('no-scroll');
            },
          );
          document.body.classList.add('no-scroll');
          document.body.appendChild(modal);
        }
      },
    }),
  };

  Object.values(buttons).forEach((button) =>
    buttonContainer.appendChild(button),
  );

  renderPage('Decision Making Tool', [optionsList, buttonContainer]);
  renderOptions(state, optionsList);
}
