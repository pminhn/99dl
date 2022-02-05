import axios from 'axios'
import path from 'path'
import * as fs from 'fs-extra'

async function fetchCover(book: Book): Promise<writeRes> {
  try {
    const coverPath = path.join(
      config.dir,
      book.bid,
      'OPS',
      'image',
      'cover.jpg'
    )
    fs.createFileSync(coverPath)
    const res = await axios.get(book.cover, { responseType: 'stream' })
    const writer = fs.createWriteStream(coverPath)
    await res.data.pipe(writer)
    return {
      success: true,
    }
  } catch (err: any) {
    return {
      success: false,
      msg: String(err),
    }
  }
}

export default fetchCover
