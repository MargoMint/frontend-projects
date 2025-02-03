import { prepareForNextRound } from './utils.js';

export function setupRepeatBtn({
  repeatBtn,
  separatorOutput,
  gameState,
  newGameBtn,
  onSequenceRepeat,
}) {
  repeatBtn.addEventListener('click', () => {
    if (
      !gameState.isGameStarted ||
      (gameState.isRoundStarted && !gameState.attempts === 1) ||
      gameState.isRepeatUsed
    )
      return;

    separatorOutput.textContent = '';
    gameState.userInput = '';

    prepareForNextRound(separatorOutput, gameState);

    onSequenceRepeat(gameState, newGameBtn, repeatBtn);

    gameState.isRepeatUsed = true;
    gameState.isRoundStarted = true;
    repeatBtn.style.backgroundColor = 'gray';
  });
}
