export function findButton(char) {
  return Array.from(document.querySelectorAll('.keyboard__numbers-button, .keyboard__letters-button'))
  .find((btn) => btn.textContent === char);
}

export function activateButton(button) {
  if (button) {
    button.classList.add('keyboard__button--active');
    setTimeout(() => {
      button.classList.remove('keyboard__button--active');
    }, 500);
  }
}

export function highlightButton(char) {
  const button = findButton(char);
  activateButton(button);
}

export function setupInputHandlers(keyboardNumbersBtn, keyboardLettersBtn, gameState) {
  keyboardNumbersBtn.forEach((button) => {
    button.addEventListener('click', () => {
      if (!gameState.isGameStarted) return;
      highlightButton(button.textContent);
    });
  });

  keyboardLettersBtn.forEach((button) => {
    button.addEventListener('click', () => {
      if (!gameState.isGameStarted) return;
      highlightButton(button.textContent);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!gameState.isGameStarted) return;
    const char = e.key.toLowerCase();
    if (/[a-z0-9]/.test(char)) {
      highlightButton(char);
    }
  });
};