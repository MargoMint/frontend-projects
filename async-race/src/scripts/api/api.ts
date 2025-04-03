import { updateCars } from '../utils/pagination';
import { updateGarageTitle } from '../utils/update-title';

const BASE_URL = 'http://127.0.0.1:3000';

export type Car = {
  id: number;
  name: string;
  color: string;
};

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
  const car = response.json();
  await updateCars();
  return car;
}

export async function getTotalCars(): Promise<number> {
  const response = await fetch(`${BASE_URL}/garage`);
  if (!response.ok) throw new Error('Error loading total car count');
  const cars = await response.json();
  return cars.length;
}
