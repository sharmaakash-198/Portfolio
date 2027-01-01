import { useEffect, useRef, useState } from 'react'
import Entry from './Entry'
import { timeline } from '../data/timeline'

const FILTERS = [['all', 'Everything'], ['hardware', 'Hardware'], ['software', 'Software and AI'], ['work', 'Experience']]

export default function Timeline() {
  const [filter, setFilter] = useState('all')
  const list = useRef(null)
  const entries = timeline.filter((e) => filter === 'all' || e.kind === filter)

  // The trace fills as you scroll past it.
  useEffect(() => {
    const el = list.current
    const update = () => {
      const { top, height } = el.getBoundingClientRect()
      const done = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - top) / height))
      el.style.setProperty('--done', done)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [filter])

  // Each entry powers up when it comes into view. Without this effect (no
  // observer, or reduced motion) everything is simply visible.
  useEffect(() => {
    const el = list.current
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('reveal')
    const seen = new IntersectionObserver(
      (hits) => hits.forEach((hit) => {
        if (!hit.isIntersecting) return
        hit.target.classList.add('in')
        seen.unobserve(hit.target)
      }),
      { rootMargin: '0px 0px -15% 0px' },
    )
    el.querySelectorAll('.entry').forEach((item) => seen.observe(item))
    return () => seen.disconnect()
  }, [filter])

  return (
    <section id="journey" className="wrap py-16">
      <h2 className="text-center text-4xl font-bold sm:text-5xl">My journey</h2>
      <p className="mt-3 text-center text-white/70">Newest first. Scroll to power it up.</p>
      <div role="group" aria-label="Filter the journey" className="mt-6 flex flex-wrap justify-center gap-2">
        {FILTERS.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`pill ${filter === id ? 'pill-solid' : ''}`}>
            {label}
          </button>
        ))}
      </div>
      <ol ref={list} className="timeline">
        {entries.map((entry, i) => (
          <Entry key={`${filter}-${entry.title}`} entry={entry} side={i % 2 ? 'right' : 'left'} />
        ))}
      </ol>
    </section>
  )
}
