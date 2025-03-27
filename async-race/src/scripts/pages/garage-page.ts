import { renderPage } from '../utils/render-page';
import { createNavigation } from '../utils/create-navigation';

export function renderGaragePage(): void {
  const navigation = createNavigation(
    () => console.log('hello'),
    () => (window.location.hash = '#winners'),
  );

  renderPage('Garage', [navigation]);
}
