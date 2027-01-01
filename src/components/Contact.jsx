import { useState } from 'react'
import emailjs from '@emailjs/browser'

const EMAIL = 'akash.sharma.nitkkr@gmail.com'
const EMPTY = { name: '', email: '', message: '' }
const FIELD = 'mt-1 w-full rounded-lg border border-white/30 bg-white/5 px-3 py-2 text-white'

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
    <div className="grid gap-10 sm:grid-cols-2">
      <div>
        <p className="text-lg">If you&rsquo;re working on something where hardware meets software, I&rsquo;d like to hear about it.</p>
        <ul className="mt-5 flex flex-wrap gap-3">
          <li><a href={`mailto:${EMAIL}`} className="pill">Email</a></li>
          <li><a href="https://github.com/sharmaakash-198" target="_blank" rel="noreferrer" className="pill">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/itsmeakashsharma/" target="_blank" rel="noreferrer" className="pill">LinkedIn</a></li>
          <li><a href="/resume.pdf" download="Akash_Sharma_Resume.pdf" className="pill">Download resume</a></li>
        </ul>
        <p className="mt-4 break-all text-white/70">{EMAIL}</p>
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
        <button type="submit" disabled={status === 'sending'} className="rounded-full bg-gold px-7 py-2.5 font-bold text-die hover:bg-white disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" className="text-sm">
          {status === 'sent' && 'Message sent. Thank you.'}
          {status === 'failed' && `The message didn’t send. Please email ${EMAIL} instead.`}
        </p>
      </form>
    </div>
  )
}
