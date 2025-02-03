import { stopTimer } from './timer.js';
import { gameFieldBuilder } from "./game-field-builder.js";

export function resetGame(gameState) {
  stopTimer(gameState);
  gameFieldBuilder(gameState);
  gameState.isGameStarted = false;
  gameState.isFieldEnable = true;
}