import { Command, Flags } from '@oclif/core'
import axios from 'axios'
import * as fs from 'fs-extra'
import * as path from 'path'
import fetchBookInfo from './lib/catalog'
import fetchTxt from './lib/txt'

export default class Download extends Command {
  static description = 'Download book with book id.'

  static examples = ['<%= config.bin %> <%= command.id %>']

  static args = [
    {
      name: 'bookId',
    },
  ]

  static flags = {
    // flag with a value (-n, --name=VALUE)
    name: Flags.string({ char: 'n', description: 'name to print' }),
    type: Flags.enum({
      char: 't',
      default: 'txt',
      options: ['txt', 'epub', 'mobi'],
    }),
  }

  public async run(): Promise<void> {
    const reg = new RegExp('^[0-9]*$')
    let config: Config
    const {
      args: { bookId },
      flags,
    } = await this.parse(Download)

    // 判断书籍 ID 合法性
    if (!reg.test(bookId)) {
      this.error('Your book ID is incorrect!')
    }

    // 构建全局配置项
    const hasConfig = fs.existsSync(
      path.join(this.config.configDir, 'config.json')
    )

    if (hasConfig) {
      config = fs.readJsonSync(path.join(this.config.configDir, 'config.json'))
    } else {
      config = {
        dir: path.join(this.config.home, '99books'),
        baseUrl: 'https://www.99csw.com',
        timeout: 5000,
        ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/97.0.4692.99 Safari/537.36',
        thread: 1,
      }
      fs.createFileSync(path.join(this.config.configDir, 'config.json'))
      fs.writeJsonSync(path.join(this.config.configDir, 'config.json'), config)
    }

    globalThis.config = config

    // 初始化下载文件夹
    if (!fs.existsSync(config.dir)) fs.mkdirSync(config.dir)

    // 构建全局 axios 实例
    globalThis.ajax = axios.create({
      baseURL: config.baseUrl,
      timeout: config.timeout,
      headers: {
        'User-Agent': config.ua,
      },
    })
    console.log('Fetching Book Info...')
    const book = await fetchBookInfo(bookId)
    if (!book) this.error('Book not found!')

    // 根据 flag 触发对应的下载
    switch (flags.type) {
      case 'txt':
        const res = await fetchTxt(book)
        if (res.success) {
          this.log('Download success!')
          this.exit(0)
        } else {
          this.warn(res.msg!)
        }
        break
    }
  }
}
