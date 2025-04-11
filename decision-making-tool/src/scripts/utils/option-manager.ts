import createOption from './create-option';
import type { OptionData } from './create-option';

export type OptionsState = {
  options: OptionData[];
  nextId: number;
};

export type OptionInputs = {
  title?: HTMLInputElement;
  weight?: HTMLInputElement;
};

const STORAGE_KEY = 'optionsState';

export function createOptionsState(): OptionsState {
  return (
    loadOptionsState() ?? {
      options: [{ id: '1', title: '', weight: NaN }],
      nextId: 2,
    }
  );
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
  const optionElements = state.options.map((option) => {
    const optionElement = createOption(option, (id) => {
      deleteOption(state, id);
      renderOptions(state, container);
    });

    const inputs = getOptionInputs(optionElement);

    if (inputs.title) {
      inputs.title.addEventListener('input', () => {
        if (inputs.title) {
          option.title = inputs.title.value.trim();
          saveOptionsState(state);
        }
      });
    }

    if (inputs.weight) {
      inputs.weight.addEventListener('input', () => {
        if (inputs.weight) {
          option.weight = parseFloat(inputs.weight.value) || 0;
          saveOptionsState(state);
        }
      });
    }

    return optionElement;
  });

  container.replaceChildren(...optionElements);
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

export function loadOptionsState(): OptionsState | null {
  const storedState = localStorage.getItem(STORAGE_KEY);
  if (storedState) {
    try {
      return JSON.parse(storedState);
    } catch (error) {
      console.error('Error parsing stored options state:', error);
    }
  }
  return null;
}

export function clearOptions(state: OptionsState): void {
  state.options = [];
  state.nextId = 1;
  saveOptionsState(state);
}

export default function saveOptionsState(state: OptionsState): void {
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

  return { title: undefined, weight: undefined };
}
