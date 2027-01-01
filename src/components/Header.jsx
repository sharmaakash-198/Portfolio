
export default function Header() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-3 py-5">
      <a href="#top" className="text-lg font-semibold">Akash Sharma</a>
      <nav className="flex gap-6 text-sm font-medium">
        {['Hardware', 'Software', 'About', 'Contact'].map((name) => (
          <a key={name} href={`#${name.toLowerCase()}`} className="hover:text-link">{name}</a>
        ))}
      </nav>
    </header>
  )
}
