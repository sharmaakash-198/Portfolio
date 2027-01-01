export default function Project({ title, stack, points, images, links }) {
  return (
    <article className="border-t border-white/15 py-8 first:border-0 first:pt-0">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-1 text-sm text-gold">{stack}</p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-white/90">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <p className="mt-4 flex flex-wrap gap-3">
        {links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="pill">
            {link.label}
          </a>
        ))}
      </p>
      <div className="mt-5 grid items-start gap-4 sm:grid-cols-2">
        {images.map(({ src, alt, width, height }) => (
          <a key={src} href={src} target="_blank" rel="noreferrer" className={`block overflow-hidden rounded-lg bg-white ${images.length === 1 ? 'sm:col-span-2' : ''}`}>
            <img src={src} alt={alt} width={width} height={height} loading="lazy" className="h-auto w-full" />
          </a>
        ))}
      </div>
    </article>
  )
}
