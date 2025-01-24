export function changeTheme() {
  const themeSwitch = document.querySelector('.game__theme-switch');
  const soundSwitch = document.querySelector('.game__sound-switch');

  themeSwitch.addEventListener('click', () => {
    const darkTheme = document.body.classList.toggle('dark-theme');

    const themeSwitchСurrentSrc = themeSwitch.getAttribute('src');
    if (themeSwitchСurrentSrc === 'img/dark-mode.png') {
      themeSwitch.setAttribute('src', 'img/dark-mode light.png');
    } else {
      themeSwitch.setAttribute('src', 'img/dark-mode.png');
    }

    const soundSwitchСurrentSrc = soundSwitch.getAttribute('src');
    if (soundSwitchСurrentSrc === 'img/light-sound-on.png') {
      soundSwitch.setAttribute('src', 'img/dark-sound-on.png');
    } else {
      soundSwitch.setAttribute('src', 'img/light-sound-on.png');
    }
  });
}