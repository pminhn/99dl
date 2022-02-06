# 99dl

book extractor from 99csw.com

[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/99dl.svg)](https://npmjs.org/package/99dl)
[![Downloads/week](https://img.shields.io/npm/dw/99dl.svg)](https://npmjs.org/package/99dl)
[![License](https://img.shields.io/npm/l/99dl.svg)](https://github.com/zsakvo/99dl/blob/main/package.json)

<!-- toc -->

- [99dl](#99dl)
- [Usage](#usage)
- [Commands](#commands)
<!-- tocstop -->

# Usage

<!-- usage -->

```sh-session
$ npm install -g 99dl
$ 99dl COMMAND
running command...
$ 99dl (--version)
99dl/2.0.0 darwin-x64 node-v16.13.1
$ 99dl --help [COMMAND]
USAGE
  $ 99dl COMMAND
...
```

<!-- usagestop -->

# Commands

> default download directory is $HOME/99books.

<!-- commands -->

- [`99dl download [BOOKID]`](#99dl-download-bookid)
- [`99dl help [COMMAND]`](#99dl-help-command)
- [`99dl version`](#99dl-version)

## `99dl download [BOOKID]`

Download book with book id.

```
USAGE
  $ 99dl download [BOOKID] [-c <value>] [-t txt|epub]

FLAGS
  -c, --cover=<value>    use custom cover url
  -t, --type=(txt|epub)  [default: txt]

DESCRIPTION
  Download book with book id.

EXAMPLES
  $ 99dl download
```

_See code: [src/commands/download.ts](https://github.com/zsakvo/99dl/blob/v2.0.0/src/commands/download.ts)_

## `99dl help [COMMAND]`

Display help for 99dl.

```
USAGE
  $ 99dl help [COMMAND] [-n]

ARGUMENTS
  COMMAND  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for 99dl.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/v5.1.10/src/commands/help.ts)_

## `99dl version`

Show cli version

```
USAGE
  $ 99dl version

DESCRIPTION
  Show cli version
```

_See code: [src/commands/version.ts](https://github.com/zsakvo/99dl/blob/v2.0.0/src/commands/version.ts)_

<!-- commandsstop -->
