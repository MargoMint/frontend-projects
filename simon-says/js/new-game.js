import { prepareForNextRound } from './utils.js';

export function newGame(
  gameState,
  startBtn,
  repeatBtn,
  nextBtn,
  newGameBtn,
  header,
  separatorOutput
) {
  gameState.isGameStarted = false;
  gameState.isRoundStarted = false;
  gameState.isRepeatUsed = false;
  gameState.attempts = 0;
  gameState.userInput = '';
  gameState.isInputDisabled = true;
  gameState.roundsCounter = 0;
  gameState.currentSequence = '';

  header.updateRounds(0);

  prepareForNextRound(separatorOutput, gameState);

  document.querySelectorAll('.header__button').forEach((btn) => {
    if (!btn.classList.contains('header__button--active')) {
      btn.style.backgroundColor = '';
    }
  });

  setDefaultBtnBehavior(repeatBtn);
  setDefaultBtnBehavior(nextBtn);
  setDefaultBtnBehavior(newGameBtn);

  startBtn.style.backgroundColor = '#4bb9ca';
  startBtn.classList.remove('hidden');
}

function setDefaultBtnBehavior(btn) {
  btn.style.backgroundColor = '';
  btn.disabled = false;
  btn.classList.add('hidden');
}
