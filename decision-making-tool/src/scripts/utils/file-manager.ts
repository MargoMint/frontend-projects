import type { OptionsState } from './option-manager';
import { createElement } from './create-element';
import type { OptionData } from './create-option';
import { saveOptionsState } from './option-manager';

const JSON_FILE_TYPE = 'application/json';
const JSON_FILE_NAME = 'options-list.json';

export function saveOptionsToFile(state: OptionsState): void {
  const options = state.options.filter((opt) => opt.title && opt.weight > 0);

  const dataString = JSON.stringify(options, null, 2);
  const blob = new Blob([dataString], { type: JSON_FILE_TYPE });
  const reference = createElement('a', {
    attributes: {
      href: URL.createObjectURL(blob),
      download: JSON_FILE_NAME,
    },
  });
  document.body.appendChild(reference);
  reference.click();
  document.body.removeChild(reference);
}

export function loadOptionsFromFile(
  state: OptionsState,
  onLoad: () => void,
): void {
  const input = createElement('input', {
    attributes: {
      type: 'file',
      accept: '.json',
    },
    events: {
      change: (event) => {
        const inputElement = event.target;
        if (inputElement instanceof HTMLInputElement && inputElement.files) {
          const files = inputElement.files;
          if (files.length > 0) {
            const file = files[0];
            if (file.type === JSON_FILE_TYPE) {
              const reader = new FileReader();
              reader.onload = (): void => {
                try {
                  const jsonContent = reader.result;
                  if (typeof jsonContent === 'string') {
                    const data = JSON.parse(jsonContent);
                    if (Array.isArray(data) && data.every(isValidOption)) {
                      state.options = data;
                      state.nextId = data.length
                        ? Math.max(...data.map((opt) => Number(opt.id))) + 1
                        : 1;
                      saveOptionsState(state);
                      onLoad();
                    } else {
                      console.error('Invalid JSON structure or option fields.');
                    }
                  }
                } catch (error) {
                  console.error('Error parsing the file:', error);
                }
              };
              reader.readAsText(file);
            } else {
              console.error('Selected file is not a valid JSON file.');
            }
          }
        }
      },
    },
  });

  input.click();
}
function isValidOption(option: unknown): option is OptionData {
  return (
    typeof option === 'object' &&
    option !== null &&
    'id' in option &&
    'title' in option &&
    'weight' in option &&
    typeof option.id === 'string' &&
    typeof option.title === 'string' &&
    typeof option.weight === 'number'
  );
}
