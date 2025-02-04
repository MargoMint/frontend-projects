import { createHighScoresRow } from './page-builder.js';

export function showScores() {
  const showScoresToggleBtn = document.querySelector(
    '.game__high-scores-toggle'
  );
  const highScoresBody = document.querySelector('.game__high-scores-body');

  showScoresToggleBtn.addEventListener('click', () => {
    if (highScoresBody.classList.contains('hidden')) {
      highScoresBody.classList.remove('hidden');
      showScoresToggleBtn.textContent = 'Hide Scores';
    } else {
      highScoresBody.classList.add('hidden');
      showScoresToggleBtn.textContent = 'Show Scores';
    }
  });
  createHighScoresRow();
}
