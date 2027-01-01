import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import About from './components/About'
import Contact from './components/Contact'
import Panel from './components/Panel'
import Project from './components/Project'
import Toolbox from './components/Toolbox'
import { hardware, software, building, other } from './data/projects'

const blocks = [
  { id: 'about', label: 'About me: Akash Sharma' },
  { id: 'hardware', label: 'Hardware', note: 'UART in Verilog, 8051 motor control', thumbs: hardware },
  { id: 'software', label: 'Software + AI', note: 'A finance app you can talk to, and more', thumbs: software },
  { id: 'now', label: 'Now', note: 'Software intern at Arrise, Noida' },
  { id: 'toolbox', label: 'Toolbox', note: 'Verilog to Spring Boot' },
  { id: 'contact', label: 'Say hello', note: 'Email, GitHub, LinkedIn, resume' },
]

// The open block lives in the URL, so it can be shared and Back closes it.
function useOpenBlock() {
  const read = () => window.location.hash.slice(1)
  const [open, setOpen] = useState(read)

  useEffect(() => {
    const sync = () => setOpen(read())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const show = (id) => {
    window.history.pushState({ panel: true }, '', `#${id}`)
    setOpen(id)
  }
  const close = () => {
    if (!read()) return
    if (window.history.state?.panel) window.history.back()
    else window.history.replaceState(null, '', window.location.pathname)
    setOpen('')
  }
  return [open, show, close]
}

function App() {
  const [open, show, close] = useOpenBlock()
  const panel = (id, title, children) => (
    <Panel id={id} title={title} open={open === id} onClose={close}>{children}</Panel>
  )

  return (
    <>
      <h1 className="sr-only">Akash Sharma, hardware and software engineer in the making</h1>
      <main className="die">
        {blocks.map(({ id, label, note, thumbs }) => (
          <button key={id} type="button" aria-label={label} onClick={() => show(id)} className={`block-${id} die-block`}>
            {id === 'about' ? (
              <>
                <img src="/akash-photo.jpg" alt="" className="portrait" />
                <span className="name-plate">
                  <span className="name">Akash<br />Sharma</span>
                  <span className="note">Software engineer building toward hardware. You&rsquo;re inside my chip: open any block.</span>
                </span>
              </>
            ) : (
              <>
                {thumbs && (
                  <span className="thumbs">
                    {thumbs.map(({ title, images }) => <img key={title} src={images[0].src} alt="" />)}
                  </span>
                )}
                <span className="label">{label}</span>
                <span className="note">{note}</span>
              </>
            )}
          </button>
        ))}
      </main>

      {panel('about', 'About me', <About />)}
      {panel('hardware', 'Hardware', (
        <>
          {hardware.map((project) => <Project key={project.title} {...project} />)}
          {building.map(({ title, note }) => (
            <p key={title} className="border-l-4 border-gold pl-4"><strong>Currently building: {title}.</strong> {note}</p>
          ))}
        </>
      ))}
      {panel('software', 'Software + AI', (
        <>
          {software.map((project) => <Project key={project.title} {...project} />)}
          <h3 className="mt-4 text-2xl font-bold">Also built</h3>
          <ul className="mt-3 space-y-3">
            {other.map(({ title, note, href }) => (
              <li key={title}>
                <a href={href} target="_blank" rel="noreferrer" className="font-bold text-gold underline underline-offset-4">{title}</a>
                <span className="block text-white/80">{note}</span>
              </li>
            ))}
          </ul>
        </>
      ))}
      {panel('now', 'Now', (
        <div className="space-y-4 text-lg">
          <p>I&rsquo;m a Software Engineer Intern at Arrise Solutions in Noida.</p>
          <p>Outside work I&rsquo;m building projects around microcontrollers, semiconductors and AI software, on the way to a hardware + software engineering role.</p>
        </div>
      ))}
      {panel('toolbox', 'Toolbox', <Toolbox />)}
      {panel('contact', 'Say hello', <Contact />)}
      <Analytics />
    </>
  )
}

export default App
