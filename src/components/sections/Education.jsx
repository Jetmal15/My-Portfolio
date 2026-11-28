import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Certifications from './Certifications.jsx'
import Achievements from './Achievements.jsx'
import { education } from '../../data/portfolio.js'

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Education" title="Learning, formally and on my own." />

      <div className="grid gap-5">
        {education.map((e) => (
          <Reveal key={e.title} className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-panel to-raise p-7 sm:p-9">
            <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-violet text-ink"><GraduationCap size={26} aria-hidden="true" /></span>
              <div>
                <h3 className="font-display text-2xl font-semibold">{e.title}</h3>
                <p className="mt-1 flex items-center gap-2 text-slate-300"><MapPin size={15} aria-hidden="true" className="text-accent" />{e.place}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-mist">
                  <span className="inline-flex items-center gap-2"><Calendar size={15} aria-hidden="true" className="text-accent" />{e.period}</span>
                  {e.status && <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">{e.status}</span>}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 space-y-14">
        <Certifications />
        <Achievements />
      </div>
    </Section>
  )
}
