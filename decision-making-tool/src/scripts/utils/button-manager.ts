import createElement from './create-element';

type ButtonOptions = {
  text: string;
  classNames: string[];
  onClick: () => void;
};

export default function createButton({
  text,
  classNames = [],
  onClick,
}: ButtonOptions): HTMLButtonElement {
  return createElement('button', {
    textContent: text,
    classNames: ['btn', ...classNames],
    attributes: { type: 'button' },
    events: { click: onClick },
  });
}

export function disableButtons(
  elements: (HTMLButtonElement | HTMLInputElement)[],
): void {
  elements.forEach((element) => {
    element.disabled = true;
    element.classList.add('disabled');
  });
}

export function enableButtons(
  elements: (HTMLButtonElement | HTMLInputElement)[],
): void {
  elements.forEach((element) => {
    element.disabled = false;
    element.classList.remove('disabled');
  });
}
