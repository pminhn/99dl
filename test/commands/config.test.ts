import {runCommand} from '@oclif/test'
import assert from 'node:assert/strict'

describe('help', () => {
  it('lists the available commands', async () => {
    const {error, stdout} = await runCommand(['help'], {root: process.cwd()}, {testNodeEnv: 'production'})

    assert.equal(error, undefined)
    assert.match(stdout, /download/)
    assert.match(stdout, /version/)
  })
})
