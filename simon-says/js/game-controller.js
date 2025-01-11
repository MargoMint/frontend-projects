import { createRandomSequence, showSequence } from "./random-sequence.js";
import { highlightButton } from "./input-handler.js";

export function setupGameController({ 
  separatorOutput, 
  keyboardNumbersBtn, 
  keyboardLettersBtn,
  gameState}) {
  
  let currentSequence = '';
  const activeBtn = document.querySelector('.header__button--active');
  const level = activeBtn.textContent;
  currentSequence = createRandomSequence(level);
  console.log(currentSequence);

  showSequence(currentSequence);
  
    let userInput = '';

  separatorOutput.textContent = '';

  let handleKeyboardInput = (char) => {
    console.log(`Key ${char} is pressed`);
    
    if (!gameState.isGameStarted) return;

    userInput += char;
    separatorOutput.textContent = userInput;

    let onGameEnd = (success) => {
      /* gameState.isGameStarted = false; */
      if (success) {
        alert('you win');
      } else {
        alert('you lost');
      }
    }

    const isValidInput = currentSequence.startsWith(userInput);
    setTimeout(() => {
      if (!isValidInput) {
        /* gameState.isGameStarted = false; */
        onGameEnd(false);
        return;
      }
      if (userInput === currentSequence) {
        /* gameState.isGameStarted = false; */
        onGameEnd(true);
      }
    }, 520);
  };

  [...keyboardNumbersBtn, ...keyboardLettersBtn].forEach((btn) => {
    btn.addEventListener('click', () => {
      highlightButton(btn.textContent);
      handleKeyboardInput(btn.textContent);
    });
  });

  document.addEventListener('keydown', (e) => {
    const char = e.key.toLowerCase();
    console.log(`Key ${char} is pressed`);
    if (/[a-z0-9]/.test(char) && currentSequence.includes(char)) {
      highlightButton(char);
      handleKeyboardInput(char);
    }
  });
  
}