import { createElement } from "./utils.js";

export function createMain() {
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
  const managementButtons = [
    {text: 'Start', classes: ['management__button-main']},
    {text: 'Repeat the sequence', classes: ['hidden']},
    {text: 'New game', classes: ['hidden']},
  ];
  managementButtons.forEach(({text, classes}) => {
    createElement({
      tag: 'button',
      text,
      parent: managementButtonsContainer,
      classes: ['btn', 'management__button', ...classes],
    });
  });

  return main;
}