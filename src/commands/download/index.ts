import { Command, Flags } from '@oclif/core'
import { Listr } from 'listr2'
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

    const tasks = new Listr<Ctx>([
      {
        title: '获取书籍信息',
        task: async (ctx: Ctx, task) => {
          const book = await fetchBookInfo(bookId)
          if (book) {
            ctx.book = book
            task.title = `《${book.name}》`
          } else {
            throw new Error('书籍信息获取失败')
          }
        },
      },
      {
        title: '拉取章节',
        enabled: flags.type === 'txt',
        task: async (ctx, task) => {
          task.title = `拉取章节\t0/${ctx.book!.catalogs.length}`
          ctx.txt = await fetchTxt(ctx.book!, task)
          task.title = '章节获取成功'
        },
      },
      {
        title: '写出文件',
        enabled: flags.type === 'txt',
        task: async (ctx, task) => {
          try {
            const bookFilePath = path.join(
              config.dir,
              `${ctx.book!.name}-${ctx.book!.author}.txt`
            )
            if (fs.existsSync(bookFilePath)) fs.removeSync(bookFilePath)
            fs.createFileSync(bookFilePath)
            fs.writeFileSync(bookFilePath, ctx.txt)
            task.title = '写出成功'
          } catch (err: any) {
            return new Error(err.msg)
          }
        },
      },
    ])
    tasks.run()
  }
}

interface Ctx {
  book: Book | null
  txt: string
}
