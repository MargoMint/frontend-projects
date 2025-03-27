import { createElement } from './create-element';

type ButtonOptions = {
  text: string;
  classNames: string[];
  onClick: () => void;
};

export function createButton({
  text,
  classNames = [],
  onClick,
}: ButtonOptions): HTMLButtonElement {
  return createElement('button', {
    textContent: text,
    classNames: ['page__btn', ...classNames],
    attributes: { type: 'button' },
    events: { click: onClick },
  });
}
