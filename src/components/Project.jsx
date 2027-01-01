
export default function Project({ title, stack, points, images, links }) {
  return (
    <article className="mt-12 first-of-type:mt-8">
      <div className="max-w-2xl">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-ink/70">{stack}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/90">
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <p className="mt-3 flex flex-wrap gap-5">
          {links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-link">
              {link.label}
            </a>
          ))}
        </p>
      </div>
      <div className={`mt-5 grid items-start gap-4 ${images.length > 1 ? 'sm:grid-cols-[2fr_1fr]' : 'max-w-3xl'}`}>
        {images.map(({ src, alt, width, height }) => (
          <a key={src} href={src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded border border-ink/15 bg-white">
            <img src={src} alt={alt} width={width} height={height} loading="lazy" className="h-auto w-full" />
          </a>
        ))}
      </div>
    </article>
  )
}
