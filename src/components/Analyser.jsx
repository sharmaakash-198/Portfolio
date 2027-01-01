import { useEffect, useRef, useState } from 'react'
import { encode, sanitize, FRAME_BITS, MAX_CHARS } from '../lib/uart'

const BIT = 16
const HIGH = 34
const LOW = 86

const hex = (code) => '0x' + code.toString(16).toUpperCase().padStart(2, '0')
const shown = (char) => (char === ' ' ? 'space' : char)
const y = (level) => (level ? HIGH : LOW)

export default function Analyser({ initial }) {
  const [text, setText] = useState(initial)
  // The draw-in plays once, on load. Typing redraws the trace at once.
  const [typed, setTyped] = useState(false)
  const { levels, chars } = encode(text)
  const width = levels.length * BIT
  const box = useRef(null)
  // Keep the character just typed in view when the trace is wider than its box.
  const end = chars.length ? (chars[chars.length - 1].start + FRAME_BITS) * BIT : 0
  useEffect(() => {
    if (typed) box.current.scrollLeft = end - box.current.clientWidth
  }, [typed, end])
  const path =
    `M0 ${y(levels[0])}` +
    levels.map((level, i) => `V${y(level)}H${(i + 1) * BIT}`).join('')
  const description = chars.length
    ? `UART frames: ${chars.map((c) => `${shown(c.char)} is ${hex(c.code)}`).join(', ')}`
    : 'Idle UART line'

  return (
    <div className="on-panel rounded-lg bg-panel p-4 text-white sm:p-6">
      <div className="flex gap-3">
        <span aria-hidden="true" className="pt-11 font-mono text-sm text-white/70">TX</span>
        <div ref={box} tabIndex={0} aria-label="Signal trace, scrolls sideways" role="group" className="min-w-0 flex-1 overflow-x-auto pb-2">
          <svg width={width} height="140" viewBox={`0 0 ${width} 140`} role="img" aria-label={description} className="font-mono">
            {chars.map((c, n) => (
              <g key={`${n}-${c.code}`}>
                <rect x={c.start * BIT} y="14" width={FRAME_BITS * BIT - 2} height="126" className="fill-white/5" />
                {/* Start and stop bits are shaded. */}
                {[0, FRAME_BITS - 1].map((i) => (
                  <rect key={i} x={(c.start + i) * BIT} y="24" width={BIT} height="72" className="fill-amber/25" />
                ))}
                {levels.slice(c.start, c.start + FRAME_BITS).map((level, i) => (
                  <text key={i} x={(c.start + i + 0.5) * BIT} y="108" textAnchor="middle" fontSize="11" className="fill-white/60">
                    {level}
                  </text>
                ))}
                <text x={(c.start + FRAME_BITS / 2) * BIT} y="132" textAnchor="middle" fontSize="14" className="fill-white">
                  {`'${shown(c.char)}'  ${hex(c.code)}`}
                </text>
              </g>
            ))}
            <path d={path} pathLength="1" fill="none" strokeWidth="2.5" className={`stroke-trace ${typed ? '' : 'draw'}`} />
            {!typed && <rect x="0" y="24" width="2" height="72" className="cursor fill-amber" style={{ '--span': `${width}px` }} />}
          </svg>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-4">
        <label htmlFor="tx" className="text-sm text-white/80">Type to send</label>
        <input
          id="tx"
          value={text}
          onChange={(e) => {
            setText(sanitize(e.target.value))
            setTyped(true)
          }}
          maxLength={MAX_CHARS}
          autoComplete="off"
          spellCheck="false"
          className="w-48 rounded border border-white/30 bg-transparent px-3 py-1.5 font-mono text-white"
        />
        <p className="text-sm text-white/60">8N1, least significant bit first. Shaded: start and stop bits.</p>
      </div>
    </div>
  )
}
