import { clearTimer } from './timer.js';
import { gameFieldBuilder } from './game-field-builder.js';

export function resetGame(gameState) {
  gameState.isGameStarted = false;
  gameState.timerFinishedTime = 0;

  clearTimer(gameState);
  gameState.clickedFieldPoints = [];

  const congratMessage = document.querySelector('.game__congrat-message');
  if (congratMessage) {
    congratMessage.classList.remove('game__congrat-message--visible');
  }

  gameState.isFieldEnable = true;
  gameState.isSolutionShown = false;
  gameFieldBuilder(gameState);
}
