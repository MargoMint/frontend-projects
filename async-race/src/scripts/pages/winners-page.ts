import { renderPage } from '../utils/render-page';
import { createNavigation, navigateTo } from '../utils/create-navigation';
import { setupPaginationControls } from '../utils/pagination';

export async function renderWinnersPage(): Promise<void> {
  const navigation = createNavigation(
    () => navigateTo('#/'),
    () => navigateTo('#winners'),
  );

  renderPage('Winners', [navigation]);
  await setupPaginationControls();
}
