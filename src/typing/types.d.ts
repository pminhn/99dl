type Config = {
  baseUrl: string;
  dir: string;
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
