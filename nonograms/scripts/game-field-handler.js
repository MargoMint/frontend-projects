import { getPatternArr }  from "./game-field-builder.js";
import { createElement, createHighScoresRow } from "./page-builder.js";
import { updateTimer, stopTimer } from "./timer.js";
import { winSound } from "./sound-effects.js";
import { saveHighScore } from "./save-high-score.js";

export function handleClick(gameState, x, y, i) {
  let currentPattern = getPatternArr(gameState);
  const length = gameState.clickedFieldPoints.length;

  if (!gameState.isGameStarted && gameState.isFieldEnable) {
    gameState.isGameStarted = true;
    updateTimer(gameState);
  }

  if (x >= 0 && y >= 0 && x < length && y < length) {
    if (gameState.clickedFieldPoints[y][i] === 0 || gameState.clickedFieldPoints[y][i] === 2) {
      gameState.clickedFieldPoints[y][i] = 1;
    } else {
      gameState.clickedFieldPoints[y][i] = 0;
    }
  }

  if (arraysAreEqual(gameState.clickedFieldPoints, currentPattern)) {
    for (let j = 0; j < gameState.clickedFieldPoints.length; j++) {
      for (let k = 0; k < gameState.clickedFieldPoints.length; k++) {
        if (gameState.clickedFieldPoints[j][k] === 0) {
          const gameCell = document.querySelectorAll('.game__cell');
          gameCell.forEach((cell) => {
            if (!cell.classList.contains('game__cell--active')) {
              cell.classList.add('game__cell--cross');
            }
          });
        }
      }
    }
    
    gameState.isGameStarted = false;
    gameState.isFieldEnable = false;

    stopTimer(gameState);

    showCongratMessage(gameState);

    saveHighScore(gameState);

    createHighScoresRow();
  }
  
  console.log(`currentPattern ${currentPattern}`);
  console.log(`gameState.clickedFieldPoints ${gameState.clickedFieldPoints}`);
}

function arraysAreEqual(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i].length !== arr2[i].length) return false;
    for (let j = 0; j < arr1[i].length; j++) {
      if (arr2[i][j] === 1 && arr1[i][j] !== 1) return false; // В `arr2` есть 1, но в `arr1` нет
      if (arr2[i][j] === 0 && arr1[i][j] === 1) return false;

      /* if (arr1[i][j] === 2) continue;
      if (arr1[i][j] !== arr2[i][j]){
        return false;
      }else if (arr1[i][j] === 2) {
        continue;
      } */
    }
  }
  return true;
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
