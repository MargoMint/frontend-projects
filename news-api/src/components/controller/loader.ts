import { ApiResponse, Endpoint } from '../models/types';

enum HttpMethod {
    GET = 'GET',
    POST = 'POST',
}

interface RequestParams {
    endpoint: Endpoint;
    options?: Record<string, string>;
}

class Loader {
    private readonly baseLink: string;
    private readonly options: Record<string, string>;

    constructor(baseLink: string, options: Record<string, string>) {
        this.baseLink = baseLink;
        this.options = options;
    }

    private errorHandler(res: Response): Response {
        if (!res.ok) {
            if (res.status === 401 || res.status === 404)
                console.log(`Sorry, but there is ${res.status} error: ${res.statusText}`);
            throw Error(res.statusText);
        }
        return res;
    }

    private makeUrl(endpoint: Endpoint, options: Record<string, string> = {}): string {
        const urlOptions = { ...this.options, ...options };
        const params = new URLSearchParams(urlOptions).toString();
        return `${this.baseLink}${endpoint}?${params}`;
    }

    public getResp<T extends ApiResponse>(
        { endpoint, options = {} }: RequestParams,
        callback = (data: T) => {
            void data;
            console.error('No callback for GET response');
        }
    ): void {
        fetch(this.makeUrl(endpoint, options), { method: HttpMethod.GET })
            .then(this.errorHandler)
            .then((res) => res.json() as Promise<T>)
            .then(callback)
            .catch((err: unknown) => console.error(err));
    }
}

export default Loader;
