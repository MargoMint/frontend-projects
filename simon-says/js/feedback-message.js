import { createElement } from './utils.js';

export function createFeedbackMessage(gameStatus) {
  const feedbackMessageImg = createElement({
    tag: 'img',
    classes: ['feedback-img'],
  });
  document.body.prepend(feedbackMessageImg);
  switch (gameStatus) {
    case 'loseAttempt':
      feedbackMessageImg.setAttribute('src', 'img/again-img.png');
      feedbackMessageImg.setAttribute('alt', 'Try again');
      break;
    case 'winRound':
      feedbackMessageImg.setAttribute('src', 'img/wonRound-img.png');
      feedbackMessageImg.setAttribute('alt', 'You win round');
      break;
    case 'winGame':
      feedbackMessageImg.setAttribute('src', 'img/wonGame-img.png');
      feedbackMessageImg.setAttribute('alt', 'You win Game!');
      break;
    case 'loseGame':
      feedbackMessageImg.setAttribute('src', 'img/lost-img.png');
      feedbackMessageImg.setAttribute('alt', 'You lost');
      break;
    default:
      console.log('img not found');
  }
}
