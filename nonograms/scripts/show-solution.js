import { stopTimer } from './timer.js';
import { gameFieldBuilder } from './game-field-builder.js';

export function toggleSolution(gameState) {
  if (gameState.isSolutionShown) {
    gameState.isSolutionShown = false;
    stopTimer(gameState);
    gameFieldBuilder(gameState);
    gameState.isFieldEnable = true;
  } else {
    gameState.isSolutionShown = true;
    stopTimer(gameState);
    gameFieldBuilder(gameState);
    gameState.isGameStarted = false;
    gameState.isFieldEnable = false;
  }
}
