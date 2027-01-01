import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { hardware, software, other } from '../src/data/projects.js'

test('every project picture exists in public/', () => {
  for (const { src } of [...hardware, ...software].flatMap((p) => p.images)) {
    assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src)
  }
})

test('every project link is https', () => {
  const links = [...hardware, ...software].flatMap((p) => p.links).concat(other)
  for (const { href } of links) assert.match(href, /^https:\/\//)
})
