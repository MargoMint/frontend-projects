import { renderPage } from '../utils/render-page';
import { createNavigation } from '../utils/create-navigation';
import { updateCars } from '../utils/pagination';
import { setupPaginationControls } from '../utils/pagination';
import { createCarContainer } from '../elements/race-table';
import { createCarForms } from '../api/car-form';
import { createPageIndicator } from '../utils/page-indicator';

export async function renderGaragePage(): Promise<void> {
  const navigation = createNavigation(
    () => console.log('hello'),
    () => (window.location.hash = '#winners'),
  );

  renderPage('Garage', [navigation]);

  const page = document.querySelector('.page');
  if (page) {
    page.append(createCarForms(), createPageIndicator());
  }

  createCarContainer();

  await updateCars();
  await setupPaginationControls();
}
