import { getAllPattern, gameFieldBuilder } from './game-field-builder.js';
import { createElement } from './page-builder.js';
import { clearTimer } from './timer.js';

export function randomGame(gameState) {
  const randomGameButton = document.querySelector('.game__btn-random');
  const allPatterns = getAllPattern();

  randomGameButton.addEventListener('click', () => {
    const levels = Object.keys(allPatterns);
    const randomNumberOfLevel = Math.floor(Math.random() * levels.length);
    const randomLevel = levels[randomNumberOfLevel];

    const patterns = Object.keys(allPatterns[randomLevel]);
    const randomNumberOfPattern = Math.floor(Math.random() * patterns.length);
    const randomPattern = patterns[randomNumberOfPattern];

    gameState.gameLevel = randomLevel;
    gameState.patternName = randomPattern;

    let difficultyDropdown = document.querySelector('.game__difficulty');
    let templateSelector = document.querySelector('.game__template');

    const templatesForLvl = Object.keys(allPatterns[gameState.gameLevel]);
    templateSelector.innerHTML = '';
    templatesForLvl.forEach((pattern) => {
      createElement({
        tag: 'option',
        text: pattern,
        parent: templateSelector,
      }).value = pattern;
    });

    difficultyDropdown.value = gameState.gameLevel;
    templateSelector.value = gameState.patternName;
    gameState.isGameStarted = false;
    gameState.clickedFieldPoints = [];
    clearTimer(gameState);
    gameFieldBuilder(gameState);
  });
}
