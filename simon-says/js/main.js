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

const mainImg = createElement({
  tag: 'img',
  parent: document.body,
  classes: ['main-img'],
});
mainImg.setAttribute('src', 'img/main-img.png');
mainImg.setAttribute('alt', 'Simon Says logo');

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
    btn.classList.add('header__button--active');

    const keyboardNumbers = document.querySelector('.keyboard__numbers');
    const keyboardLetters = document.querySelector('.keyboard__letters');

    const keyboardSettings = {
      Easy: {numbers: false, letters: true},
      Medium: {numbers: true, letters: false},
      Hard: {numbers: false, letters: false},
    }
    if (keyboardSettings[level]) {
      keyboardNumbers.classList.toggle('hidden', keyboardSettings[level].numbers);
      keyboardLetters.classList.toggle('hidden', keyboardSettings[level].letters);
    }
  },
  roundsCounter: 0,
});


function createMain() {
  const main = createElement({
    tag: 'main',
    parent: document.body,
    classes: ['main'],
  });
  const container = createElement({
    tag: 'div',
    parent: main,
    classes: ['container'],
  });
  const separator = createElement({
    tag: 'div',
    parent: container,
    classes: ['separator'],
  });
  const separatorOutput = createElement({
    tag: 'span',
    parent: separator,
    classes: ['separator__output'],
  });

  const keyboard = createElement({
    tag: 'section',
    parent: container,
    classes: ['keyboard'],
  });
  const keyboardNumbers = createElement({
    tag: 'div',
    parent: keyboard,
    classes: ['keyboard__numbers'],
  });
  const keyboardNumbersBtn = []; 
  for (let i = 0; i <= 9; i++) {
    const button = createElement({
      tag: 'button',
      text: i.toString(),
      parent: keyboardNumbers,
      classes: ['btn', 'keyboard__numbers-button'],
    });
    keyboardNumbersBtn.push(button);
  }
  const keyboardLetters = createElement({
    tag: 'div',
    parent: keyboard,
    classes: ['keyboard__letters', 'hidden'],
  });
  const keyboardLettersBtn = [];
  const letters = [
    'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p',
    'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 
    'x', 'c', 'v', 'b', 'n', 'm',
  ];
  letters.forEach((letter) => {
    const button = createElement({
      tag: 'button',
      text: letter,
      parent: keyboardLetters,
      classes: ['btn', 'keyboard__letters-button'],
    });
    keyboardLettersBtn.push(button);
  });

  const managementSection = createElement({
    tag: 'section',
    parent: container,
    classes: ['management'],
  });
  const managementButtonsContainer = createElement({
    tag: 'div',
    parent: managementSection,
    classes: ['management__buttons'],
  });
  const managementButtons = [
    {text: 'Start', classes: ['management__button-main']},
    {text: 'Repeat the sequence', classes: ['hidden']},
    {text: 'New game', classes: ['hidden']},
  ];
  managementButtons.forEach(({text, classes}) => {
    createElement({
      tag: 'button',
      text,
      parent: managementButtonsContainer,
      classes: ['btn', 'management__button', ...classes],
    });
  });

  return main;
}
createMain();