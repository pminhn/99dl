oclif-hello-world
=================

oclif example Hello World CLI

[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/oclif-hello-world.svg)](https://npmjs.org/package/oclif-hello-world)
[![CircleCI](https://circleci.com/gh/oclif/hello-world/tree/main.svg?style=shield)](https://circleci.com/gh/oclif/hello-world/tree/main)
[![Downloads/week](https://img.shields.io/npm/dw/oclif-hello-world.svg)](https://npmjs.org/package/oclif-hello-world)
[![License](https://img.shields.io/npm/l/oclif-hello-world.svg)](https://github.com/oclif/hello-world/blob/main/package.json)

<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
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
<!-- commands -->
* [`99dl config [FILE]`](#99dl-config-file)
* [`99dl download [FILE]`](#99dl-download-file)
* [`99dl hello PERSON`](#99dl-hello-person)
* [`99dl hello world`](#99dl-hello-world)
* [`99dl help [COMMAND]`](#99dl-help-command)
* [`99dl plugins`](#99dl-plugins)
* [`99dl plugins:inspect PLUGIN...`](#99dl-pluginsinspect-plugin)
* [`99dl plugins:install PLUGIN...`](#99dl-pluginsinstall-plugin)
* [`99dl plugins:link PLUGIN`](#99dl-pluginslink-plugin)
* [`99dl plugins:uninstall PLUGIN...`](#99dl-pluginsuninstall-plugin)
* [`99dl plugins update`](#99dl-plugins-update)

## `99dl config [FILE]`

describe the command here

```
USAGE
  $ 99dl config [FILE] [-n <value>] [-f]

FLAGS
  -f, --force
  -n, --name=<value>  name to print

DESCRIPTION
  describe the command here

EXAMPLES
  $ 99dl config
```

_See code: [dist/commands/config.ts](https://github.com/zsakvo/99dl/blob/v2.0.0/dist/commands/config.ts)_

## `99dl download [FILE]`

describe the command here

```
USAGE
  $ 99dl download [FILE] [-n <value>] [-f]

FLAGS
  -f, --force
  -n, --name=<value>  name to print

DESCRIPTION
  describe the command here

EXAMPLES
  $ 99dl download
```

_See code: [dist/commands/download.ts](https://github.com/zsakvo/99dl/blob/v2.0.0/dist/commands/download.ts)_

## `99dl hello PERSON`

Say hello

```
USAGE
  $ 99dl hello [PERSON] -f <value>

ARGUMENTS
  PERSON  Person to say hello to

FLAGS
  -f, --from=<value>  (required) Whom is saying hello

DESCRIPTION
  Say hello

EXAMPLES
  $ oex hello friend --from oclif
  hello friend from oclif! (./src/commands/hello/index.ts)
```

_See code: [dist/commands/hello/index.ts](https://github.com/zsakvo/99dl/blob/v2.0.0/dist/commands/hello/index.ts)_

## `99dl hello world`

Say hello world

```
USAGE
  $ 99dl hello world

DESCRIPTION
  Say hello world

EXAMPLES
  $ oex hello world
  hello world! (./src/commands/hello/world.ts)
```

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

## `99dl plugins`

List installed plugins.

```
USAGE
  $ 99dl plugins [--core]

FLAGS
  --core  Show core plugins.

DESCRIPTION
  List installed plugins.

EXAMPLES
  $ 99dl plugins
```

_See code: [@oclif/plugin-plugins](https://github.com/oclif/plugin-plugins/blob/v2.0.11/src/commands/plugins/index.ts)_

## `99dl plugins:inspect PLUGIN...`

Displays installation properties of a plugin.

```
USAGE
  $ 99dl plugins:inspect PLUGIN...

ARGUMENTS
  PLUGIN  [default: .] Plugin to inspect.

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Displays installation properties of a plugin.

EXAMPLES
  $ 99dl plugins:inspect myplugin
```

## `99dl plugins:install PLUGIN...`

Installs a plugin into the CLI.

```
USAGE
  $ 99dl plugins:install PLUGIN...

ARGUMENTS
  PLUGIN  Plugin to install.

FLAGS
  -f, --force    Run yarn install with force flag.
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Installs a plugin into the CLI.

  Can be installed from npm or a git url.

  Installation of a user-installed plugin will override a core plugin.

  e.g. If you have a core plugin that has a 'hello' command, installing a user-installed plugin with a 'hello' command
  will override the core plugin implementation. This is useful if a user needs to update core plugin functionality in
  the CLI without the need to patch and update the whole CLI.

ALIASES
  $ 99dl plugins add

EXAMPLES
  $ 99dl plugins:install myplugin 

  $ 99dl plugins:install https://github.com/someuser/someplugin

  $ 99dl plugins:install someuser/someplugin
```

## `99dl plugins:link PLUGIN`

Links a plugin into the CLI for development.

```
USAGE
  $ 99dl plugins:link PLUGIN

ARGUMENTS
  PATH  [default: .] path to plugin

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Links a plugin into the CLI for development.

  Installation of a linked plugin will override a user-installed or core plugin.

  e.g. If you have a user-installed or core plugin that has a 'hello' command, installing a linked plugin with a 'hello'
  command will override the user-installed or core plugin implementation. This is useful for development work.

EXAMPLES
  $ 99dl plugins:link myplugin
```

## `99dl plugins:uninstall PLUGIN...`

Removes a plugin from the CLI.

```
USAGE
  $ 99dl plugins:uninstall PLUGIN...

ARGUMENTS
  PLUGIN  plugin to uninstall

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Removes a plugin from the CLI.

ALIASES
  $ 99dl plugins unlink
  $ 99dl plugins remove
```

## `99dl plugins update`

Update installed plugins.

```
USAGE
  $ 99dl plugins update [-h] [-v]

FLAGS
  -h, --help     Show CLI help.
  -v, --verbose

DESCRIPTION
  Update installed plugins.
```
<!-- commandsstop -->
