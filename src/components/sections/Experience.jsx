import { Briefcase, GraduationCap } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { experience } from '../../data/portfolio.js'

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Training and internships.">
        Hands-on experience alongside my degree.
      </SectionHeading>

      <ol className="relative ml-3 space-y-8 border-l border-line pl-8 sm:ml-5 sm:pl-12">
        {experience.map((e, i) => {
          const Icon = e.type === 'Training' ? GraduationCap : Briefcase
          return (
            <Reveal as="li" key={e.title} delay={i * 90} className="relative">
              <span aria-hidden="true" className={`absolute -left-[2.9rem] top-5 grid h-9 w-9 place-items-center rounded-full border sm:-left-[4.15rem] sm:h-10 sm:w-10 ${e.pending ? 'border-line bg-ink text-mist' : 'border-accent/60 bg-ink text-accent shadow-[0_0_24px_-4px_rgb(110_168_255/0.6)]'}`}>
                <Icon size={17} />
              </span>
              <div className={`rounded-2xl border p-6 ${e.pending ? 'border-dashed border-line bg-transparent' : 'card-hover border-line bg-panel/60'}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">{e.type}</span>
                  {e.period && <span className="text-sm text-mist">{e.period}</span>}
                </div>
                <h3 className="mt-3 font-display text-xl font-medium">{e.title}</h3>
                {e.org && <p className="text-slate-300">{e.org}{e.place ? `, ${e.place}` : ''}</p>}
                {e.points?.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {e.points.map((p) => <li key={p} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>)}
                  </ul>
                )}
                {e.pending && <p className="mt-2 text-sm text-mist">Details to be added.</p>}
              </div>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}
