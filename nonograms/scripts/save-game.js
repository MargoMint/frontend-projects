import { timerValueForLocalStorage } from './timer.js';

export function saveGame(gameState) {
  timerValueForLocalStorage(gameState);

  localStorage.setItem('gameState', JSON.stringify(gameState));
}
