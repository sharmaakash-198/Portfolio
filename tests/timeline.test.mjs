import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { timeline } from '../src/data/timeline.js'

test('newest first', () => {
  const dates = timeline.map((e) => e.sort)
  assert.deepEqual(dates, [...dates].sort().reverse())
})

test('every picture exists in public/ and every link is https', () => {
  for (const entry of timeline) {
    for (const { src } of entry.images ?? []) {
      assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src)
    }
    for (const { href } of entry.links ?? []) assert.match(href, /^https:\/\//)
  }
})
