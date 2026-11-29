import * as cheerio from 'cheerio'

async function fetchBookInfo(
  bid: string,
  cover?: string,
): Promise<Book | undefined> {
  const {ajax} = globalThis
  const bookUrl = `/book/${bid}/index.htm`
  const res = await ajax.get(bookUrl)
  return _parse(bid, res.data, cover)
}

function _parse(bid: string, html: string, cover?: string): Book | undefined {
  const $ = cheerio.load(html)
  const title = $('#dir')
  const logs = $('dd', title)
  const name = $('h2', html).text()
  let author = ''
  const catalogs: string[] = []
  const chapters: string[] = []
  $('a', $('h4', html).first()).each((_, ele) => {
    author += $(ele).text()
  })
  const coverSrc = cover || $('img', html).first().attr('src')
  logs.each((_, elem) => {
    catalogs.push(String($('a', elem).attr('href')))
    chapters.push(String($('a', elem).text()))
  })
  if (
    _isEmpty(name)
    || _isEmpty(author)
    || _isEmpty(coverSrc)
    || catalogs.length === 0
  ) {
    return undefined
  }

  return {
    author,
    bid,
    catalogs,
    chapters,
    cover: coverSrc!.includes('http') ? coverSrc! : 'https:' + coverSrc,
    name,
  }
}

function _isEmpty(str?: string) {
  if (str) {
    return str.length === 0
  }

  return true
}

export default fetchBookInfo
