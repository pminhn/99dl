interface Config {
  dir: string
  ua: string
  baseUrl: string
  timeout: number
  thread: number
}

interface Book {
  name: string
  author: string
  cover: string
  catalogs: Array<string>
}

interface writeRes {
  success: boolean
  msg?: string
}
