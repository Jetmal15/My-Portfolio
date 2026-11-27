import { useState } from 'react'
import { Code, Link2, Mail } from 'lucide-react'
import Button, { buttonClass } from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { profile } from '../../data/portfolio.js'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

const FieldError = ({ id, text }) => (text ? <p id={id} className="mt-1 text-sm text-red-300">{text}</p> : null)

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [ok, setOk] = useState(false)

  const change = (ev) => {
    setValues((p) => ({ ...p, [ev.target.name]: ev.target.value }))
    setOk(false)
  }
  const submit = (ev) => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    setOk(Object.keys(found).length === 0)
  }

  const field = 'mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-slate-100 placeholder:text-mist'
  return (
    <Section id="contact">
      <SectionHeading title="Contact">Reach out about internships, projects, or collaboration.</SectionHeading>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-3">
          <Button href={profile.email ? `mailto:${profile.email}` : null} variant="ghost" icon={Mail}>{profile.email ?? 'Email'}</Button>
          <div className="flex flex-wrap gap-3">
            <Button href={profile.github} variant="ghost" icon={Code}>GitHub</Button>
            <Button href={profile.linkedin} variant="ghost" icon={Link2}>LinkedIn</Button>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm text-slate-300">Name</label>
            <input id="name" name="name" autoComplete="name" value={values.name} onChange={change} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" className={field} />
            <FieldError id="name-error" text={errors.name} />
          </div>
          <div>
            <label htmlFor="email" className="text-sm text-slate-300">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={change} aria-invalid={Boolean(errors.email)} aria-describedby="email-error" className={field} />
            <FieldError id="email-error" text={errors.email} />
          </div>
          <div>
            <label htmlFor="message" className="text-sm text-slate-300">Message</label>
            <textarea id="message" name="message" rows={5} value={values.message} onChange={change} aria-invalid={Boolean(errors.message)} aria-describedby="message-error" className={field} />
            <FieldError id="message-error" text={errors.message} />
          </div>
          <button type="submit" className={buttonClass('primary')}>Check message</button>
          {ok && <p role="status" className="text-sm text-slate-300">Your message looks valid, but sending is not set up yet, so nothing was delivered. Use the email or profile links instead.</p>}
        </form>
      </div>
    </Section>
  )
}
