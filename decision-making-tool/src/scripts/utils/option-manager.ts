import { createOption } from './create-option';
import type { OptionData } from './create-option';

export type OptionsState = {
  options: OptionData[];
  nextId: number;
};

export type OptionInputs = {
  title: HTMLInputElement;
  weight: HTMLInputElement;
};

const STORAGE_KEY = 'optionsState';

export function createOptionsState(): OptionsState {
  return loadOptionsState();
}

export function deleteOption(state: OptionsState, id: string): void {
  state.options = state.options.filter((option) => option.id !== id);
  if (state.options.length === 0) {
    state.nextId = 1;
  }
  saveOptionsState(state);
}

export function renderOptions(
  state: OptionsState,
  container: HTMLElement,
): void {
  container.replaceChildren();
  state.options.forEach((option) => {
    const optionElement = createOption(option, (id) => {
      deleteOption(state, id);
      renderOptions(state, container);
    });

    const inputs = getOptionInputs(optionElement);

    inputs.title.addEventListener('input', () => {
      option.title = inputs.title.value.trim();
      saveOptionsState(state);
    });
    inputs.weight.addEventListener('input', () => {
      option.weight = parseFloat(inputs.weight.value) || 0;
      saveOptionsState(state);
    });

    container.appendChild(optionElement);
  });
}

export function addOption(state: OptionsState, option?: OptionData): void {
  state.options.push({
    id: `${state.nextId}`,
    title: option?.title ?? '',
    weight: option?.weight ?? NaN,
  });
  state.nextId++;
  saveOptionsState(state);
}

export function loadOptionsState(): OptionsState {
  const storedState = localStorage.getItem(STORAGE_KEY);
  if (storedState) {
    try {
      const parsedState: OptionsState = JSON.parse(storedState);
      return parsedState;
    } catch (error) {
      console.error('Error parsing stored options state:', error);
    }
  }
  return { options: [{ id: '1', title: '', weight: NaN }], nextId: 2 };
}

export function clearOptions(state: OptionsState): void {
  state.options = [];
  state.nextId = 1;
  saveOptionsState(state);
}

export function saveOptionsState(state: OptionsState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getOptionInputs(optionElement: HTMLElement): OptionInputs {
  const titleInput = optionElement.children[1];
  const weightInput = optionElement.children[2];

  if (
    titleInput instanceof HTMLInputElement &&
    weightInput instanceof HTMLInputElement
  ) {
    return { title: titleInput, weight: weightInput };
  }

  throw new Error('Expected input elements for title and weight');
}
