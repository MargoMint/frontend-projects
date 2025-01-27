import { showScores } from './show-scores.js';
import { getPatternNames, gameFieldBuilder } from './game-field-builder.js';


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

  /* const congratContainer = createElement({
    tag: 'div',
    parent: gameContainer,
    classes: ['game__congrat'],
  });

  const congratMessage = createElement({
    tag: 'p',
    text: 'You have solved the nonogram in ## seconds!',
    parent: congratContainer,
    classes: ['game__congrat-message'],
  }); */


  const timerDisplay = createElement({
    tag: 'div',
    text: '00:00',
    parent: gameContainer,
    classes: ['game__timer'],
  });

  gameFieldBuilder(gameState);

  difficultyDropdown.addEventListener('change', (event) => {
    gameState.gameLevel = event.target.value;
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
    gameFieldBuilder(gameState);
  });

  templateSelector.addEventListener('change', (event) => {
    gameState.patternName = event.target.value;
    
    gameFieldBuilder(gameState);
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

  createHighScoresRow('Example 1', 'Easy', '04:32');
  showScores();
}

function createHighScoresRow(puzzleName, difficulty, time) {
  const highScoresRow = createElement({
    tag: 'div',
    parent: document.querySelector('.game__high-scores-body'),
    classes: ['game__high-scores-row'],
  });
  
  const highScoresRowConfig = [
    { text: puzzleName },
    { text: difficulty },
    { text: time },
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
}
