import { createElement } from "./utils.js";
import { roundsState, createHeader } from "./header.js";

const levels = {
  Easy: '0123456789',
  Medium: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
  Hard: '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
}

export function createRandomSequence(level) {
  let characters = '';

  if (level === 'Easy') {
    characters = '0123456789';
  } else if (level === 'Medium') {
    characters = 'abcdefghijklmnopqrstuvwxyz';
  } else if (level === 'Hard') {
    characters = '0123456789abcdefghijklmnopqrstuvwxyz';
  }

  let sequence = '';
  const length = 2 + (roundsState.roundsCounter * 2);

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    sequence += characters[randomIndex];
  }
  return sequence;
};


export function showSequence(sequence) {
  const delay = 500;

  setTimeout(() => {
    sequence.split('').forEach((char, i) => {
      setTimeout(() => {
        const button = Array.from(document.querySelectorAll('.keyboard__numbers-button, .keyboard__letters-button'))
        .find((btn) => btn.textContent === char);
        if (button) {
          button.classList.add('keyboard__button--active');
          setTimeout(() => {
            button.classList.remove('keyboard__button--active');
          }, delay);
        }
      }, i * delay);
    });
  }, delay);
}
