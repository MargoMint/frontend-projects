export function createElement(options) {
  const { tag = 'div', text = '', parent, classes = [] } = options;
  const element = document.createElement(tag);
  element.textContent = text;

  if (classes.length > 0) {
    element.classList.add(...classes);
  }
  if (parent) {
    parent.append(element);
  }
  return element;
}

export function getAllowChartersByLevel(level) {
  let characters = '';
  if (level === 'Easy') {
    characters = '0123456789';
  } else if (level === 'Medium') {
    characters = 'abcdefghijklmnopqrstuvwxyz';
  } else if (level === 'Hard') {
    characters = '0123456789abcdefghijklmnopqrstuvwxyz';
  }
  return characters;
}

export function prepareForNextRound(separatorOutput, gameState) {
  separatorOutput.textContent = '';
  gameState.userInput = '';
  
  const feedbackImg = document.querySelector('.feedback-img');
  if (!feedbackImg) {
    return;
  }
  feedbackImg.style.display = 'none';

  const headerMargin = document.querySelector('.header');
  if (!headerMargin) {
    return;
  }
  headerMargin.style.marginTop = '229px';
}