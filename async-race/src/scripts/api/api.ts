import { updateCars } from '../utils/pagination';
import { updateGarageTitle } from '../utils/update-title';
import { animateCar, stopCarAnimation } from '../utils/car-animation';

const BASE_URL = 'http://127.0.0.1:3000';

export type Car = {
  id: number;
  name: string;
  color: string;
};

const activeCars = new Set<number>();
let hasWinner = false;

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

export async function addWinner(id: number, name: string, time: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/winners`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, name, time }),
  });

  console.log(response);
}

export async function getTotalCars(): Promise<number> {
  const response = await fetch(`${BASE_URL}/garage`);
  if (!response.ok) throw new Error('Error loading total car count');
  const cars = await response.json();
  return cars.length;
}

export async function startCar(id: number): Promise<number | null> {
  if (activeCars.has(id)) {
    console.warn(`Car ID ${id} is already active.`);
    return null;
  }

  activeCars.add(id);

  try {
    const startResponse = await fetch(
      `${BASE_URL}/engine?id=${id}&status=started`,
      {
        method: 'PATCH',
      },
    );
    if (!startResponse.ok) throw new Error(`Car start error for ID ${id}`);

    const { velocity, distance } = await startResponse.json();
    const time = distance / velocity;

    animateCar(id, time, async (winnerId, winnerTime) => {
      if (!hasWinner) {
        hasWinner = true;
        const winnerInfo = await getCar(winnerId);
        console.log(`winner -`, winnerInfo.id, winnerInfo.name, winnerTime);

        await addWinner(winnerInfo.id, winnerInfo.name, winnerTime);
      }
    });

    const driveResponse = await fetch(
      `${BASE_URL}/engine?id=${id}&status=drive`,
      {
        method: 'PATCH',
      },
    );
    if (!driveResponse.ok) {
      if (driveResponse.status === 500) {
        console.warn(`Car ID ${id} broke down during drive.`);
      }

      if (driveResponse.status === 429) {
        console.warn(`Car ID ${id} is already driving.`);
      }

      stopCarAnimation(id);

      return null;
    }

    return time;
  } catch (error) {
    console.error(`Car start error for ID ${id}:`, error);
    stopCarAnimation(id);
    return null;
  } finally {
    activeCars.delete(id);
  }
}

export function resetRace(): void {
  hasWinner = false;
}