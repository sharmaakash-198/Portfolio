// 8N1 UART framing, as in uart_tx.v: idle high, a 0 start bit, eight data bits
// least significant first, and a 1 stop bit.
export const MAX_CHARS = 12
export const FRAME_BITS = 10
const IDLE_BITS = 2

export const sanitize = (text) => text.replace(/[^\x20-\x7e]/g, '').slice(0, MAX_CHARS)

export const frame = (code) => [
  0,
  ...Array.from({ length: 8 }, (_, bit) => (code >> bit) & 1),
  1,
]

export function encode(text) {
  const idle = Array(IDLE_BITS).fill(1)
  const chars = [...sanitize(text)].map((char, i) => ({
    char,
    code: char.charCodeAt(0),
    start: IDLE_BITS + i * FRAME_BITS,
  }))
  return { levels: [...idle, ...chars.flatMap((c) => frame(c.code)), ...idle], chars }
}
