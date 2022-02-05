import archiver from 'archiver'
import * as fs from 'fs-extra'
import path from 'path'

async function genEpub(book: Book) {
  const epubFile = fs.createWriteStream(
    path.join(config.dir, `${book.name}-${book.author}.epub`)
  )
  const archive = archiver('zip', {
    zlib: { level: 9 },
  })
  archive.pipe(epubFile)
  archive.directory(path.join(config.dir, book.bid, 'OPS'), 'OPS')
  archive.directory(path.join(config.dir, book.bid, 'META-INF'), 'META-INF')
  archive.append(
    fs.createReadStream(path.join(config.dir, book.bid, 'mimetype')),
    { name: 'mimetype' }
  )
  await archive.finalize()
}

export default genEpub
