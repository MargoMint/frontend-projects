import { prepareForNextRound } from './utils.js';
import { createRandomSequence, showSequence } from "./random-sequence.js";

export function startNextRound(gameState, separatorOutput, newGameBtn, repeatBtn, nextBtn, onRoundStart) {
  console.log(`test 0000000 ${JSON.stringify(gameState, null, 2)}`);
  gameState.attempts = 0;
  gameState.isRepeatUsed = false;

  if (typeof(onRoundStart) === 'function') {
    onRoundStart();
  }
  prepareForNextRound(separatorOutput, gameState);


  console.log(`TEST level ${gameState.gameLevel}`);

  gameState.currentSequence = createRandomSequence(gameState);
  console.log(`TEST 1111 ${gameState.currentSequence}`);
  showSequence(gameState, newGameBtn, repeatBtn);

  gameState.isRoundStarted = true;


  repeatBtn.classList.remove('hidden');
  nextBtn.classList.add('hidden');
}