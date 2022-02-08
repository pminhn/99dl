import { Command, Flags } from '@oclif/core'
import { Listr } from 'listr2'
import axios from 'axios'
import * as fs from 'fs-extra'
import * as path from 'path'
import fetchBookInfo from '../library/catalog'
import fetchTxt from '../library/txt'
import fetchCover from '../library/cover'
import writeEpub from '../library/epub'
import genEpub from '../library/archiver'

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
    cover: Flags.string({ char: 'c', description: 'use custom cover url' }),
    type: Flags.enum({
      char: 't',
      default: 'txt',
      options: ['txt', 'epub'],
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

    // 指定下载任务
    const tasks = new Listr<Ctx>([
      {
        title: '获取书籍信息',
        task: async (ctx: Ctx, task) => {
          const book = await fetchBookInfo(bookId, flags.cover)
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
      {
        title: '创建临时文件',
        enabled: flags.type === 'epub',
        task: async (ctx, task) => {
          const tmpFilePath = path.join(config.dir, bookId)
          if (fs.existsSync(tmpFilePath)) fs.removeSync(tmpFilePath)
          fs.mkdirSync(tmpFilePath)
          fs.createFileSync(path.join(tmpFilePath, 'mimetype'))
          fs.writeFileSync(
            path.join(tmpFilePath, 'mimetype'),
            'application/epub+zip'
          )
          fs.mkdirSync(path.join(tmpFilePath, 'META-INF'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS', 'image'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS', 'css'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS', 'xhtml'))
        },
      },
      {
        title: '下载封面',
        enabled: flags.type === 'epub',
        task: async (ctx, task) => {
          const res = await fetchCover(ctx.book!)
          if (!res.success) throw new Error(res.msg)
        },
      },
      {
        title: '写出文件',
        enabled: flags.type === 'epub',
        task: async (ctx, task) => {
          task.title = `写出文件\t0/${ctx.book!.catalogs.length}`
          await writeEpub(ctx.book!, task)
          task.title = '写出成功'
        },
      },
      {
        title: '打包文件',
        enabled: flags.type === 'epub',
        task: async (ctx, task) => {
          await genEpub(ctx.book!)
        },
      },
      {
        title: '清理工作目录',
        enabled: flags.type === 'epub',
        task: async (ctx, task) => {
          const tmpFilePath = path.join(config.dir, bookId)
          if (fs.existsSync(tmpFilePath)) fs.removeSync(tmpFilePath)
        },
      },
      {
        title: '书籍下载完毕',
        enabled: true,
        task: async (ctx, task) => {
          task.title = `书籍已下载到 ${config.dir}/${ctx.book!.name}-${
            ctx.book!.author
          }.${flags.type}`
        },
      },
    ])

    // 执行任务
    await tasks.run()
  }
}

interface Ctx {
  book: Book | null
  txt: string
}
