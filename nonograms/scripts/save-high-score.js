/* export function saveHighScore(gameState) {
  const highScores = JSON.parse(localStorage.getItem('highScores')) || [];

  highScores.push({
    patternName: gameState.patternName,
    gameLevel: gameState.gameLevel,
    timerFinishedTime: gameState.timerFinishedTime,
  });

  highScores.sort((a, b) => {
    const timeA = a.timerFinishedTime
      .split(':')
      .reduce((acc, time) => 60 * acc + +time);
    const timeB = b.timerFinishedTime
      .split(':')
      .reduce((acc, time) => 60 * acc + +time);
    return timeA - timeB;
  });

  const topScores = highScores.slice(0, 5);

  localStorage.setItem('highScores', JSON.stringify(topScores));
} */

export function saveHighScore(gameState) {
  const highScores = JSON.parse(localStorage.getItem('highScores')) || [];

  highScores.push({
    patternName: gameState.patternName,
    gameLevel: gameState.gameLevel,
    timerFinishedTime: gameState.timerFinishedTime,
  });

  highScores.sort((a, b) => {
    const timeA = a.timerFinishedTime
      .split(':')
      .reduce((acc, time) => 60 * acc + +time);
    const timeB = b.timerFinishedTime
      .split(':')
      .reduce((acc, time) => 60 * acc + +time);
    return timeA - timeB;
  });

  const recentScores = highScores.slice(0, 5);

  localStorage.setItem('highScores', JSON.stringify(recentScores));
}
