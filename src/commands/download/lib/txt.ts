import * as cheerio from 'cheerio'
import * as fs from 'fs-extra'
import * as path from 'path'
import decode from './decode'

async function fetchTxt(book: Book, task: any): Promise<string> {
  const cptMap = new Map<number, string>()
  const { config, ajax } = globalThis
  for (let i = 0; i < book.catalogs.length; i++) {
    const chapter = book.catalogs[i]
    const res = await ajax.get(chapter)
    cptMap.set(i, _parse(res.data))
    task.title = `拉取章节\t${i + 1}/${book.catalogs.length}`
  }
  return book.catalogs.map((_, index) => cptMap.get(index)!).join('\n\n\n\n')
}

function _parse(html: string): string {
  const $ = cheerio.load(html, { decodeEntities: false })
  const client = $('meta[name=client]').attr('content')
  const content = $('#content')
  const title = $('h2').text()
  return (
    title +
    '\n\n' +
    decode('<div id="content">' + content.html() + '</div>', client!) +
    '\n\n\n\n'
  )
}

export default fetchTxt
