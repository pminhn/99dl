"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cheerio = require("cheerio");
const fs = require("fs-extra");
const path = require("path");
const decode_1 = require("./decode");
async function fetchTxt(book) {
    const cptMap = new Map();
    const { config, ajax } = globalThis;
    for (let i = 0; i < book.catalogs.length; i++) {
        const chapter = book.catalogs[i];
        const res = await ajax.get(chapter);
        cptMap.set(i, _parse(res.data));
    }
    const txt = book.catalogs
        .map((_, index) => cptMap.get(index))
        .join('\n\n\n\n');
    try {
        const bookFilePath = path.join(config.dir, `${book.name}-${book.author}.txt`);
        if (fs.existsSync(bookFilePath))
            fs.removeSync(bookFilePath);
        fs.createFileSync(bookFilePath);
        fs.writeFileSync(bookFilePath, txt);
        return {
            success: true,
        };
    }
    catch (err) {
        return {
            success: false,
            msg: String(err),
        };
    }
}
function _parse(html) {
    const $ = cheerio.load(html, { decodeEntities: false });
    const client = $('meta[name=client]').attr('content');
    const content = $('#content');
    const title = $('h2').text();
    return (title +
        '\n\n' +
        (0, decode_1.default)('<div id="content">' + content.html() + '</div>', client) +
        '\n\n\n\n');
}
exports.default = fetchTxt;
