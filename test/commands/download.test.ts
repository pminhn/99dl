import {runCommand} from '@oclif/test'
import assert from 'node:assert/strict'

describe('download', () => {
  it('shows the download command help', async () => {
    const {error, stdout} = await runCommand(['help', 'download'], {root: process.cwd()}, {testNodeEnv: 'production'})

    assert.equal(error, undefined)
    assert.match(stdout, /Download book with book id/)
    assert.match(stdout, /--type/)
  })
})
