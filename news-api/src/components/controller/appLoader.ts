import Loader from './loader';

class AppLoader extends Loader {
    constructor() {
        const baseUrl: string = process.env.API_URL ?? '';
        const apiKey: string = process.env.API_KEY ?? '';

        super(baseUrl, { apiKey });
    }
}

export default AppLoader;
