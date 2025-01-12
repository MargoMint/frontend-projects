import { createElement } from "./utils.js";

export function createFeedbackMessage(success) {
  const feedbackMessageImg = createElement({
    tag: 'img',
    classes: ['feedback-img'],
  });
  document.body.prepend(feedbackMessageImg);
  if (success) {
    feedbackMessageImg.setAttribute('src', 'img/won-img.png');
    feedbackMessageImg.setAttribute('alt', 'You win');
  } else {
    feedbackMessageImg.setAttribute('src', 'img/lost-img.png');
    feedbackMessageImg.setAttribute('alt', 'You lost');
  }
}