import * as fs from 'fs-extra'
import path from 'path'
import { getContainer, getNav, getPackageOpf, getStyle } from './const'
import decode from './decode'

async function writeEpub(book: Book, task: any) {
  // 写出 package.opf
  _writeFile(
    path.join(config.dir, book.bid, 'OPS', 'package.opf'),
    getPackageOpf(book)
  )

  // 写出 nav
  _writeFile(
    path.join(config.dir, book.bid, 'OPS', 'xhtml', 'nav.xhtml'),
    getNav(book)
  )

  // 写出 style
  _writeFile(
    path.join(config.dir, book.bid, 'OPS', 'css', 'style.css'),
    getStyle()
  )

  // 写出 container
  _writeFile(
    path.join(config.dir, book.bid, 'META-INF', 'container.xml'),
    getContainer()
  )

  // 写出 chapters
  await _writeChapters(book, task)
}

async function _writeChapters(book: Book, task: any) {
  for (let i = 0; i < book.catalogs.length; i++) {
    const chapter = book.catalogs[i]
    const res = await ajax.get(chapter)
    const arr = chapter.split('/')
    const fileName = arr[arr.length - 1].replace('.htm', '.xhtml')
    const filePath = path.join(config.dir, book.bid, 'OPS', 'xhtml', fileName)
    _writeFile(filePath, decode(res.data, true))
    task.title = `写出文件\t${i + 1}/${book.catalogs.length}`
  }
}

function _writeFile(path: string, content: string) {
  fs.createFileSync(path)
  fs.writeFileSync(path, content)
}

export default writeEpub
