import { createElement } from "./utils.js";
import { createHeader } from './header.js';
import { gameState, createMain } from './main.js';
/* import { setupRepeatBtn } from "./repeat-sequence.js"; */

const mainImg = createElement({
  tag: 'img',
  parent: document.body,
  classes: ['main-img'],
});
mainImg.setAttribute('src', 'img/main-img.png');
mainImg.setAttribute('alt', 'Simon Says logo');

const header = createHeader({
  levels: ['Easy', 'Medium', 'Hard'],
  onLevelClick: (level, btn) => {
    if (gameState.isGameStarted) return;

    gameState.gameLevel = level;

    document.querySelectorAll('.header__button').forEach((btn) => {
      btn.classList.remove('header__button--active');
    });
    btn.classList.add('header__button--active');

    const keyboardNumbers = document.querySelector('.keyboard__numbers');
    const keyboardLetters = document.querySelector('.keyboard__letters');

    const keyboardSettings = {
      Easy: {numbers: false, letters: true},
      Medium: {numbers: true, letters: false},
      Hard: {numbers: false, letters: false},
    }
    if (keyboardSettings[level]) {
      keyboardNumbers.classList.toggle('hidden', keyboardSettings[level].numbers);
      keyboardLetters.classList.toggle('hidden', keyboardSettings[level].letters);
    }
  },
});

createMain({
  header,
  onRoundStart: () => {
    gameState.roundsCounter++;
    header.updateRounds(gameState.roundsCounter);
  }
});