export function changeTheme() {
  const themeSwitch = document.querySelector('.game__theme-switch');
  const soundSwitch = document.querySelector('.game__sound-switch');

  themeSwitch.addEventListener('click', () => {
    const darkTheme = document.body.classList.toggle('dark-theme');
    const soundSwitchCurrentSrc = soundSwitch.getAttribute('src');

    if (darkTheme) {
      themeSwitch.setAttribute('src', 'img/dark-mode light.png');

      if (soundSwitchCurrentSrc === 'img/light-sound-on.png') {
        soundSwitch.setAttribute('src', 'img/dark-sound-on.png');
      } else if (soundSwitchCurrentSrc === 'img/light-sound-off.png') {
        soundSwitch.setAttribute('src', 'img/dark-sound-off.png');
      }
    } else {
      themeSwitch.setAttribute('src', 'img/dark-mode.png');

      if (soundSwitchCurrentSrc === 'img/dark-sound-on.png') {
        soundSwitch.setAttribute('src', 'img/light-sound-on.png');
      } else if (soundSwitchCurrentSrc === 'img/dark-sound-off.png') {
        soundSwitch.setAttribute('src', 'img/light-sound-off.png');
      }
    }
  });
}
