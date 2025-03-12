import { createOption } from './create-option';
import type { OptionData } from './create-option';

export type OptionsState = {
  options: OptionData[];
  nextId: number;
};

export function createOptionsState(): OptionsState {
  return {
    options: [{ id: '1', title: '', weight: NaN }],
    nextId: 2,
  };
}

export function deleteOption(state: OptionsState, id: string): void {
  state.options = state.options.filter((option) => option.id !== id);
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
    container.appendChild(optionElement);
  });
}

export function addOption(state: OptionsState): void {
  state.options.push({ id: state.nextId.toString(), title: '', weight: NaN });
  state.nextId++;
}
