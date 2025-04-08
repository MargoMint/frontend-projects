import { startCar } from '../api/api';

const animations = new Map<number, number>();

const MAIN_GAP: number = 8;

export function animateCar(
  id: number,
  time: number,
  onFinish: (id: number, time: number) => void,
): void {
  const carElement = document.getElementById(`car-${id}`);
  if (!carElement) return;

  const track = document.querySelector('.page__car-row-main');
  if (!track) return;

  const actionsButtons = document.querySelector('.page__car-actions');
  if (!actionsButtons) return;

  const actionsButtonsWidth = actionsButtons.clientWidth;
  const trackWidth = track.clientWidth;
  const carWidth = carElement.clientWidth;

  const maxDistance = trackWidth - carWidth - actionsButtonsWidth - MAIN_GAP;

  const startTime = performance.now();

  function step(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / time, 1);

    const translateX = maxDistance * progress;

    if (carElement instanceof HTMLElement) {
      carElement.style.transform = `translateX(${translateX}px)`;
    }

    if (progress === 1 && carElement) {
      onFinish(id, time);
    } else if (progress < 1) {
      const frameId = requestAnimationFrame(step);
      animations.set(id, frameId);
    }
  }
  const frameId = requestAnimationFrame(step);
  animations.set(id, frameId);
}

export function stopCarAnimation(id: number): void {
  const frameId = animations.get(id);
  if (frameId) {
    cancelAnimationFrame(frameId);
    animations.delete(id);
  }

  const carElement = document.getElementById(`car-${id}`);
  if (!carElement) return;

  carElement.classList.remove('broken');
}

export function startCarAnimation(id: number): void {
  const frameId = animations.get(id);
  if (frameId) {
    cancelAnimationFrame(frameId);
    animations.delete(id);
  }

  const carElement = document.getElementById(`car-${id}`);
  if (!carElement) return;

  carElement.classList.add('broken');
}

export function stopAllAnimations(): void {
  animations.forEach((id) => {
    stopCarAnimation(id);
  });
}

export function resetCarPosition(carElement: HTMLElement, id: number): void {
  carElement.style.transform = 'translateX(0px)';
  carElement.classList.remove('broken');
  animations.delete(id);
}

export function resetAllCarPositions(
  carElements: NodeListOf<HTMLElement>,
): void {
  carElements.forEach((carElement) => {
    const idString = carElement.id.split('-')[1];
    const id = Number(idString);

    stopCarAnimation(id);
    resetCarPosition(carElement, id);
  });
}

export async function raceAllCars(
  carElements: NodeListOf<HTMLElement>,
): Promise<void> {
  const startCarPromises = Array.from(carElements).map(async (carElement) => {
    const idString = carElement.id.split('-')[1];
    const id = Number(idString);

    return await startCar(id, true);
  });

  await Promise.all(startCarPromises);

  const resetButton = document.querySelector('.btn-reset');
  if (resetButton instanceof HTMLButtonElement) {
    resetButton.disabled = false;
    resetButton.classList.remove('disabled');
  }
}
