import { getTotalCars } from '../api/api';

export async function updateGarageTitle(): Promise<void> {
  const totalCars = await getTotalCars();
  const titleElement = document.getElementById('title');

  if (titleElement) {
    titleElement.textContent = `Garage (${totalCars})`;
  }
}
