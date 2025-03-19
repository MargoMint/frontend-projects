import { createElement } from './create-element';
import { createButton } from './button-manager';
import { parseOptions } from './parse-options';

const PLACEHOLDER_VALUE = `Please insert a list of new options in a CSV-like format. Each option should contain a comma separated title and weight.

Important:
- The title may contain spaces, numbers, quotation marks, etc.
- The weight must be an integer.
- Make sure that each option is on a new line.

If an option does not meet these conditions, it will not be added to the list.
`;

export const EVENT_KEY = 'Escape';

export function createPasteListModal(
  onConfirm: (options: { title: string; weight: number }[]) => void,
): HTMLDialogElement {
  const pasteListModal = createElement('dialog', {
    classNames: ['paste-list-modal'],
  });

  const modalContent = createElement('div', {
    classNames: ['paste-list-modal__content'],
  });

  const textArea = createElement('textarea', {
    classNames: ['paste-list-modal__textarea'],
    attributes: {
      placeholder: PLACEHOLDER_VALUE,
    },
  });

  const buttonContainer = createElement('div', {
    classNames: ['paste-list-modal__buttons'],
  });

  const cancelButton = createButton({
    text: 'Cancel',
    classNames: ['btn-cancel'],
    onClick: () => {
      closeAndRemoveModal(pasteListModal);
    },
  });

  const confirmButton = createButton({
    text: 'Confirm',
    classNames: ['btn-confirm'],
    onClick: () => {
      const parsedOptions = parseOptions(textArea.value);
      if (parsedOptions.length > 0) {
        onConfirm(parsedOptions);
        closeAndRemoveModal(pasteListModal);
      }
    },
  });

  buttonContainer.append(cancelButton, confirmButton);
  modalContent.append(textArea, buttonContainer);
  pasteListModal.append(modalContent);
  document.body.appendChild(pasteListModal);

  addModalEventListeners(pasteListModal);

  return pasteListModal;
}

export function closeAndRemoveModal(modal: HTMLDialogElement): void {
  modal.close();
  modal.remove();
  document.body.classList.remove('no-scroll');
}

export function addModalEventListeners(modal: HTMLDialogElement): void {
  modal.addEventListener('keydown', (event) => {
    if (event.key === EVENT_KEY) closeAndRemoveModal(modal);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeAndRemoveModal(modal);
  });
}
