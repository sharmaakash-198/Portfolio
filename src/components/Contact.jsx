import { useState } from 'react'
import emailjs from '@emailjs/browser'

const EMAIL = 'akash.sharma.nitkkr@gmail.com'
const EMPTY = { name: '', email: '', message: '' }
const FIELD = 'mt-1 w-full rounded border border-ink/30 bg-white px-3 py-2'

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        'service_4c6sxrd',
        'template_qq204ak',
        {
          from_name: form.name,
          name: form.name,
          from_email: form.email,
          user_email: form.email,
          reply_to: form.email,
          message: form.message,
          to_name: 'Akash Sharma',
          to_email: 'thebatista.sharma@gmail.com',
        },
        'TgB7o9lXcw8Kb0Lh8',
      )
      setForm(EMPTY)
      setStatus('sent')
    } catch (error) {
      console.error('Contact form failed:', error?.status ?? error)
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="section">
      <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
      <div className="mt-8 grid gap-10 sm:grid-cols-2">
        <div>
          <p className="text-lg">If you&rsquo;re working on something where hardware meets software, I&rsquo;d like to hear about it.</p>
          <ul className="mt-5 space-y-2">
            <li><a href={`mailto:${EMAIL}`} className="inline-link break-all">{EMAIL}</a></li>
            <li><a href="https://github.com/sharmaakash-198" target="_blank" rel="noreferrer" className="inline-link">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/itsmeakashsharma/" target="_blank" rel="noreferrer" className="inline-link">LinkedIn</a></li>
            <li><a href="/resume.pdf" download="Akash_Sharma_Resume.pdf" className="inline-link">Download resume</a></li>
          </ul>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-medium">
            Name
            <input name="name" value={form.name} onChange={change} required autoComplete="name" className={FIELD} />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input type="email" name="email" value={form.email} onChange={change} required autoComplete="email" className={FIELD} />
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" value={form.message} onChange={change} required rows="5" className={FIELD} />
          </label>
          <button type="submit" disabled={status === 'sending'} className="rounded bg-ink px-6 py-2.5 font-medium text-white hover:bg-panel disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status" className="text-sm">
            {status === 'sent' && 'Message sent. Thank you.'}
            {status === 'failed' && `The message didn’t send. Please email ${EMAIL} instead.`}
          </p>
        </form>
      </div>
    </section>
  )
}
