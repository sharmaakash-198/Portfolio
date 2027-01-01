import { useState } from 'react'

const KIND = { hardware: 'Hardware', software: 'Software and AI', work: 'Experience' }

export default function Entry({ entry, side }) {
  const { when, kind, title, stack, text, images = [], links = [] } = entry
  const [shown, setShown] = useState(0)
  const picture = images[shown]

  return (
    <li className={`entry entry-${side} kind-${kind}`}>
      <span className="node" aria-hidden="true" />
      <p className="when">{when}</p>
      <article className="card">
        {picture && (
          <a href={picture.src} target="_blank" rel="noreferrer" className="shot">
            <img src={picture.src} alt={picture.alt} loading="lazy" />
          </a>
        )}
        {images.length > 1 && (
          <div className="flex gap-2 px-5 pt-3">
            {images.map(({ src, alt }, i) => (
              <button key={src} type="button" onClick={() => setShown(i)} aria-pressed={i === shown} aria-label={`Show: ${alt}`} className="thumb">
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
        <div className="p-5">
          <p className="tag">{KIND[kind]}</p>
          <h3 className="mt-2 text-2xl font-bold leading-tight">{title}</h3>
          {stack && <p className="mt-1 text-sm text-gold">{stack}</p>}
          <p className="mt-3 text-white/85">{text}</p>
          {links.length > 0 && (
            <p className="mt-4 flex flex-wrap gap-2">
              {links.map(({ label, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="pill text-sm">{label}</a>
              ))}
            </p>
          )}
        </div>
      </article>
    </li>
  )
}
