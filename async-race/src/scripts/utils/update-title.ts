import { getTotalCars, getAllWinners } from '../api/api';

export async function updateGarageTitle(): Promise<void> {
  const totalCars = await getTotalCars();
  const titleElement = document.getElementById('title');

  if (titleElement) {
    titleElement.textContent = `Garage (${totalCars})`;
  }
}

export async function updateWinnersTitle(): Promise<void> {
  const titleElement = document.getElementById('title');

  const winners = await getAllWinners();
  const totalWinners = winners.length || 1;

  if (titleElement) {
    titleElement.textContent = `Winners (${totalWinners})`;
  }
}
