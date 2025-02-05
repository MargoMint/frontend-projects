export function saveHighScore(gameState) {
  let highScores = JSON.parse(localStorage.getItem('highScores')) || [];
  
  if (highScores.length > 4) {
    highScores = highScores.filter(elem => elem.sequenceNumber !== 0);

    highScores.forEach(item => {
      item.sequenceNumber--;
    });
  }

  highScores.push({
    sequenceNumber: highScores.length,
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

  localStorage.setItem('highScores', JSON.stringify(highScores));
}
