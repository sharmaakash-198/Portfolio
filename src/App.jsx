import { Analytics } from '@vercel/analytics/react'
import { About, Skills } from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Hero from './components/Hero'
import Timeline from './components/Timeline'

const NAV = [['about', 'About'], ['journey', 'Journey'], ['education', 'Education'], ['skills', 'Skills'], ['contact', 'Contact']]

function App() {
  return (
    <>
      <nav className="nav">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-3">
          <a href="#top" className="text-lg font-bold">Akash Sharma</a>
          <div className="flex gap-4 text-sm font-medium sm:gap-5">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-gold">{label}</a>)}
          </div>
        </div>
      </nav>
      <Hero />
      <main>
        <About />
        <Timeline />
        <Education />
        <Skills />
        <section id="contact" className="wrap py-16">
          <h2 className="mb-8 text-4xl font-bold sm:text-5xl">Say hello</h2>
          <Contact />
        </section>
      </main>
      <footer className="wrap border-t border-white/15 py-8 text-sm text-white/60">© {new Date().getFullYear()} Akash Sharma</footer>
      <Analytics />
    </>
  )
}

export default App
