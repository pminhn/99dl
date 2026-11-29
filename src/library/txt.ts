import decode from './decode.js'

const cptMap = new Map<number, string>()
let taskObj: any
let bookObj: Book
async function fetchTxt(book: Book, task: any): Promise<string> {
  taskObj = task
  bookObj = book
  const {thread} = config

  for (let i = 1; i < thread; i++) {
    let num
    num = i === thread - 1 ? book.catalogs.length % (thread - 1) : Math.floor(book.chapters.length / (thread - 1));
    const chapters = book.chapters.slice(i * num, (i + 1) * num)
    _fetchTask(chapters)
    // const chapter = book.catalogs[i]
    // const res = await ajax.get(chapter)
    // cptMap.set(i, decode(res.data))
    // task.title = `拉取章节\t${i + 1}/${book.catalogs.length}`
  }

  return book.catalogs.map((_, index) => cptMap.get(index)!).join('\n'.repeat(4))
}

async function _fetchTask(chapters: string[]) {
  for (const [i, chapter] of chapters.entries()) {
    const res = await ajax.get(chapter)
    cptMap.set(i, decode(res.data))
    taskObj.title = `拉取章节\t${i + 1}/${bookObj.catalogs.length}`
  }
}

export default fetchTxt
