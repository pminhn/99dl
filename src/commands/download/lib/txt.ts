import * as cheerio from 'cheerio'
import * as fs from 'fs-extra'
import * as path from 'path'
import decode from './decode'

async function fetchTxt(book: Book): Promise<writeRes> {
  const cptMap = new Map<number, string>()
  const { config, ajax } = globalThis
  for (let i = 0; i < book.catalogs.length; i++) {
    const chapter = book.catalogs[i]
    const res = await ajax.get(chapter)
    cptMap.set(i, _parse(res.data))
  }
  const txt = book.catalogs
    .map((_, index) => cptMap.get(index)!)
    .join('\n\n\n\n')
  try {
    const bookFilePath = path.join(
      config.dir,
      `${book.name}-${book.author}.txt`
    )
    if (fs.existsSync(bookFilePath)) fs.removeSync(bookFilePath)
    fs.createFileSync(bookFilePath)
    fs.writeFileSync(bookFilePath, txt)
    return {
      success: true,
    }
  } catch (err) {
    return {
      success: false,
      msg: String(err),
    }
  }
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
