import { createElement } from "./utils.js";
import { isGameStarted } from "./main.js";

export let roundsState  = {roundsCounter: 0};

export function createHeader({levels, onLevelClick}) {
  const header = createElement({
    tag: 'header',
    parent: document.body,
    classes: ['header'],
  });
  
  const container = createElement({
    tag: 'div',
    parent: header,
    classes: ['container'],
  });
  
  const headerTitle = createElement({
    tag: 'div',
    text: 'Select your level and test your skills!',
    parent: container,
    classes: ['header__title'],
  });
  
  const headerBtnsContainer = createElement({
    tag: 'div',
    parent: container,
    classes: ['header__buttons'],
  });
  
  levels.forEach((level, i) => {
    const difficultyBtn = createElement({
      tag: 'button',
      text: level,
      parent: headerBtnsContainer,
      classes: ['btn', 'header__button'],
    });
    
    if (i === 0) {
      difficultyBtn.classList.add('header__button--active');
    }
    if (isGameStarted) {
      difficultyBtn.setAttribute('disabled', 'true');
    }
    if (typeof(onLevelClick) === 'function' && !isGameStarted) {
      difficultyBtn.addEventListener('click', () => onLevelClick(level, difficultyBtn));
    }
  });
  
  const headerRounds = createElement({
    tag: 'div',
    text: `Round: ${roundsState.roundsCounter}`,
    parent: container,
    classes: ['header__rounds'],
  });

  header.updateRounds = function (newRounds) {
    headerRounds.textContent = `Round: ${newRounds}`;
  }

  return header;
}