import axios from 'axios'
import fs from 'fs-extra'
import path from 'node:path'

async function fetchCover(book: Book): Promise<writeRes> {
  try {
    const coverPath = path.join(
      config.dir,
      book.bid,
      'OPS',
      'image',
      'cover.jpg',
    )
    fs.createFileSync(coverPath)
    const res = await axios.get(book.cover, {responseType: 'stream'})
    const writer = fs.createWriteStream(coverPath)
    await res.data.pipe(writer)
    return {
      success: true,
    }
  } catch (error: any) {
    return {
      msg: String(error),
      success: false,
    }
  }
}

export default fetchCover
