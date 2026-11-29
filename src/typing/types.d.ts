type Config = {
  baseUrl: string;
  cookie?: string;
  dir: string;
  headers?: Record<string, string>;
  thread: number;
  timeout: number;
  ua: string;
}

type Book = {
  author: string;
  bid: string;
  catalogs: string[];
  chapters: string[];
  cover: string;
  name: string;
}

type writeRes = {
  msg?: string;
  success: boolean;
}
