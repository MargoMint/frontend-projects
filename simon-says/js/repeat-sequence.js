export function setupRepeatBtn({
  repeatBtn,
  separatorOutput,
  currentSequence,
  gameState,
  newGameBtn,
  onSequenceRepeat,
}) {
  repeatBtn.addEventListener('click', () => {
    if (!gameState.isGameStarted || !gameState.isRoundStarted || gameState.isRepeatUsed) return;
    
    separatorOutput.textContent = '';
    gameState.userInput = '';

    onSequenceRepeat(currentSequence, gameState, newGameBtn, repeatBtn);

    gameState.isRepeatUsed = true;
    repeatBtn.style.backgroundColor = 'gray';
  });
}