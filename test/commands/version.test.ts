import {runCommand} from '@oclif/test'
import assert from 'node:assert/strict'

describe('version', () => {
  it('prints the package version', async () => {
    const {error, stdout} = await runCommand(['version'], {root: process.cwd()}, {testNodeEnv: 'production'})

    assert.equal(error, undefined)
    assert.match(stdout, /2\.0\.0/)
  })
})
