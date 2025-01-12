import { createRandomSequence, showSequence } from "./random-sequence.js";
import { highlightButton } from "./input-handler.js";
import { setupRepeatBtn } from "./repeat-sequence.js";
import { createFeedbackMessage } from "./feedback-message.js";
import { getAllowChartersByLevel } from "./utils.js";
import { startNextRound } from "./next-round.js";

export function setupGameController({ 
  separatorOutput, 
  keyboardNumbersBtn, 
  keyboardLettersBtn,
  gameState,
  repeatBtn,
  nextBtn,
  newGameBtn,
  onRoundStart,
  }) {
  
  const activeBtn = document.querySelector('.header__button--active');
  const level = activeBtn.textContent;

  gameState.currentSequence = createRandomSequence(level, gameState);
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

  let handleKeyboardInput = (char) => {
    console.log(`Key ${char} is pressed`);

    if (!gameState.isGameStarted || gameState.isInputDisabled) return;

    gameState.userInput += char;
    separatorOutput.textContent = gameState.userInput.toUpperCase();

    let onRoundEnd = (success) => {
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
    console.log(`iserInput ${gameState.userInput}`);
    console.log(`current ${gameState.currentSequence}`);
    const isValidInput = gameState.currentSequence.startsWith(gameState.userInput);
    setTimeout(() => {
      if (!isValidInput) {
        onRoundEnd(false);
        return;
      }
      if (gameState.userInput === gameState.currentSequence) {
        onRoundEnd(true);
      }
    }, 520);
  };
  
  [...keyboardNumbersBtn, ...keyboardLettersBtn].forEach((btn) => {
    btn.addEventListener('click', () => {
      highlightButton(btn.textContent, gameState);
      handleKeyboardInput(btn.textContent);
    });
  });

  document.addEventListener('keydown', (e) => {
    const char = e.key.toLowerCase();
    console.log(`Key ${char} is pressed`);
    if (/[a-z0-9]/.test(char) && getAllowChartersByLevel(level).includes(char)) {
      highlightButton(char, gameState);
      handleKeyboardInput(char);
    }
  });

  nextBtn.addEventListener('click', () => {
    startNextRound(gameState, separatorOutput, newGameBtn, repeatBtn, nextBtn, level, onRoundStart);
  });
}