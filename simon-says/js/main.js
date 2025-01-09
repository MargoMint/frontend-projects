function createElement(options) {
  const { tag = 'div', text = '', parent, classes = [] } = options;
  const element = document.createElement(tag);
  element.textContent = text;

  if (classes.length > 0) {
    element.classList.add(...classes);
  }
  if (parent !== null) {
    parent.append(element);
  }
  return element;
}

function createHeader({levels, onLevelClick, roundsCounter}) {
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
    if (typeof(onLevelClick) === 'function') {
      difficultyBtn.addEventListener('click', () => onLevelClick(level, difficultyBtn));
    }
    
  });
  
  const headerRounds = createElement({
    tag: 'div',
    text: `Round: ${roundsCounter}`,
    parent: container,
    classes: ['header__rounds'],
  });

  header.updateRounds = function (newRounds) {
    headerRounds.textContent = `Round: ${newRounds}`;
  }

  return header;
}

const header = createHeader({
  levels: ['Easy', 'Medium', 'Hard'],
  onLevelClick: (level, btn) => {
    document.querySelectorAll('.header__button').forEach((btn) => btn.classList.remove('header__button--active'));
    button.classList.add('header__button--active');
  },
  roundsCounter: 0,
});