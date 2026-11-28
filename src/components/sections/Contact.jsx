import { useState } from 'react'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { buttonClass } from '../ui/Button.jsx'
import { GithubIcon, LinkedinIcon } from '../ui/Icons.jsx'
import { profile } from '../../data/portfolio.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

const FieldError = ({ id, text }) => (text ? <p id={id} className="mt-1.5 text-sm text-red-300">{text}</p> : null)

const linkCard = 'group card-hover flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel/60 px-5 py-4'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const change = (ev) => {
    setValues((p) => ({ ...p, [ev.target.name]: ev.target.value }))
    setSent(false)
  }

  // No back end: a valid message opens the visitor's email app with everything filled in.
  const submit = (ev) => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0 || !profile.email) return
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field = 'mt-1.5 w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-slate-100 placeholder:text-mist/60 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

  return (
    <Section id="contact">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-gradient-to-r from-accent/15 to-violet/15 blur-[110px]" />
      <SectionHeading eyebrow="Contact" title="Let&rsquo;s build something together.">
        I am open to internships, projects, and collaboration. Send me a message and I will get back to you.
      </SectionHeading>

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="space-y-4">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className={linkCard}>
              <span className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><Mail size={20} aria-hidden="true" /></span><span><span className="block text-xs uppercase tracking-widest text-mist">Email</span><span className="break-all font-medium">{profile.email}</span></span></span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-mist transition group-hover:text-white" />
            </a>
          )}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className={linkCard}>
              <span className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><GithubIcon size={20} /></span><span><span className="block text-xs uppercase tracking-widest text-mist">GitHub</span><span className="font-medium">Jetmal15</span></span></span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-mist transition group-hover:text-white" />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkCard}>
              <span className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><LinkedinIcon size={20} /></span><span><span className="block text-xs uppercase tracking-widest text-mist">LinkedIn</span><span className="font-medium">Jetmal Singh</span></span></span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-mist transition group-hover:text-white" />
            </a>
          )}
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={submit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-slate-200">Name</label>
              <input id="name" name="name" autoComplete="name" value={values.name} onChange={change} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" className={field} />
              <FieldError id="name-error" text={errors.name} />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-slate-200">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={change} aria-invalid={Boolean(errors.email)} aria-describedby="email-error" className={field} />
              <FieldError id="email-error" text={errors.email} />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-slate-200">Message</label>
              <textarea id="message" name="message" rows={5} value={values.message} onChange={change} aria-invalid={Boolean(errors.message)} aria-describedby="message-error" className={field} />
              <FieldError id="message-error" text={errors.message} />
            </div>
            <button type="submit" className={`${buttonClass('primary', 'lg')} w-full sm:w-auto`}><Send size={16} aria-hidden="true" />Send message</button>
            <p role="status" className="min-h-5 text-sm text-mist">
              {sent ? 'Your email app should open with the message ready to send. If it did not, use the email address on the left.' : 'This opens your email app with your message filled in.'}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
