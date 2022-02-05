"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const cheerio = (0, tslib_1.__importStar)(require("cheerio"));
const decode_1 = (0, tslib_1.__importDefault)(require("./decode"));
async function fetchTxt(book, task) {
    const cptMap = new Map();
    const { config, ajax } = globalThis;
    for (let i = 0; i < book.catalogs.length; i++) {
        const chapter = book.catalogs[i];
        const res = await ajax.get(chapter);
        cptMap.set(i, _parse(res.data));
        task.title = `拉取章节\t${i + 1}/${book.catalogs.length}`;
    }
    return book.catalogs.map((_, index) => cptMap.get(index)).join('\n\n\n\n');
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
