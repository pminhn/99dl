import {Args, Command, Flags} from '@oclif/core'
import axios from 'axios'
import fs from 'fs-extra'
import {Listr} from 'listr2'
import path from 'node:path'

import genEpub from '../library/archiver.js'
import fetchBookInfo from '../library/catalog.js'
import {attachCloudflareHandler} from '../library/cloudflare.js'
import fetchCover from '../library/cover.js'
import writeEpub from '../library/epub.js'
import fetchTxt from '../library/txt.js'

export default class Download extends Command {
  static args = {
    bookId: Args.string({description: 'book id to download', required: true}),
  }

  static description = 'Download book with book id.'

  static examples = ['<%= config.bin %> <%= command.id %>']

  static flags = {
    cover: Flags.string({char: 'c', description: 'use custom cover url'}),
    type: Flags.string({
      char: 't',
      default: 'txt',
      description: 'output file type',
      options: ['txt', 'epub'],
    }),
  }

  public async run(): Promise<void> {
    const reg = new RegExp('^[0-9]*$')
    let config: Config
    const {
      args: {bookId},
      flags,
    } = await this.parse(Download)

    // 判断书籍 ID 合法性
    if (!reg.test(bookId)) {
      this.error('Your book ID is incorrect!')
    }

    // 构建全局配置项
    const hasConfig = fs.existsSync(
      path.join(this.config.configDir, 'config.json'),
    )

    if (hasConfig) {
      config = fs.readJsonSync(path.join(this.config.configDir, 'config.json'))
    } else {
      config = {
        baseUrl: 'https://www.99csw.com',
        dir: path.join(this.config.home, '99books'),
        thread: 1,
        timeout: 5000,
        ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/97.0.4692.99 Safari/537.36',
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
      headers: {
        ...config.headers,
        ...(config.cookie && {Cookie: config.cookie}),
        'User-Agent': config.ua,
      },
      timeout: config.timeout,
    })
    attachCloudflareHandler(globalThis.ajax)

    // 指定下载任务
    const tasks = new Listr<Ctx>([
      {
        async task(ctx: Ctx, task) {
          const book = await fetchBookInfo(bookId, flags.cover)
          if (book) {
            ctx.book = book
            task.title = `《${book.name}》`
          } else {
            throw new Error('书籍信息获取失败')
          }
        },
        title: '获取书籍信息',
      },
      {
        enabled: flags.type === 'txt',
        async task(ctx, task) {
          task.title = `拉取章节\t0/${ctx.book!.catalogs.length}`
          ctx.txt = await fetchTxt(ctx.book!, task)
          task.title = '章节获取成功'
        },
        title: '拉取章节',
      },
      {
        enabled: flags.type === 'txt',
        async task(ctx, task) {
          try {
            const bookFilePath = path.join(
              config.dir,
              `${ctx.book!.name}-${ctx.book!.author}.txt`,
            )
            if (fs.existsSync(bookFilePath)) fs.removeSync(bookFilePath)
            fs.createFileSync(bookFilePath)
            fs.writeFileSync(bookFilePath, ctx.txt)
            task.title = '写出成功'
          } catch (error: any) {
            return new Error(error.msg)
          }
        },
        title: '写出文件',
      },
      {
        enabled: flags.type === 'epub',
        async task(ctx, task) {
          const tmpFilePath = path.join(config.dir, bookId)
          if (fs.existsSync(tmpFilePath)) fs.removeSync(tmpFilePath)
          fs.mkdirSync(tmpFilePath)
          fs.createFileSync(path.join(tmpFilePath, 'mimetype'))
          fs.writeFileSync(
            path.join(tmpFilePath, 'mimetype'),
            'application/epub+zip',
          )
          fs.mkdirSync(path.join(tmpFilePath, 'META-INF'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS', 'image'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS', 'css'))
          fs.mkdirSync(path.join(tmpFilePath, 'OPS', 'xhtml'))
        },
        title: '创建临时文件',
      },
      {
        enabled: flags.type === 'epub',
        async task(ctx, task) {
          const res = await fetchCover(ctx.book!)
          if (!res.success) throw new Error(res.msg)
        },
        title: '下载封面',
      },
      {
        enabled: flags.type === 'epub',
        async task(ctx, task) {
          task.title = `写出文件\t0/${ctx.book!.catalogs.length}`
          await writeEpub(ctx.book!, task)
          task.title = '写出成功'
        },
        title: '写出文件',
      },
      {
        enabled: flags.type === 'epub',
        async task(ctx, task) {
          await genEpub(ctx.book!)
        },
        title: '打包文件',
      },
      {
        enabled: flags.type === 'epub',
        async task(ctx, task) {
          const tmpFilePath = path.join(config.dir, bookId)
          if (fs.existsSync(tmpFilePath)) fs.removeSync(tmpFilePath)
        },
        title: '清理工作目录',
      },
      {
        enabled: true,
        async task(ctx, task) {
          task.title = `书籍已下载到 ${config.dir}/${ctx.book!.name}-${
            ctx.book!.author
          }.${flags.type}`
        },
        title: '书籍下载完毕',
      },
    ])

    // 执行任务
    await tasks.run()
  }
}

type Ctx = {
  book: Book | undefined;
  txt: string;
}
