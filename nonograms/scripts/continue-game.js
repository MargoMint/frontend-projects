import { gameFieldBuilder } from './game-field-builder.js';
import { updateTimer, clearTimer } from './timer.js';
import { createElement } from './page-builder.js';
import { getPatternNames } from './game-field-builder.js';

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

  const difficultyDropdown = document.querySelector('.game__difficulty');
  difficultyDropdown.innerHTML = '';
  const difficultyLevels = ['Easy 5x5', 'Medium 10x10', 'Hard 15x15'];
  difficultyLevels.forEach((text, i) => {
    createElement({
      tag: 'option',
      text,
      parent: difficultyDropdown,
    }).value = ['easy', 'medium', 'hard'][i];
  });
  difficultyDropdown.value = gameState.gameLevel;
  const templatesForLvl = getPatternNames(gameState);

  const templateSelector = document.querySelector('.game__template');
  templateSelector.innerHTML = '';
  templatesForLvl.forEach((text, i) => {
    createElement({
      tag: 'option',
      text,
      parent: templateSelector,
    }).value = templatesForLvl[i];
  });
  templateSelector.value = gameState.patternName;

  clearTimer(gameState);

  updateTimer(gameState);

  gameFieldBuilder(gameState);
}
