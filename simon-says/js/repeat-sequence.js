export function setupRepeatBtn({
  repeatBtn,
  separatorOutput,
  currentSequence,
  gameState,
  onSequenceRepeat,
}) {
  repeatBtn.addEventListener('click', () => {
    if (!gameState.isGameStarted || !gameState.isRoundStarted || gameState.isRepeatUsed) return;
    
    separatorOutput.textContent = '';
    gameState.userInput = '';

    onSequenceRepeat(currentSequence, gameState);

    gameState.isRepeatUsed = true;
    repeatBtn.style.backgroundColor = 'gray';
  });
}