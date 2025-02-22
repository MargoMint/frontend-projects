export interface Source {
  name: string;
  id: string;
}

export interface NewsItem {
  urlToImage: string;
  author: string;
  source: Source;
  publishedAt: string;
  title: string;
  description: string;
  url: string;
}

export interface ApiResponse {
  articles?: NewsItem[];
  sources?: Source[];
}
