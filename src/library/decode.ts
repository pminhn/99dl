import * as cheerio from 'cheerio'

import {getHtml} from './const.js'

let box: any; let client: string; let epub: boolean; let star: number

const base64 = {
  decode(a: any) {
    let b = (d = '')
    for (var i = 0; i < a.length; i++) {
      if (a.substr(i, 1) == '=') {
        break
      }

      const c = this.map.indexOf(a.charAt(i)).toString(2)
      d
        += {
          1: '00000', 2: '0000', 3: '000', 4: '00', 5: '0', 6: '',
        }[c.length]
        + c
    }

    var d: any = d.match(/[0-1]{8}/g)
    for (var i = 0; i < d.length; i++) {
      b += String.fromCharCode(Number.parseInt(d[i], 2))
    }

    return b
  },
  map: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
}

function _load(): string | string[] {
  const nodes = []
  const e = base64.decode(client).split(/[A-Z]+%/)
  let j = 0
  for (const [i, element] of e.entries()) {
    const numTmp = parseInt(element)
    if (numTmp < 3) {
      nodes[numTmp] = box
      .children()
      .eq(i + star)
      .text()
      j++
    } else {
      nodes[numTmp - j] = box
      .children()
      .eq(i + star)
      .text()
      j += 2
    }
  }

  const result: string | string[] = epub ? [] : ''
  for (const node of nodes) {
    epub ? (result as string[]).push(node) : node + '\n'
  }

  return result
}

function _init(a: any) {
  box = a
  for (let i = 0; i < box.children().length; i++) {
    if (box.children()[i].name == 'h2') {
      star = i + 1
    }

    if (
      box.children()[i].name == 'div'
      && box.children()[i].attribs.class != 'chapter'
    ) {
      break
    }
  }

  return _load()
}

function decode(html: string, isEpub = false): string {
  let $ = cheerio.load(html)
  const key = $('meta[name=client]').attr('content')
  client = key!
  epub = isEpub
  const content = $('#content')
  const title = $('h2').text()
  $ = cheerio.load('<div id="content">' + content.html() + '</div>')
  $(
    'abbr,bdi,command,footer,keygen,mark,strike,acronym,bdo,big,site,code,dfn,kbd,q,s,samp,tt,u,var,cite,details,figure',
  ).remove()
  const contentString = _init($('#content'))
  return epub
    ? getHtml(title, contentString as string[])
    : `${title}\n\n${contentString}`
}

export default decode
