import { createRandomSequence, showSequence } from "./random-sequence.js";
import { highlightButton } from "./input-handler.js";
import { setupRepeatBtn } from "./repeat-sequence.js";
import { createFeedbackMessage } from "./feedback-message.js";

export function setupGameController({ 
  separatorOutput, 
  keyboardNumbersBtn, 
  keyboardLettersBtn,
  gameState,
  repeatBtn,
  }) {
  
  let currentSequence = '';
  const activeBtn = document.querySelector('.header__button--active');
  const level = activeBtn.textContent;

  currentSequence = createRandomSequence(level);
  console.log(currentSequence);

  showSequence(currentSequence, gameState);
  
  gameState.isRoundStarted = true;
  separatorOutput.textContent = '';

  setupRepeatBtn({
    repeatBtn,
    separatorOutput,
    currentSequence,
    gameState,
    onSequenceRepeat: (sequence, gameState) => showSequence(sequence, gameState),
  });

  let handleKeyboardInput = (char) => {
    console.log(`Key ${char} is pressed`);
    
    if (!gameState.isGameStarted || gameState.isInputDisabled) return;

    gameState.userInput += char;
    separatorOutput.textContent = gameState.userInput;

    let onRoundEnd = (success) => {
      createFeedbackMessage(success);
      const headerMargin = document.querySelector('.header');
      headerMargin.style.marginTop = '0px';
      /* if (success) {
        alert('you win');
      } else {
        alert('you lost');
      } */
      gameState.isRoundStarted = false;
      gameState.userInput = '';
      gameState.isInputDisabled = true;
    }

    const isValidInput = currentSequence.startsWith(gameState.userInput);
    setTimeout(() => {
      if (!isValidInput) {
        onRoundEnd(false);
        return;
      }
      if (gameState.userInput === currentSequence) {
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
    if (/[a-z0-9]/.test(char) && currentSequence.includes(char)) {
      highlightButton(char, gameState);
      handleKeyboardInput(char);
    }
  });
}