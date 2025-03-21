import AppController from '../controller/controller';
import { NewsResponse, SourcesResponse } from '../controller/controller';
import { AppView } from '../view/appView';

class App {
    private controller: AppController;
    private view: AppView;

    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    start(): void {
        const sourcesElement = document.querySelector('.sources');
        const searchInput = document.querySelector<HTMLInputElement>('#searchInput');

        if (sourcesElement) {
            sourcesElement.addEventListener('click', (e: Event) => {
                this.controller.getNews(e, (data: NewsResponse) => this.view.drawNews(data));
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                const query = searchInput.value.toLowerCase();
                this.filterNews(query);
            });
        }

        this.controller.getSources((data: SourcesResponse) => this.view.drawSources(data));
    }

    private filterNews(query: string): void {
        const newsItems = document.querySelectorAll('.source__item');
        let hasVisibleItems = false;

        newsItems.forEach((item: Element) => {
            const title = item.querySelector('.source__item-name')?.textContent?.toLowerCase() || '';

            if (title.includes(query)) {
                item.classList.remove('hidden');
                hasVisibleItems = true;
            } else {
                item.classList.add('hidden');
            }
        });
        this.updateNoResultsMessage(!hasVisibleItems);
    }

    private updateNoResultsMessage(isNoResults: boolean): void {
        const noResultsMessage = document.querySelector('.no-results-message') as HTMLElement;
        if (noResultsMessage) {
            noResultsMessage.style.display = isNoResults ? 'block' : 'none';
        }
    }
}

export default App;
