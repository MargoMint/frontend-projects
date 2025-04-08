import { updateCars } from '../utils/pagination';
import { updateGarageTitle } from '../utils/update-title';
import {
  animateCar,
  startCarAnimation,
  stopAllAnimations,
} from '../utils/car-animation';
import { showModal } from '../utils/modal';

const BASE_URL = 'http://127.0.0.1:3000';

export type Car = {
  id: number;
  name: string;
  color: string;
};

export type Winner = {
  id: number;
  wins: number;
  time: number;
};

let hasWinner = false;
let abortController: AbortController | null = null;

export async function getCars(page: number, limit: number): Promise<Car[]> {
  const response = await fetch(
    `${BASE_URL}/garage?_page=${page}&_limit=${limit}`,
  );
  if (!response.ok) throw new Error('Error loading cars');
  return response.json();
}

export async function getCar(id: number): Promise<Car> {
  const response = await fetch(`${BASE_URL}/garage/${id}`);
  if (!response.ok) throw new Error(`Error loading car with ID ${id}`);
  return response.json();
}

export async function createCar(name: string, color: string): Promise<Car> {
  const response = await fetch(`${BASE_URL}/garage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });
  if (!response.ok) throw new Error('Car creation error');
  const car = response.json();
  await updateCars();
  await updateGarageTitle();
  return car;
}

export async function deleteCar(id: number): Promise<void> {
  const winner = await getWinner(id);
  if (winner) {
    await deleteWinner(id);
  }

  const response = await fetch(`${BASE_URL}/garage/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error(`Error deleting car with ID ${id}`);
  await updateCars();
  await updateGarageTitle();
}

export async function updateCar(
  name: string,
  color: string,
  id: number,
): Promise<Car> {
  const response = await fetch(`${BASE_URL}/garage/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });
  if (!response.ok) throw new Error(`Error updating car with ID ${id}`);
  const car = await response.json();
  await updateCars();
  return car;
}

export async function addWinner(id: number, time: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/winners`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, wins: 1, time }),
  });
  if (!response.ok) throw new Error('Error adding winner');
}

export async function getWinners(
  page = 1,
  limit = 10,
  sort?: 'wins' | 'time',
  order: 'ASC' | 'DESC' = 'ASC',
): Promise<Winner[]> {
  const url = new URL(`${BASE_URL}/winners`);
  url.searchParams.set('_page', `${page}`);
  url.searchParams.set('_limit', `${limit}`);
  if (sort) url.searchParams.set('_sort', sort);
  url.searchParams.set('_order', order);

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error('Error loading winners');
  return response.json();
}

export async function getWinner(id: number): Promise<Winner | null> {
  try {
    const response = await fetch(`${BASE_URL}/winners/${id}`);
    return response.json();
  } catch (error) {
    return null;
  }
}

export async function updateWinner(
  id: number,
  wins: number,
  time: number,
): Promise<void> {
  const response = await fetch(`${BASE_URL}/winners/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ wins, time }),
  });
  if (!response.ok) throw new Error('Error updating winner');
}

export async function deleteWinner(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/winners/${id}`, {
    method: 'DELETE',
  });
  if (response.status !== 404 && !response.ok) {
    throw new Error(`Error deleting winner with ID ${id}`);
  }
}

export async function getAllWinners(): Promise<Winner[]> {
  const response = await fetch(`${BASE_URL}/winners`);
  if (!response.ok) throw new Error('Error loading all winners');
  return response.json();
}

export async function getTotalCars(): Promise<number> {
  const response = await fetch(`${BASE_URL}/garage`);
  if (!response.ok) throw new Error('Error loading total car count');
  const cars = await response.json();
  return cars.length;
}

export async function startCar(
  id: number,
  isRaceMode = false,
): Promise<number | null> {
  try {
    if (!abortController) abortController = new AbortController();
    const signal = abortController.signal;

    const startResponse = await fetch(
      `${BASE_URL}/engine?id=${id}&status=started`,
      {
        method: 'PATCH',
        signal,
      },
    );
    if (!startResponse.ok) throw new Error(`Car start error for ID ${id}`);

    const { velocity, distance } = await startResponse.json();
    const time = distance / velocity;

    animateCar(id, time, async (winnerId, winnerTime) => {
      if (!isRaceMode) return;

      if (!hasWinner) {
        hasWinner = true;

        const existingWinner = await getWinner(winnerId);

        let roundedWinnerTime = winnerTime / 1000;
        roundedWinnerTime = +roundedWinnerTime.toFixed(2);

        const carElement = await getCar(id);
        showModal(carElement.name || 'Car', roundedWinnerTime);

        if (
          !existingWinner ||
          (existingWinner && Object.keys(existingWinner).length === 0)
        ) {
          await addWinner(winnerId, roundedWinnerTime);
        } else {
          const existingWinnerTime = +existingWinner.time.toFixed(2);

          const newWins = existingWinner.wins + 1;

          const bestTime = Math.min(existingWinnerTime, roundedWinnerTime);
          await updateWinner(winnerId, newWins, bestTime);
        }

        const resetButton = document.querySelector('.btn-reset');
        if (resetButton instanceof HTMLButtonElement) {
          resetButton.disabled = false;
          resetButton.classList.remove('disabled');
        }
      }
    });

    const driveResponse = await fetch(
      `${BASE_URL}/engine?id=${id}&status=drive`,
      {
        method: 'PATCH',
        signal,
      },
    );
    if (!driveResponse.ok) {
      if (driveResponse.status === 500) {
        console.warn(`Car ID ${id} broke down during drive.`);
        startCarAnimation(id);
      }

      return null;
    }

    return time;
  } catch (error) {
    return null;
  }
}

export function resetRace(): void {
  hasWinner = false;

  if (abortController) {
    abortController.abort();
    abortController = null;
  }

  stopAllAnimations();
}
