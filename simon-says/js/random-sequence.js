import { findButton, activateButton } from "./input-handler.js";
import { getAllowChartersByLevel } from "./utils.js";

export function createRandomSequence(level, gameState) {
  let characters = getAllowChartersByLevel(level);

  let sequence = '';
  const length = 2 + ((gameState.roundsCounter - 1) * 2);

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    sequence += characters[randomIndex];
  }
  return sequence;
};


export function showSequence(sequence, gameState, newGameBtn, repeatBtn) {
  const delay = 500;

  gameState.isInputDisabled = true;

  newGameBtn.style.backgroundColor = 'gray';
  newGameBtn.disabled = true;

  repeatBtn.style.backgroundColor = 'gray';
  repeatBtn.disabled = true;

  setTimeout(() => {
    sequence.split('').forEach((char, i) => {
      setTimeout(() => {
        const button = findButton(char);
        activateButton(button);
        if (i === sequence.length - 1) {
          setTimeout(() => {
            gameState.isInputDisabled = false;

            newGameBtn.style.backgroundColor = 'transparent';
            newGameBtn.disabled = false;

            if(!gameState.isRepeatUsed) {
              repeatBtn.style.backgroundColor = 'transparent';
              repeatBtn.disabled = false;
            }
          }, delay);
        }
      }, i * delay);
    });

  }, delay);
}
