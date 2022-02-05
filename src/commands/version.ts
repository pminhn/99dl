import { Command } from '@oclif/core'

export default class Version extends Command {
  static description = 'Show cli version'
  public async run(): Promise<void> {
    this.log(`${this.config.version}`)
  }
}
