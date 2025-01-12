import { createElement } from "./utils.js";

export function createFeedbackMessage(gameStatus) {
  const feedbackMessageImg = createElement({
    tag: 'img',
    classes: ['feedback-img'],
  });
  document.body.prepend(feedbackMessageImg);
  switch(gameStatus) {
    case 'loseAttempt':
      console.log(`Show lose attempt img`);
      feedbackMessageImg.setAttribute('src', 'img/again-img.png');
      feedbackMessageImg.setAttribute('alt', 'Try again');
      break;
    case 'winRound':
      console.log(`Show winRound img`);
      feedbackMessageImg.setAttribute('src', 'img/won-img.png');
      feedbackMessageImg.setAttribute('alt', 'You win');
      break;
    case 'winGame':
      console.log(`Show winGame img`);
      break;
    case 'loseGame':
      console.log(`Show loseGame img`);
      feedbackMessageImg.setAttribute('src', 'img/lost-img.png');
      feedbackMessageImg.setAttribute('alt', 'You lost');
      break;
    default:
      console.log('img not found');
  }
  /* if (success) {
    feedbackMessageImg.setAttribute('src', 'img/won-img.png');
    feedbackMessageImg.setAttribute('alt', 'You win');
  } else if (!success) {
    feedbackMessageImg.setAttribute('src', 'img/lost-img.png');
    feedbackMessageImg.setAttribute('alt', 'You lost');
  } */
}