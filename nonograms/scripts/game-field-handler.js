import { getPatternArr }  from "./game-field-builder.js";
import { createElement } from "./page-builder.js";
import { createTimer, stopTimer } from "./timer.js";
import { winSound } from "./sound-effects.js";

export function handleClick(gameState, x, y) {
  let currentPattern = getPatternArr(gameState);
  const length = gameState.clickedFieldPoints.length;

  console.log(`currentPattern ${currentPattern}`);
  console.log(`gameState.clickedFieldPoints ${gameState.clickedFieldPoints}`);

  if (!gameState.isGameStarted && gameState.isFieldEnable) {
    gameState.isGameStarted = true;
    createTimer(gameState);
  }


  if (x >= 0 && y >= 0 && x < length && y < length) {
      if (gameState.clickedFieldPoints[x][y] === 0) {
        gameState.clickedFieldPoints[x][y] = 1;
      } else {
        gameState.clickedFieldPoints[x][y] = 0;
      }
  }

  const rotatedClickedFieldPoints = rotateMatrixRight(gameState.clickedFieldPoints);
  if (arraysAreEqual(rotatedClickedFieldPoints, currentPattern)) {
    gameState.isGameStarted = false;
    gameState.isFieldEnable = false;

    stopTimer(gameState);

    showCongratMessage(gameState);
  }
}

function arraysAreEqual(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i].length !== arr2[i].length) return false;
    for (let j = 0; j < arr1[i].length; j++) {
      if (arr1[i][j] !== arr2[i][j]) return false;
    }
  }
  return true;
}

function rotateMatrixRight(matrix) {
  const rows = matrix.length;
  const cols = matrix.length;
  const rotated = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      rotated[x][rows - 1 - y] = matrix[y][x];
    }
  }
  return rotated;
}

export function showCongratMessage(gameState) {
  winSound(gameState);

  const congratMessage = createElement({
    tag: 'p',
    text: `You have solved the nonogram in ${gameState.timerFinishedTime} seconds!`,
    parent: document.querySelector('.game__congrat'),
    classes: ['game__congrat-message'],
  });

  requestAnimationFrame(() => {
    congratMessage.classList.add('game__congrat-message--visible');
  });
  setTimeout(() => {
    congratMessage.classList.remove('game__congrat-message--visible');
  }, 5000);
  setTimeout(() => {
    congratMessage.remove();
  }, 5500);
}