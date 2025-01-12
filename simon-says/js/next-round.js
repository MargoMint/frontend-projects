import { prepareForNextRound } from './utils.js';
import { createRandomSequence, showSequence } from "./random-sequence.js";

export function startNextRound(gameState, separatorOutput, newGameBtn, repeatBtn, nextBtn, level, onRoundStart) {
  gameState.attempts = 0;
  gameState.isRepeatUsed = false;

  if (typeof(onRoundStart) === 'function') {
    onRoundStart();
  }
  prepareForNextRound(separatorOutput, gameState);

  gameState.currentSequence = createRandomSequence(level, gameState);
  showSequence(gameState, newGameBtn, repeatBtn);

  gameState.isRoundStarted = true;


  repeatBtn.classList.remove('hidden');
  nextBtn.classList.add('hidden');
}