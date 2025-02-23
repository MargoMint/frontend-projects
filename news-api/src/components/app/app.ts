import AppController from '../controller/controller';
import { AppView } from '../view/appView';

class App {
    private controller: AppController;
    private view: AppView;

    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    public start(): void {
        const sourcesElement = document.querySelector('.sources');
        const searchInput = document.querySelector<HTMLInputElement>('#searchInput');

        if (sourcesElement) {
            sourcesElement.addEventListener('click', (e: Event) => {
                this.controller.getNews(e, (data) => this.view.drawNews(data));
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                const query = searchInput.value.toLowerCase();
                this.filterNews(query);
            });
        }

        this.controller.getSources((data) => this.view.drawSources(data));
    }

    private filterNews(query: string): void {
        const newsItems = document.querySelectorAll('.source__item');

        newsItems.forEach((item) => {
            const title = item.querySelector('.source__item-name')?.textContent?.toLowerCase() || '';

            if (title.includes(query)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    }
}

export default App;
