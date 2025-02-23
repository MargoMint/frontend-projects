export interface Source {
    readonly name: string;
    readonly id: string;
}

export interface NewsItem {
    readonly urlToImage: string;
    readonly author: string;
    readonly source: Source;
    readonly publishedAt: string;
    readonly title: string;
    readonly description: string;
    readonly url: string;
}

export interface ApiResponse {
    readonly articles?: NewsItem[];
    readonly sources?: Source[];
}

export enum Endpoint {
    SOURCES = 'sources',
    EVERYTHING = 'everything',
}
