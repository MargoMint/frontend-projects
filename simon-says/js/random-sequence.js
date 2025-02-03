import { findButton, activateButton } from './input-handler.js';
import { getAllowChartersByLevel } from './utils.js';

export function createRandomSequence(gameState) {
  let characters = getAllowChartersByLevel(gameState.gameLevel);

  let sequence = '';
  const length = 2 + (gameState.roundsCounter - 1) * 2;

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    sequence += characters[randomIndex];
  }

  console.log(`Sequence: ${sequence}`);

  return sequence;
}

export function showSequence(gameState, newGameBtn, repeatBtn) {
  const delay = 750;

  gameState.isInputDisabled = true;
  gameState.isShowSequenceActive = true;

  newGameBtn.style.backgroundColor = 'gray';
  newGameBtn.disabled = true;

  repeatBtn.style.backgroundColor = 'gray';
  repeatBtn.disabled = true;

  setTimeout(() => {
    gameState.currentSequence.split('').forEach((char, i) => {
      setTimeout(() => {
        const button = findButton(char);
        activateButton(button);
        if (i === gameState.currentSequence.length - 1) {
          setTimeout(() => {
            gameState.isInputDisabled = false;
            gameState.isShowSequenceActive = false;

            newGameBtn.style.backgroundColor = 'transparent';
            newGameBtn.disabled = false;

            if (!gameState.isRepeatUsed) {
              repeatBtn.style.backgroundColor = 'transparent';
              repeatBtn.disabled = false;
            }
          }, delay);
        }
      }, i * delay);
    });
  }, delay);
}
