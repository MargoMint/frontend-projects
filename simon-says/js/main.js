function createHeader({levels, onLevelClick, roundsCounter}) {
  const header = document.createElement('header');
  header.classList.add('header');
  
  const container = document.createElement('div');
  container.classList.add('container');
  
  const headerTitle = document.createElement('div');
  headerTitle.classList.add('header__title');
  headerTitle.textContent = 'Select your level and test your skills!';
  
  const headerBtnsContainer = document.createElement('div');
  headerBtnsContainer.classList.add('header__buttons');
  
  levels.forEach((level, i) => {
    const difficultyBtn = document.createElement('button');
    difficultyBtn.classList.add('btn', 'header__button');
    difficultyBtn.textContent = level;
    if (i === 0) {
      difficultyBtn.classList.add('header__button--active');
    }
    if (typeof(onLevelClick) === 'function') {
      difficultyBtn.addEventListener('click', () => onLevelClick(level, difficultyBtn));
    }
    
    headerBtnsContainer.append(difficultyBtn);
  });
  
  const headerRounds = document.createElement('div');
  headerRounds.classList.add('header__rounds');
  headerRounds.textContent = `Round: ${roundsCounter}`;

  header.updateRounds = function (newRounds) {
    headerRounds.textContent = `Round: ${newRounds}`;
  }
  
  document.body.append(header);
  header.append(container);
  container.append(headerTitle, headerBtnsContainer, headerRounds);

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