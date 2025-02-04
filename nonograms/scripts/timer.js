export function updateTimer(gameState) {
  let seconds = 0;

  if (gameState.timerFinishedTime) {
    const [minutes, displaySeconds] = gameState.timerFinishedTime
      .split(':')
      .map(Number);
    seconds = minutes * 60 + displaySeconds;
    clearInterval(gameState.timer);
  }

  const gameSettings = document.querySelector('.game__settings');
  const timerDisplay = document.querySelector('.game__timer');

  gameSettings.after(timerDisplay);

  const minutes = Math.floor(seconds / 60);
  const displaySeconds = seconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(
    displaySeconds
  ).padStart(2, '0')}`;

  gameState.timer = setInterval(() => {
    seconds++;
    const minutes = Math.floor(seconds / 60);
    const displaySeconds = seconds % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(
      displaySeconds
    ).padStart(2, '0')}`;
  }, 1000);
}

export function stopTimer(gameState) {
  const timerDisplay = document.querySelector('.game__timer');
  gameState.timerFinishedTime = timerDisplay.textContent;
  gameState.clickedFieldPoints = [];
  clearTimer(gameState);
}

export function timerValueForLocalStorage(gameState) {
  const timerDisplay = document.querySelector('.game__timer');
  gameState.timerFinishedTime = timerDisplay.textContent;
}

export function clearTimer(gameState) {
  const timerDisplay = document.querySelector('.game__timer');
  clearInterval(gameState.timer);
  timerDisplay.textContent = '00:00';
}
