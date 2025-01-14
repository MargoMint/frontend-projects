import { createRandomSequence, showSequence } from './random-sequence.js';
import { highlightButton } from './input-handler.js';
import { setupRepeatBtn } from './repeat-sequence.js';
import { createFeedbackMessage } from './feedback-message.js';
import { getAllowChartersByLevel } from './utils.js';
import { startNextRound } from './next-round.js';
import { newGame } from './new-game.js';

export function setupGameController({
  separatorOutput,
  keyboardNumbersBtn,
  keyboardLettersBtn,
  gameState,
  startBtn,
  repeatBtn,
  nextBtn,
  newGameBtn,
  header,
  onRoundStart,
}) {
  gameState.currentSequence = createRandomSequence(gameState);

  showSequence(gameState, newGameBtn, repeatBtn);

  gameState.isRoundStarted = true;
  separatorOutput.textContent = '';

  setupRepeatBtn({
    repeatBtn,
    separatorOutput,
    gameState,
    newGameBtn,
    onSequenceRepeat: (gameState, newGameBtn, repeatBtn) =>
      showSequence(gameState, newGameBtn, repeatBtn),
  });

  if (!gameState.isControllerInitialized) {
    [...keyboardNumbersBtn, ...keyboardLettersBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        highlightButton(btn.textContent, gameState);
        handleKeyboardInput(
          btn.textContent,
          gameState,
          separatorOutput,
          repeatBtn,
          nextBtn
        );
      });
    });

    document.addEventListener('keydown', (e) => {
      const char = e.key.toLowerCase();
      if (
        /[a-z0-9]/.test(char) &&
        getAllowChartersByLevel(gameState.gameLevel).includes(char)
      ) {
        highlightButton(char, gameState);
        handleKeyboardInput(
          char,
          gameState,
          separatorOutput,
          repeatBtn,
          nextBtn
        );
        gameState.isInputDisabled = true;
      }
    });
    document.addEventListener('keyup', (e) => {
      if (gameState.isRoundStarted && gameState.isGameStarted && !gameState.isShowSequenceActive) {
        gameState.isInputDisabled = false;
      }
      }
    );

    nextBtn.addEventListener('click', () => {
      startNextRound(
        gameState,
        separatorOutput,
        newGameBtn,
        repeatBtn,
        nextBtn,
        onRoundStart
      );
    });

    newGameBtn.addEventListener('click', () => {
      newGame(
        gameState,
        startBtn,
        repeatBtn,
        nextBtn,
        newGameBtn,
        header,
        separatorOutput
      );
    });

    gameState.isControllerInitialized = true;
  }
}

function handleKeyboardInput(
  char,
  gameState,
  separatorOutput,
  repeatBtn,
  nextBtn
) {
  if (!gameState.isGameStarted || gameState.isInputDisabled) return;

  gameState.userInput += char;
  separatorOutput.textContent = gameState.userInput.toUpperCase();

  const isValidInput = gameState.currentSequence.startsWith(
    gameState.userInput
  );
  if (!isValidInput) {
    onRoundEnd(false, gameState, repeatBtn, nextBtn);
    return;
  }
  if (gameState.userInput === gameState.currentSequence) {
    onRoundEnd(true, gameState, repeatBtn, nextBtn);
  }
}

function onRoundEnd(success, gameState, repeatBtn, nextBtn) {
  let gameStatus = '';

  const headerMargin = document.querySelector('.header');
  headerMargin.style.marginTop = '0px';

  if (!success && gameState.attempts === 0) {
    gameStatus = 'loseAttempt';
    gameState.attempts++;
  } else if (success && gameState.roundsCounter < 5) {
    gameStatus = 'winRound';
    repeatBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
  } else if (success && gameState.roundsCounter === 5) {
    gameStatus = 'winGame';
    repeatBtn.style.backgroundColor = 'gray';
    repeatBtn.disabled = true;
  } else {
    gameStatus = 'loseGame';
  }

  createFeedbackMessage(gameStatus);

  gameState.isRoundStarted = false;
  gameState.userInput = '';
  gameState.isInputDisabled = true;
}
