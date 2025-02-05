import { showScores } from './show-scores.js';
import { getPatternNames, gameFieldBuilder } from './game-field-builder.js';
import { stopTimer, clearTimer } from './timer.js';
import { toggleSolution } from './show-solution.js';
import { resetGame } from './reset-game.js';
import { saveGame } from './save-game.js';
import { continueGame } from './continue-game.js';

export function createElement(options) {
  const { tag = 'div', text = '', parent, classes = [] } = options;
  const element = document.createElement(tag);
  element.textContent = text;

  if (classes.length > 0) {
    element.classList.add(...classes);
  }
  if (parent) {
    parent.append(element);
  }
  return element;
}

export function createPage(gameState) {
  const gameContainer = createElement({
    tag: 'div',
    parent: document.body,
    classes: ['game'],
  });

  const gameTitle = createElement({
    tag: 'h1',
    text: 'Nonograms puzzle',
    parent: gameContainer,
    classes: ['game__title'],
  });

  const settingsContainer = createElement({
    tag: 'div',
    parent: gameContainer,
    classes: ['game__settings'],
  });

  const themeSwitcher = createElement({
    tag: 'img',
    parent: settingsContainer,
    classes: ['game__theme-switch'],
  });
  themeSwitcher.setAttribute('src', 'img/dark-mode.png');
  themeSwitcher.setAttribute('alt', 'theme-switch');

  const difficultyDropdown = createElement({
    tag: 'select',
    parent: settingsContainer,
    classes: ['game__difficulty'],
  });

  const difficultyLevels = ['Easy 5x5', 'Medium 10x10', 'Hard 15x15'];
  difficultyLevels.forEach((text, i) => {
    createElement({
      tag: 'option',
      text,
      parent: difficultyDropdown,
    }).value = ['easy', 'medium', 'hard'][i];
  });

  const templateSelector = createElement({
    tag: 'select',
    parent: settingsContainer,
    classes: ['game__template'],
  });

  const templatesForLvl = getPatternNames(gameState);

  templatesForLvl.forEach((text, i) => {
    createElement({
      tag: 'option',
      text,
      parent: templateSelector,
    }).value = templatesForLvl[i];
  });

  const randomGameButton = createElement({
    tag: 'button',
    text: 'Random Game',
    parent: settingsContainer,
    classes: ['game__btn', 'game__btn-random'],
  });

  const soundSwitcher = createElement({
    tag: 'img',
    parent: settingsContainer,
    classes: ['game__sound-switch'],
  });
  soundSwitcher.setAttribute('src', 'img/light-sound-on.png');
  soundSwitcher.setAttribute('alt', 'sound-switch');

  const timerDisplay = createElement({
    tag: 'div',
    text: '00:00',
    parent: gameContainer,
    classes: ['game__timer'],
  });

  const congratContainer = createElement({
    tag: 'div',
    parent: gameContainer,
    classes: ['game__congrat'],
  });

  gameFieldBuilder(gameState);

  difficultyDropdown.addEventListener('change', (event) => {
    gameState.isFieldEnable = true;
    gameState.isGameStarted = false;
    gameState.timerFinishedTime = 0;
    gameState.gameLevel = event.target.value;
    gameState.isSolutionShown = false;
    gameState.clickedFieldPoints = [];
    const templatesForLvl = getPatternNames(gameState);
    templateSelector.innerHTML = '';
    templatesForLvl.forEach((text, i) => {
      createElement({
        tag: 'option',
        text,
        parent: templateSelector,
      }).value = templatesForLvl[i];
    });

    gameState.patternName = templatesForLvl[0];

    clearTimer(gameState);

    gameFieldBuilder(gameState);
    const congratMessage = document.querySelector('.game__congrat-message');
    if (congratMessage) {
      congratMessage.classList.remove('game__congrat-message--visible');
    }
  });

  templateSelector.addEventListener('change', (event) => {
    gameState.patternName = event.target.value;
    gameState.isFieldEnable = true;
    gameState.isGameStarted = false;
    gameState.isSolutionShown = false;
    gameState.timerFinishedTime = 0;
    gameState.clickedFieldPoints = [];
    clearTimer(gameState);
    gameFieldBuilder(gameState);

    const congratMessage = document.querySelector('.game__congrat-message');
    if (congratMessage) {
      congratMessage.classList.remove('game__congrat-message--visible');
    }
  });

  const controlsContainer = createElement({
    tag: 'div',
    parent: gameContainer,
    classes: ['game__controls'],
  });

  const controlsButtonsConfig = [
    { text: 'Reset Game', classes: ['game__btn-reset'] },
    { text: 'Save Game', classes: ['game__btn-save'] },
    { text: 'Continue Last Game', classes: ['game__btn-continue'] },
    { text: 'Solution', classes: ['game__btn--solution'] },
  ];
  const controlsButtons = [];
  controlsButtonsConfig.forEach(({ text, classes }) => {
    const controlsButton = createElement({
      tag: 'button',
      text,
      parent: controlsContainer,
      classes: ['game__btn', ...classes],
    });
    controlsButtons.push(controlsButton);
  });

  controlsButtons[0].addEventListener('click', () => {
    resetGame(gameState);
  });

  controlsButtons[1].addEventListener('click', () => {
    if (!gameState.isSolutionShown) {
      saveGame(gameState);
    }
  });

  controlsButtons[2].addEventListener('click', () => {
    continueGame(gameState);
  });

  controlsButtons[3].addEventListener('click', () => {
    toggleSolution(gameState);
  });

  const highScoresContainer = createElement({
    tag: 'div',
    parent: gameContainer,
    classes: ['game__high-scores'],
  });

  const highScoresTitle = createElement({
    tag: 'h2',
    text: 'High Scores:',
    parent: highScoresContainer,
    classes: ['game__high-scores-title'],
  });

  const highScoresHeader = createElement({
    tag: 'div',
    parent: highScoresContainer,
    classes: ['game__high-scores-header'],
  });

  const highScoresHeaderConfig = [
    { text: 'Puzzle' },
    { text: 'Difficulty' },
    { text: 'Time' },
  ];
  const highScoresHeaderItems = [];
  highScoresHeaderConfig.forEach(({ text }) => {
    const highScoresHeaderItem = createElement({
      tag: 'div',
      text,
      parent: highScoresHeader,
      classes: ['game__high-scores-header-item'],
    });
    highScoresHeaderItems.push(highScoresHeaderItem);
  });

  const toggleScoresButton = createElement({
    tag: 'button',
    text: 'Show Scores',
    parent: highScoresContainer,
    classes: ['game__high-scores-toggle'],
  });

  const highScoresBody = createElement({
    tag: 'div',
    parent: highScoresContainer,
    classes: ['game__high-scores-body', 'hidden'],
  });

  showScores();
}

export function createHighScoresRow() {
  const gameHighScoresBody = document.querySelector('.game__high-scores-body');
  gameHighScoresBody.replaceChildren();

  const highScores = JSON.parse(localStorage.getItem('highScores')) || [];
  highScores.forEach((item) => {
    const highScoresRow = createElement({
      tag: 'div',
      parent: gameHighScoresBody,
      classes: ['game__high-scores-row'],
    });
    const highScoresRowConfig = [
      { text: item.patternName },
      { text: item.gameLevel },
      { text: item.timerFinishedTime },
    ];

    const highScoresRowItems = [];
    highScoresRowConfig.forEach(({ text }) => {
      const highScoresRowItem = createElement({
        tag: 'div',
        text,
        parent: highScoresRow,
        classes: ['game__high-scores-row-item'],
      });
      highScoresRowItems.push(highScoresRowItem);
    });
  });
}
