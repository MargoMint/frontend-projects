import { renderPage } from '../utils/render-page';
import { createNavigation } from '../utils/create-navigation';
import { updateCars } from '../utils/pagination';
import { setupPaginationControls } from '../utils/pagination';
import { createCarContainer } from '../elements/race-table';

export function renderGaragePage(): void {
  const navigation = createNavigation(
    () => console.log('hello'),
    () => (window.location.hash = '#winners'),
  );

  renderPage('Garage', [navigation]);

  createCarContainer();

  updateCars();
  setupPaginationControls();
}
