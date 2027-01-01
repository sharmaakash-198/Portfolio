import assert from 'node:assert/strict'
import { test } from 'node:test'
import { encode, frame, sanitize } from '../src/lib/uart.js'

test("frame: start bit, data LSB first, stop bit", () => {
  assert.deepEqual(frame(0x41), [0, 1, 0, 0, 0, 0, 0, 1, 0, 1])
})

test('sanitize keeps printable ASCII, at most 12 characters', () => {
  assert.equal(sanitize('héllo 👋 नम'), 'hllo  ')
  assert.equal(sanitize('abcdefghijklmnop'), 'abcdefghijkl')
  assert.equal(sanitize('a\tb\nc'), 'abc')
})

test('an empty string is just an idle line', () => {
  assert.deepEqual(encode(''), { levels: [1, 1, 1, 1], chars: [] })
})

test('frames sit back to back between two idle bits', () => {
  const { levels, chars } = encode('AB')
  assert.equal(levels.length, 24)
  assert.deepEqual(chars[1], { char: 'B', code: 0x42, start: 12 })
  assert.deepEqual(levels.slice(chars[1].start, chars[1].start + 10), frame(0x42))
})
