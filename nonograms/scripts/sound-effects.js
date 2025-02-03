export function soundSwitch() {
  const soundSwitch = document.querySelector('.game__sound-switch');

  soundSwitch.addEventListener('click', () => {
    const soundSwitchСurrentSrc = soundSwitch.getAttribute('src');

    if (soundSwitchСurrentSrc.includes('sound-on')) {
      soundSwitch.setAttribute('src', soundSwitchСurrentSrc.replace('sound-on', 'sound-off'));
    } else {
      soundSwitch.setAttribute('src', soundSwitchСurrentSrc.replace('sound-off', 'sound-on'));
    }
  });
}

export function clickSound() {
  const sound = new Audio('sounds/click.mp3');
  sound.volume = 0.2;
  sound.play();
}

export function winSound() {
  const sound = new Audio('sounds/win.mp3');
  sound.volume = 0.3;
  sound.play();
}