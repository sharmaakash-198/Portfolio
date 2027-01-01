import Project from './Project'
import { hardware, software, building, other } from '../data/projects'

const Heading = ({ children }) => <h2 className="text-3xl font-semibold tracking-tight">{children}</h2>

export default function Work() {
  return (
    <>
      <section id="hardware" className="section">
        <Heading>Hardware</Heading>
        {hardware.map((project) => <Project key={project.title} {...project} />)}
        {building.map(({ title, note }) => (
          <p key={title} className="mt-10 max-w-2xl border-l-4 border-amber pl-4">
            <strong>Currently building: {title}.</strong> {note}
          </p>
        ))}
      </section>

      <section id="software" className="section">
        <Heading>Software and AI</Heading>
        {software.map((project) => <Project key={project.title} {...project} />)}
      </section>

      <section className="section">
        <Heading>Other work</Heading>
        <ul className="mt-6 divide-y divide-ink/10">
          {other.map(({ title, note, href }) => (
            <li key={title} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <a href={href} target="_blank" rel="noreferrer" className="inline-link">{title}</a>
              <p className="text-ink/80">{note}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
