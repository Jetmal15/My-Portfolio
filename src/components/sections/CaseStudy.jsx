import { AlertTriangle, ArrowDown, CheckCircle2, Lightbulb, ShieldCheck } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { caseStudy as c } from '../../data/portfolio.js'

const Label = ({ children }) => <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</h3>

export default function CaseStudy() {
  return (
    <Section id="case-study">
      <SectionHeading eyebrow="Case study" title={c.project}>{c.overview}</SectionHeading>

      {/* Screenshot */}
      {c.screenshots?.map((s) => (
        <Reveal as="figure" key={s.title} className="overflow-hidden rounded-3xl border border-line bg-panel p-2 shadow-2xl shadow-accent/5 sm:p-3">
          <img src={s.image} alt={s.title} loading="lazy" className="w-full rounded-2xl" />
          <figcaption className="px-3 pb-2 pt-3 text-sm text-mist">{s.title}</figcaption>
        </Reveal>
      ))}

      {/* Problem / Solution */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Reveal className="rounded-2xl border border-line bg-panel/60 p-7">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-400/10 text-red-300"><AlertTriangle size={20} aria-hidden="true" /></span>
          <h3 className="mt-4 font-display text-xl font-medium">The problem</h3>
          <p className="mt-2 leading-relaxed text-slate-300">{c.problem}</p>
        </Reveal>
        <Reveal delay={100} className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/[0.08] to-violet/[0.08] p-7">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Lightbulb size={20} aria-hidden="true" /></span>
          <h3 className="mt-4 font-display text-xl font-medium">The solution</h3>
          <p className="mt-2 leading-relaxed text-slate-300">{c.solution}</p>
        </Reveal>
      </div>

      {/* Workflow */}
      <Reveal className="mt-14">
        <Label>Application workflow</Label>
        <ol className="mt-5 grid gap-3 lg:grid-cols-5">
          {c.workflow.map((step, i) => (
            <li key={step} className="relative flex items-center gap-4 rounded-2xl border border-line bg-panel/60 p-4 lg:flex-col lg:items-start lg:gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-violet font-display text-sm font-bold text-ink">{i + 1}</span>
              <span className="font-medium text-slate-100">{step}</span>
              {i < c.workflow.length - 1 && <ArrowDown aria-hidden="true" size={16} className="absolute -bottom-[1.15rem] left-8 z-10 text-accent lg:hidden" />}
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Stack + process */}
      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <Reveal>
          <Label>Technology stack</Label>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.stack.map((s) => <li key={s} className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200">{s}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <Label>Development process</Label>
          <ul className="mt-4 space-y-3 text-slate-300">
            {c.process.map((s) => <li key={s} className="flex gap-3"><CheckCircle2 size={18} aria-hidden="true" className="mt-1 shrink-0 text-accent" />{s}</li>)}
          </ul>
        </Reveal>
      </div>

      {/* Security */}
      {c.security && (
        <div className="mt-14">
          <Reveal><Label>Security considerations</Label></Reveal>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {c.security.map(([title, text], i) => (
              <Reveal key={title} delay={(i % 2) * 90} className="flex gap-4 rounded-2xl border border-line bg-panel/60 p-5">
                <ShieldCheck size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <h4 className="font-medium">{title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* Challenges */}
      <div className="mt-14">
        <Reveal><Label>Challenges and solutions</Label></Reveal>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {c.challenges.map(([problem, fix], i) => (
            <Reveal key={problem} delay={i * 90} className="card-hover rounded-2xl border border-line bg-panel/60 p-6">
              <h4 className="font-display text-lg font-medium">{problem}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{fix}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Outcome */}
      <Reveal className="mt-14 rounded-3xl border border-line bg-gradient-to-br from-panel to-raise p-7 sm:p-10">
        <Label>Outcome</Label>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl">{c.outcomes}</p>
      </Reveal>
    </Section>
  )
}
