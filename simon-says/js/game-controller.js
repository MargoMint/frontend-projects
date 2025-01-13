import { createRandomSequence, showSequence } from "./random-sequence.js";
import { highlightButton } from "./input-handler.js";
import { setupRepeatBtn } from "./repeat-sequence.js";
import { createFeedbackMessage } from "./feedback-message.js";
import { getAllowChartersByLevel } from "./utils.js";
import { startNextRound } from "./next-round.js";
import { newGame } from "./new-game.js";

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
  
  const activeBtn = document.querySelector('.header__button--active');
  /* const level = activeBtn.textContent; */

  gameState.currentSequence = createRandomSequence(gameState);
  console.log(gameState.currentSequence);

  showSequence(gameState, newGameBtn, repeatBtn);
  
  gameState.isRoundStarted = true;
  separatorOutput.textContent = '';

  setupRepeatBtn({
    repeatBtn,
    separatorOutput,
    gameState,
    newGameBtn,
    onSequenceRepeat: (gameState, newGameBtn, repeatBtn) => showSequence(gameState, newGameBtn, repeatBtn),
  });
  
  if (!gameState.isControllerInitialized) {
    [...keyboardNumbersBtn, ...keyboardLettersBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        highlightButton(btn.textContent, gameState);
        handleKeyboardInput(btn.textContent, gameState, separatorOutput, repeatBtn, nextBtn);
      });
    });
  
    document.addEventListener('keydown', (e) => {
      const char = e.key.toLowerCase();
      console.log(`Key ${char} is pressed`);
      if (/[a-z0-9]/.test(char) && getAllowChartersByLevel(gameState.gameLevel).includes(char)) {
        highlightButton(char, gameState);
        handleKeyboardInput(char, gameState, separatorOutput, repeatBtn, nextBtn);
      }
    });
  
    nextBtn.addEventListener('click', () => {
      startNextRound(gameState, separatorOutput, newGameBtn, repeatBtn, nextBtn, onRoundStart);
    });
  
    newGameBtn.addEventListener('click', () => {
      newGame(gameState, startBtn, repeatBtn, nextBtn, newGameBtn, header, separatorOutput);
    });

    gameState.isControllerInitialized = true;
  }
}


function handleKeyboardInput(char, gameState, separatorOutput, repeatBtn, nextBtn) {
  console.log(`Key ${char} is pressed`);

  if (!gameState.isGameStarted || gameState.isInputDisabled) return;

  console.log(`test 1 ${JSON.stringify(gameState, null, 2)}`);

  gameState.userInput += char;
  separatorOutput.textContent = gameState.userInput.toUpperCase();

  console.log(`iserInput ${gameState.userInput}`);
  console.log(`current ${gameState.currentSequence}`);
  const isValidInput = gameState.currentSequence.startsWith(gameState.userInput);
  setTimeout(() => {
    if (!isValidInput) {
      onRoundEnd(false, gameState, repeatBtn, nextBtn);
      return;
    }
    if (gameState.userInput === gameState.currentSequence) {
      onRoundEnd(true, gameState, repeatBtn, nextBtn);
    }
  }, 520);
};

function onRoundEnd(success, gameState, repeatBtn, nextBtn) {
  let gameStatus = '';

    const headerMargin = document.querySelector('.header');
    headerMargin.style.marginTop = '0px';

    if (!success && gameState.attempts === 0) {
      gameStatus = 'loseAttempt';

      gameState.attempts++;
      
      console.log(`You have 1 attempt!`);
      
    } else if (success && gameState.roundsCounter < 5) {
      gameStatus = 'winRound';

      repeatBtn.classList.add('hidden');
      nextBtn.classList.remove('hidden');
      console.log(`You win this round!`);
    } else if (success && gameState.roundsCounter === 5) {
      gameStatus = 'winGame';

      console.log(`You win this game!`);
    } else {
      gameStatus = 'loseGame';

      console.log(`You lose this game...`);
    }
    createFeedbackMessage(gameStatus);

    gameState.isRoundStarted = false;
    gameState.userInput = '';
    gameState.isInputDisabled = true;
  }