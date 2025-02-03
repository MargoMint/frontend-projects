import { gameFieldBuilder } from "./game-field-builder.js";
import { updateTimer } from "./timer.js";

export function continueGame(gameState) {
  const savedGame = localStorage.getItem('gameState');

  let obj = JSON.parse(savedGame);
  
  if (savedGame) {
    gameState.clickedFieldPoints = [...obj.clickedFieldPoints];
    gameState.isGameStarted = obj.isGameStarted;
    gameState.isFieldEnable = obj.isFieldEnable;
    gameState.isSolutionShown = obj.isSolutionShown;
    gameState.timerFinishedTime = obj.timerFinishedTime;
    gameState.isSoundOn = obj.isSoundOn;
    gameState.patternName = obj.patternName;
    gameState.gameLevel = obj.gameLevel;

    if (!gameState.timer) {
      gameState.timer = obj.timer;
    }
  }

  updateTimer(gameState);
  
  gameFieldBuilder(gameState);
}