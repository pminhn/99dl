"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const cheerio = (0, tslib_1.__importStar)(require("cheerio"));
let client, box, star;
const base64 = {
    map: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
    decode: function (a) {
        var b = (d = '');
        for (var i = 0; i < a.length; i++) {
            if (a.substr(i, 1) == '=') {
                break;
            }
            var c = this.map.indexOf(a.charAt(i)).toString(2);
            d +=
                { 1: '00000', 2: '0000', 3: '000', 4: '00', 5: '0', 6: '' }[c.length] +
                    c;
        }
        var d = d.match(/[0-1]{8}/g);
        for (var i = 0; i < d.length; i++) {
            b += String.fromCharCode(parseInt(d[i], 2));
        }
        return b;
    },
};
function _load() {
    let nodes = [];
    var e = base64.decode(client).split(/[A-Z]+%/);
    var j = 0;
    for (var i = 0; i < e.length; i++) {
        const numTmp = parseInt(e[i]);
        if (numTmp < 3) {
            nodes[numTmp] = box
                .children()
                .eq(i + star)
                .text();
            j++;
        }
        else {
            nodes[numTmp - j] = box
                .children()
                .eq(i + star)
                .text();
            j = j + 2;
        }
    }
    let result = '';
    for (var s = 0; s < nodes.length; s++) {
        result += nodes[s] + '\n';
    }
    return result;
}
function _init(a) {
    box = a;
    for (var i = 0; i < box.children().length; i++) {
        if (box.children()[i].name == 'h2') {
            star = i + 1;
        }
        if (box.children()[i].name == 'DIV' &&
            box.children()[i].attribs.class != 'chapter') {
            break;
        }
    }
    return _load();
}
function decode(html, key) {
    var $ = cheerio.load(html, { decodeEntities: false });
    $('abbr,bdi,command,footer,keygen,mark,strike,acronym,bdo,big,site,code,dfn,kbd,q,s,samp,tt,u,var,cite,details,figure').remove();
    client = key;
    return _init($('#content'));
}
exports.default = decode;
