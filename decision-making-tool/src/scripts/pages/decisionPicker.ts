import { renderPage } from '../utils/render-page';
import { createElement } from '../utils/create-element';
import { createButton } from '../utils/create-button';

export function renderDecisionPicker(): void {
  const buttonContainer = createElement('div', {
    classNames: ['page2__btn-container'],
  });

  const backButton = createButton({
    text: 'Back',
    classNames: ['btn-back'],
    onClick: () => (window.location.hash = '#list-options'),
  });

  let isSoundOn = true;
  const soundButton = createButton({
    text: 'Sound: On',
    classNames: ['btn-sound'],
    onClick: () => {
      isSoundOn = !isSoundOn;
      soundButton.textContent = isSoundOn ? 'Sound: On' : 'Sound: Off';
    },
  });

  const durationContainer = createElement('div', {
    classNames: ['duration-container'],
  });

  const durationLabel = createElement('label', {
    textContent: 'Duration:',
    classNames: ['label-duration'],
  });

  const durationInput = createElement('input', {
    classNames: ['input-duration'],
    attributes: { type: 'number', min: '5', max: '30', value: '5' },
  });

  durationContainer.appendChild(durationLabel);
  durationContainer.appendChild(durationInput);

  const pickButton = createButton({
    text: 'Start picking',
    classNames: ['btn-pick'],
    onClick: () => console.log('Picking started'),
  });

  buttonContainer.append(
    backButton,
    soundButton,
    durationContainer,
    pickButton,
  );

  const wheel = createElement('canvas', { classNames: ['page__wheel'] });

  renderPage('Decision Making Tool', [buttonContainer, wheel]);
}
