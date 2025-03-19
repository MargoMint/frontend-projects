const SOUND_KEY = 'isSoundOn';
const SOUND_FILE_PATH = './sounds/pick-sound.mp3';

export function getSoundState(): boolean {
  const storedState = localStorage.getItem(SOUND_KEY);
  return storedState !== null ? JSON.parse(storedState) : true;
}

export function setSoundState(isSoundOn: boolean): void {
  localStorage.setItem(SOUND_KEY, JSON.stringify(isSoundOn));
}

export function playSound(): void {
  if (!getSoundState()) return;

  const audio = new Audio(SOUND_FILE_PATH);
  audio.currentTime = 0;
  audio.play();
}
