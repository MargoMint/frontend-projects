export function setupRepeatBtn({
  repeatBtn,
  separatorOutput,
  currentSequence,
  gameState,
  onSequenceRepeat,
}) {
  repeatBtn.addEventListener('click', () => {
    if (!gameState.isGameStarted || !gameState.isRoundStarted || gameState.isRepeatUsed) return;
    repeatBtn.disabled = true;
    separatorOutput.textContent = '';
    gameState.userInput = '';
    gameState.attempts++;

    onSequenceRepeat(currentSequence);

    gameState.isRepeatUsed = true;
  });
}