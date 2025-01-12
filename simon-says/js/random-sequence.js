import { roundsState } from "./header.js";
import { findButton, activateButton } from "./input-handler.js";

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
  const length = 2 + ((roundsState.roundsCounter - 1) * 2);

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    sequence += characters[randomIndex];
  }
  return sequence;
};


export function showSequence(sequence, gameState) {
  const delay = 500;

  gameState.isInputDisabled = true;

  setTimeout(() => {
    sequence.split('').forEach((char, i) => {
      setTimeout(() => {
        const button = findButton(char);
        activateButton(button);
        if (i === sequence.length - 1) {
          setTimeout(() => {
            gameState.isInputDisabled = false;
          }, delay);
        }
      }, i * delay);
    });

  }, delay);
}
