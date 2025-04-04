import { renderPage } from '../utils/render-page';
import { createNavigation } from '../utils/create-navigation';
import { updateCars } from '../utils/pagination';
import { setupPaginationControls } from '../utils/pagination';
import { createCarContainer } from '../elements/race-table';
import { createCarForms } from '../elements/car-form';
import { createPageIndicator } from '../utils/page-indicator';
import { getTotalCars } from '../api/api';
import { createActionButtons } from '../utils/generate-hundred-cars';

export async function renderGaragePage(): Promise<void> {
  const totalCars = await getTotalCars();

  const navigation = createNavigation(
    () => console.log('hello'),
    () => (window.location.hash = '#winners'),
  );

  renderPage(`Garage (${totalCars})`, [navigation]);

  const page = document.querySelector('.page');
  if (page) {
    page.append(createCarForms(), createActionButtons(), createPageIndicator());
  }

  createCarContainer();

  await updateCars();
  await setupPaginationControls();
}
