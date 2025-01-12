export function setupRepeatBtn({
  repeatBtn,
  separatorOutput,
  currentSequence,
  gameState,
  newGameBtn,
  onSequenceRepeat,
}) {
  repeatBtn.addEventListener('click', () => {
    if (!gameState.isGameStarted || (gameState.isRoundStarted && !gameState.attempts === 1) || gameState.isRepeatUsed) return;

    separatorOutput.textContent = '';
    gameState.userInput = '';

    const feedbackImg = document.querySelector('.feedback-img');
    feedbackImg.style.display = 'none';

    const headerMargin = document.querySelector('.header');
    headerMargin.style.marginTop = '70px';

    onSequenceRepeat(currentSequence, gameState, newGameBtn, repeatBtn);

    gameState.isRepeatUsed = true;
    repeatBtn.style.backgroundColor = 'gray';
  });
}