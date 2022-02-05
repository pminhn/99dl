interface Config {
  dir: string
  ua: string
  baseUrl: string
  timeout: number
  thread: number
}

interface Book {
  bid: string
  name: string
  author: string
  cover: string
  catalogs: Array<string>
  chapters: Array<string>
}

interface writeRes {
  success: boolean
  msg?: string
}
