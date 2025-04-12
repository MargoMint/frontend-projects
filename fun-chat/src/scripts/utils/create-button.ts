import createElement from './create-element';

type ButtonOptions = {
  text: string;
  classNames: string[];
  id: string;
  onClick: () => void;
};

export default function createButton({
  text,
  classNames = [],
  onClick,
  id,
}: ButtonOptions): HTMLButtonElement {
  return createElement('button', {
    textContent: text,
    classNames: ['page__btn', ...classNames],
    attributes: { type: 'button', id },
    events: { click: onClick },
  });
}
