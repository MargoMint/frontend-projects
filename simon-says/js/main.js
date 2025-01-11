import { createElement } from "./utils.js";
import { createHeader, roundsState } from "./header.js";
import { createRandomSequence, showSequence } from "./random-sequence.js";
import { setupInputHandlers } from './input-handler.js';

export let isGameStarted = false;
let currentSequence = '';

export function createMain({ onGameStart }) {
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
    'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p',
    'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 
    'x', 'c', 'v', 'b', 'n', 'm',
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

  setupInputHandlers(keyboardNumbersBtn, keyboardLettersBtn);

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
    {text: 'Start', classes: ['management__button-main']},
    {text: 'Repeat the sequence', classes: ['hidden']},
    {text: 'New game', classes: ['hidden']},
  ];
  const managementButtons = [];
  managementButtonsConfig.forEach(({text, classes}) => {
    const managementButton = createElement({
      tag: 'button',
      text,
      parent: managementButtonsContainer,
      classes: ['btn', 'management__button', ...classes],
    });
    managementButtons.push(managementButton);
  });

  managementButtons[0].addEventListener('click', () => {
    if (isGameStarted) return;

    isGameStarted = true;

    const activeBtn = document.querySelector('.header__button--active');
    const level = activeBtn.textContent;
    currentSequence = createRandomSequence(level);
    console.log(currentSequence);

    showSequence(currentSequence);
    
    const difficultyBtns = document.querySelectorAll('.header__button');
    difficultyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isGameStarted) return;
        difficultyBtns.forEach((button) => button.classList.remove('header__button--active'));
        btn.classList.add('header__button--active');
      });
    });

    managementButtons[0].classList.add('hidden');
    managementButtons[1].classList.remove('hidden');
    managementButtons[2].classList.remove('hidden');

    if (typeof(onGameStart) === 'function') {
      onGameStart();
    }
  });

  return main;
}