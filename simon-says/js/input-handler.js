export function findButton(char) {
  return Array.from(
    document.querySelectorAll(
      '.keyboard__numbers-button, .keyboard__letters-button'
    )
  ).find((btn) => btn.textContent === char);
}

export function activateButton(button) {
  if (button) {
    button.classList.add('keyboard__button--active');
    setTimeout(() => {
      button.classList.remove('keyboard__button--active');
    }, 500);
  }
}

export function highlightButton(char, gameState) {
  if (gameState.isInputDisabled) return;
  const button = findButton(char);
  activateButton(button);
}
