import { renderPage } from '../utils/render-page';
import { createNavigation } from '../utils/create-navigation';
import { setupPaginationControls } from '../utils/pagination';

export async function renderWinnersPage(): Promise<void> {
  const navigation = createNavigation(
    () => (window.location.hash = '#/'),
    () => console.log('hello 2'),
  );

  renderPage('Winners', [navigation]);
  await setupPaginationControls();
}
