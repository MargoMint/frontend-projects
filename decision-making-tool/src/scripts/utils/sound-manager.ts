const SOUND_KEY = 'isSoundOn';

const audio = new Audio('./src/assets/sounds/pick-sound.mp3');

export function getSoundState(): boolean {
  const storedState = localStorage.getItem(SOUND_KEY);
  return storedState !== null ? JSON.parse(storedState) : true;
}

export function setSoundState(isSoundOn: boolean): void {
  localStorage.setItem(SOUND_KEY, JSON.stringify(isSoundOn));
}

export function playSound(): void {
  if (getSoundState()) {
    audio.currentTime = 0;
    audio.play();
  }
}
