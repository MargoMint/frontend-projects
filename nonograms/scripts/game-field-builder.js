import { createElement } from './page-builder.js';
import { handleClick } from './game-field-handler.js';
import { clickSound } from './sound-effects.js';
import { updateTimer } from './timer.js';

export function getAllPattern() {
  const allPatterns = {
    easy: {
      castle: [
        [1, 0, 1, 0, 1],
        [1, 1, 1, 1, 1],
        [0, 1, 1, 1, 0],
        [0, 1, 0, 1, 0],
        [0, 1, 1, 1, 0],
      ],
      camel: [
        [0, 0, 0, 1, 1],
        [1, 1, 0, 1, 0],
        [1, 1, 1, 1, 0],
        [1, 0, 1, 0, 0],
        [1, 0, 1, 0, 0],
      ],
      lodge: [
        [0, 0, 1, 0, 0],
        [0, 1, 1, 1, 0],
        [1, 1, 1, 1, 1],
        [0, 1, 0, 1, 0],
        [0, 1, 0, 1, 0],
      ],
      flower: [
        [0, 1, 1, 1, 0],
        [1, 1, 0, 1, 1],
        [1, 0, 1, 0, 1],
        [1, 1, 0, 1, 1],
        [0, 1, 1, 1, 0],
      ],
      skull: [
        [0, 1, 1, 1, 0],
        [1, 1, 1, 1, 1],
        [1, 0, 1, 0, 1],
        [1, 1, 1, 1, 1],
        [0, 1, 0, 1, 0],
      ],
    },
    medium: {
      leaf: [
        [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
        [0, 0, 1, 1, 0, 1, 0, 1, 1, 0],
        [0, 1, 0, 1, 0, 1, 1, 0, 1, 0],
        [0, 1, 0, 1, 0, 1, 1, 1, 1, 0],
        [0, 1, 0, 1, 1, 0, 0, 0, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
        [0, 1, 0, 1, 1, 1, 1, 0, 0, 0],
        [1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      ],
      mouse: [
        [0, 0, 1, 1, 0, 0, 0, 1, 1, 0],
        [0, 1, 0, 0, 1, 0, 1, 0, 0, 1],
        [0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
        [0, 0, 1, 1, 0, 1, 0, 1, 1, 0],
        [0, 0, 0, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 1, 1, 1, 0, 1, 1, 1, 0],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      ],
      cherries: [
        [0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 1, 0, 0],
        [0, 1, 0, 1, 0, 1, 1, 0, 1, 0],
        [1, 1, 1, 0, 0, 1, 0, 1, 1, 1],
        [0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 0, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 0, 1, 1, 1],
        [0, 1, 1, 1, 0, 1, 0, 1, 0, 1],
        [0, 1, 1, 1, 1, 1, 0, 1, 1, 1],
        [0, 0, 1, 1, 1, 0, 1, 1, 1, 0],
      ],
      tv: [
        [0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
        [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 1, 1, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      ],
      snail: [
        [0, 0, 1, 1, 1, 1, 0, 0, 0, 0],
        [0, 1, 1, 0, 1, 1, 1, 0, 0, 0],
        [1, 1, 1, 1, 0, 1, 1, 1, 0, 0],
        [1, 1, 1, 1, 1, 0, 1, 1, 0, 0],
        [1, 0, 1, 1, 1, 0, 1, 1, 0, 0],
        [1, 1, 1, 1, 0, 1, 1, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
        [1, 1, 1, 1, 1, 1, 0, 0, 0, 1],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      ],
    },
    hard: {
      moose: [
        [1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],
        [1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1],
        [0, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1],
        [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0],
        [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
        [0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1],
        [0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
      ],
      vase: [
        [1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
        [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 0],
        [1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1],
        [1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0],
        [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1],
        [1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      ],
      church: [
        [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
        [1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1],
        [1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
        [1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 1],
        [1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1],
        [1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1],
        [1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      ],
      clock: [
        [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0],
        [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
        [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1],
        [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0],
        [0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0],
        [0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 0],
        [0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0],
        [0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0],
      ],
      turtle: [
        [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 1],
        [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0],
        [0, 0, 1, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0],
        [1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
        [1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0],
        [1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0],
        [1, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
      ],
    },
  };
  return allPatterns;
}

export function getPatternNames(gameState) {
  const lvlPatterns = getAllPattern();
  return Object.keys(lvlPatterns[gameState.gameLevel]);
}

export function getPatternArr(gameState) {
  const lvlPattern = getAllPattern();
  return lvlPattern[gameState.gameLevel][gameState.patternName];
}

export function gameFieldBuilder(gameState) {
  let gameField = document.querySelector('.game__field');
  const lvlPatterns = getPatternArr(gameState);
  const patternLength = lvlPatterns.length;

  if (!gameField) {
    gameField = createElement({
      tag: 'div',
      parent: document.querySelector('.game'),
      classes: ['game__field'],
    });
  } else {
    gameField.className = '';
    gameField.classList.add(
      'game__field',
      'game__field_' + gameState.gameLevel
    );

    while (gameField.firstChild) {
      gameField.removeChild(gameField.firstChild);
    }
  }

  if (gameState.clickedFieldPoints.length !== patternLength) {
    gameState.clickedFieldPoints = Array.from(
      { length: lvlPatterns.length },
      () => Array(lvlPatterns[0].length).fill(0)
    );
  }

  const emptyCorner = createElement({
    tag: 'div',
    parent: gameField,
    classes: ['game__field-empty-corner'],
  });

  const { topHints, leftHints } = fillGameHint(gameState);

  for (let x = 0; x < patternLength; x++) {
    const gameHintTop = createElement({
      tag: 'div',
      text: topHints[x].join('\n'),
      parent: gameField,
      classes: ['game__hint', 'game__hint-top'],
    });
  }

  for (let x = 0; x < patternLength; x++) {
    for (let y = 0; y < patternLength; y++) {
      if (x === 0) {
        const gameHintLeft = createElement({
          tag: 'div',
          text: leftHints[y].join(' '),
          parent: gameField,
          classes: ['game__hint', 'game__hint-left'],
        });
        for (let i = 0; i < patternLength; i++) {
          const gameCell = createElement({
            tag: 'div',
            parent: gameField,
            classes: ['game__cell', 'game__cell_' + gameState.gameLevel],
          });

          if ((i + 1) % 5 === 0) {
            gameCell.style.borderRight = '1.5px solid #1a1a1a';
          }
          if ((y + 1) % 5 === 0) {
            gameCell.style.borderBottom = '1.5px solid #1a1a1a';
          }

          gameCell.addEventListener('click', (cell) => {
            clickSound(gameState);
            if (gameState.isFieldEnable) {
              if (gameCell.classList.contains('game__cell--cross')) {
                gameCell.classList.remove('game__cell--cross');
                cell.target.classList.toggle('game__cell--active');
              } else {
                cell.target.classList.toggle('game__cell--active');
              }
            }
            handleClick(gameState, x, y, i);
          });

          gameCell.addEventListener('contextmenu', (event) => {
            clickSound(gameState);
            event.preventDefault();

            if (!gameState.isGameStarted && gameState.isFieldEnable) {
              gameState.isGameStarted = true;
              updateTimer(gameState);
            }

            if (gameState.isFieldEnable) {
              if (gameCell.classList.contains('game__cell--active')) {
                gameCell.classList.remove('game__cell--active');
                gameCell.classList.add('game__cell--cross');
              } else {
                gameCell.classList.toggle('game__cell--cross');
              }
  
              if (gameState.clickedFieldPoints[y][i] === 2) {
                gameState.clickedFieldPoints[y][i] = 0;
              } else {
                gameState.clickedFieldPoints[y][i] = 2;
              }
            }
          });

          if (lvlPatterns[y][i] === 1 && gameState.isSolutionShown) {
            gameCell.classList.add('game__cell--active');
          }

          if (
            gameState.clickedFieldPoints &&
            gameState.clickedFieldPoints[y][i] === 1
          ) {
            gameCell.classList.add('game__cell--active');
          }

          if (
            gameState.clickedFieldPoints &&
            gameState.clickedFieldPoints[y][i] === 2
          ) {
            gameCell.classList.add('game__cell--cross');
          }
        }
      }
    }
  }
  fillGameHint(gameState);
}

function fillGameHint(gameState) {
  const patternArr = getPatternArr(gameState);
  const patternArrLength = patternArr.length;

  const topHints = Array.from({ length: patternArrLength }, () => []);
  const leftHints = [];

  for (let x = 0; x < patternArrLength; x++) {
    let counter = 0;
    const rowHints = [];
    for (let y = 0; y < patternArrLength; y++) {
      if (patternArr[x][y] === 1) {
        counter++;
      } else if (counter > 0) {
        rowHints.push(counter);
        counter = 0;
      }
    }
    if (counter > 0) {
      rowHints.push(counter);
    }
    leftHints.push(rowHints);
  }

  for (let y = 0; y < patternArrLength; y++) {
    let counter = 0;
    for (let x = 0; x < patternArrLength; x++) {
      if (patternArr[x][y] === 1) {
        counter++;
      } else if (counter > 0) {
        topHints[y].push(counter);
        counter = 0;
      }
    }
    if (counter > 0) {
      topHints[y].push(counter);
    }
  }

  return { topHints, leftHints };
}
