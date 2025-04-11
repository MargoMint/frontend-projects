import renderPage from '../utils/render-page';
import createElement from '../utils/create-element';
import createButton from '../utils/button-manager';
import createWheel from '../utils/wheel';
import { loadOptionsState } from '../utils/option-manager';
import {
  getSoundState,
  setSoundState,
  playSound,
} from '../utils/sound-manager';
import { disableButtons, enableButtons } from '../utils/button-manager';

export default function renderDecisionPicker(): void {
  const state = loadOptionsState();
  if (!state) return;
  const options = state.options.filter((opt) => opt.title && opt.weight > 0);

  if (options.length < 2) window.location.hash = '#/';

  const buttonContainer = createElement('div', {
    classNames: ['page2__btn-container'],
  });

  const backButton = createButton({
    text: 'Back',
    classNames: ['btn-back'],
    onClick: () => (window.location.hash = '#/'),
  });

  let isSoundOn = getSoundState();
  const soundButton = createButton({
    text: isSoundOn ? 'Sound: On' : 'Sound: Off',
    classNames: ['btn-sound'],
    onClick: () => {
      isSoundOn = !isSoundOn;
      setSoundState(isSoundOn);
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
    attributes: {
      type: 'number',
      min: '5',
      max: '30',
      value: '5',
      required: 'required',
    },
  });

  durationContainer.appendChild(durationLabel);
  durationContainer.appendChild(durationInput);

  const pickButton = createButton({
    text: 'Start picking',
    classNames: ['btn-pick'],
    onClick: () => {
      const duration = parseInt(durationInput.value, 10);
      if (duration >= 5 && duration <= 30) {
        const spinDuration = Number(durationInput.value);
        disableButtons([backButton, pickButton, soundButton, durationInput]);
        durationContainer.classList.add('disabled');
        durationLabel.classList.add('disabled');
        spinWheel(spinDuration);
      }
      if (!durationInput.checkValidity()) {
        durationInput.reportValidity();
      }
    },
  });

  const pickedOption = createElement('p', {
    textContent: 'PRESS START BUTTON',
    classNames: ['picked-option'],
  });

  buttonContainer.append(
    backButton,
    soundButton,
    durationContainer,
    pickButton,
  );

  const wheel = createElement('canvas', { classNames: ['page__wheel'] });
  wheel.width = 500;
  wheel.height = 500;

  const { spinWheel } = createWheel({
    canvas: wheel,
    options,
    duration: Number(durationInput.value),
    onSpinEnd: (option) => {
      pickedOption.textContent = option.title;
      playSound();
      setTimeout(() => pickedOption.classList.add('highlight'), 0);
      enableButtons([backButton, pickButton, soundButton, durationInput]);
      durationContainer.classList.remove('disabled');
      durationLabel.classList.remove('disabled');
    },
    onUpdate: (optionTitle) => {
      pickedOption.textContent = optionTitle;
      pickedOption.classList.remove('highlight');
    },
  });

  renderPage('Decision Making Tool', [buttonContainer, pickedOption, wheel]);
}
