# 99dl

book extractor from 99csw.com

[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/99dl.svg)](https://npmjs.org/package/99dl)
[![Downloads/week](https://img.shields.io/npm/dw/99dl.svg)](https://npmjs.org/package/99dl)
[![License](https://img.shields.io/npm/l/99dl.svg)](https://github.com/pminhn/99dl/blob/main/package.json)

<!-- toc -->

- [99dl](#99dl)
- [Usage](#usage)
- [Cloudflare check](#cloudflare-check)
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

# Cloudflare check

`99csw.com` may show a Cloudflare security check. When that happens, `99dl` briefly opens a local Chrome or Edge window to complete the check and then retries the request automatically. If neither browser is installed, or the check cannot be completed, you can supply the values manually in the config file:

```json
{
  "cookie": "cf_clearance=...; PHPSESSID=...",
  "ua": "Mozilla/5.0 (...) Chrome/... Safari/537.36"
}
```

The `cookie` and `ua` must come from the same browser session. Find them in your browser after visiting `https://www.99csw.com`, then copy them into the config file. Optional extra request headers can be set with `headers`.

Config file locations:

- Windows: `%LOCALAPPDATA%\99dl\config.json`
- macOS: `~/Library/Application Support/99dl/config.json`
- Linux: `~/.config/99dl/config.json`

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

_See code: [src/commands/download.ts](https://github.com/pminhn/99dl/blob/v2.0.0/src/commands/download.ts)_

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

_See code: [src/commands/version.ts](https://github.com/pminhn/99dl/blob/v2.0.0/src/commands/version.ts)_

<!-- commandsstop -->

| ![Vibe-coded](Vibe-coded.png) | ![works-on-my-machine](works-on-my-machine.png) |
|:---:|:---:|
