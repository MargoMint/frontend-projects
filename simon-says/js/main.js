import { createElement } from './utils.js';
import { setupGameController } from './game-controller.js';

export let gameState = {
  isGameStarted: false,
  isRoundStarted: false,
  isRepeatUsed: false,
  attempts: 0,
  userInput: '',
  isInputDisabled: false,
  roundsCounter: 0,
  currentSequence: '',
  isControllerInitialized: false,
  isShowSequenceActive: false,
  gameLevel: 'Easy',
};

export function createMain({ header, onRoundStart }) {
  const main = createElement({
    tag: 'main',
    parent: document.body,
    classes: ['main'],
  });
  const container = createElement({
    tag: 'div',
    parent: main,
    classes: ['container'],
  });
  const separator = createElement({
    tag: 'div',
    parent: container,
    classes: ['separator'],
  });
  const separatorOutput = createElement({
    tag: 'span',
    parent: separator,
    classes: ['separator__output'],
  });

  const keyboard = createElement({
    tag: 'section',
    parent: container,
    classes: ['keyboard'],
  });
  const keyboardNumbers = createElement({
    tag: 'div',
    parent: keyboard,
    classes: ['keyboard__numbers'],
  });
  const keyboardNumbersBtn = [];
  for (let i = 0; i <= 9; i++) {
    const button = createElement({
      tag: 'button',
      text: i.toString(),
      parent: keyboardNumbers,
      classes: ['btn', 'keyboard__numbers-button'],
    });
    keyboardNumbersBtn.push(button);
  }
  const keyboardLetters = createElement({
    tag: 'div',
    parent: keyboard,
    classes: ['keyboard__letters', 'hidden'],
  });
  const keyboardLettersBtn = [];
  const letters = [
    'q',
    'w',
    'e',
    'r',
    't',
    'y',
    'u',
    'i',
    'o',
    'p',
    'a',
    's',
    'd',
    'f',
    'g',
    'h',
    'j',
    'k',
    'l',
    'z',
    'x',
    'c',
    'v',
    'b',
    'n',
    'm',
  ];
  letters.forEach((letter) => {
    const button = createElement({
      tag: 'button',
      text: letter,
      parent: keyboardLetters,
      classes: ['btn', 'keyboard__letters-button'],
    });
    keyboardLettersBtn.push(button);
  });

  const managementSection = createElement({
    tag: 'section',
    parent: container,
    classes: ['management'],
  });
  const managementButtonsContainer = createElement({
    tag: 'div',
    parent: managementSection,
    classes: ['management__buttons'],
  });
  const managementButtonsConfig = [
    { text: 'Start', classes: ['management__button-main'] },
    { text: 'Repeat the sequence', classes: ['hidden'] },
    { text: 'Next', classes: ['hidden'] },
    { text: 'New game', classes: ['hidden'] },
  ];
  const managementButtons = [];
  managementButtonsConfig.forEach(({ text, classes }) => {
    const managementButton = createElement({
      tag: 'button',
      text,
      parent: managementButtonsContainer,
      classes: ['btn', 'management__button', ...classes],
    });
    managementButtons.push(managementButton);
  });

  managementButtons[0].addEventListener('click', () => {
    if (gameState.isGameStarted) return;

    gameState.isGameStarted = true;

    managementButtons[0].classList.add('hidden');
    managementButtons[1].classList.remove('hidden');
    managementButtons[3].classList.remove('hidden');

    document.querySelectorAll('.header__button').forEach((btn) => {
      if (!btn.classList.contains('header__button--active')) {
        btn.style.backgroundColor = 'gray';
      }
    });

    if (typeof onRoundStart === 'function') {
      onRoundStart();
    }

    setupGameController({
      separatorOutput: separatorOutput,
      keyboardNumbersBtn: keyboardNumbersBtn,
      keyboardLettersBtn: keyboardLettersBtn,
      gameState,
      startBtn: managementButtons[0],
      repeatBtn: managementButtons[1],
      nextBtn: managementButtons[2],
      newGameBtn: managementButtons[3],
      header,
      onRoundStart,
    });
  });

  return main;
}
