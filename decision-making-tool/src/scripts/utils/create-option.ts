import { createElement } from './create-element';
import { createButton } from './create-button';

export type OptionData = {
  id: string;
  title: string;
  weight: number;
};

export function createOption(
  { id, title, weight }: OptionData,
  onDelete: (id: string) => void,
): HTMLLIElement {
  const optionItem = createElement('li', {
    classNames: ['page__options-item'],
  });

  const optionLabel = createElement('label', {
    classNames: ['page__options-item-label'],
    attributes: { for: `option-${id}` },
    textContent: `#${id}`,
  });

  const titleInput = createElement('input', {
    classNames: ['page__options-item-title'],
    attributes: {
      id: `option-${id}`,
      value: title,
      placeholder: 'Title',
      name: 'title',
    },
  });

  const weightInput = createElement('input', {
    classNames: ['page__options-item-weight'],
    attributes: {
      type: 'number',
      value: weight.toString(),
      placeholder: 'Weight',
      name: 'weight',
    },
  });

  const deleteButton = createButton({
    text: 'Delete',
    classNames: ['page__options-item', 'btn-delete'],
    onClick: () => onDelete(id),
  });

  optionItem.append(optionLabel, titleInput, weightInput, deleteButton);

  return optionItem;
}
