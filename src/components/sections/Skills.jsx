import { BarChart3, Code2, Database, LayoutDashboard, Server, Sparkles, Wrench } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { skills } from '../../data/portfolio.js'

const icons = {
  'Programming Languages': Code2,
  'Frontend Development': LayoutDashboard,
  'Backend Development': Server,
  Databases: Database,
  'Data Science and Machine Learning': BarChart3,
  'AI and Generative AI (areas of interest)': Sparkles,
  'Developer Tools': Wrench,
}

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Technical skills" title="The tools I build with.">
        Grouped by what I use them for. No made-up percentages, just the technologies I work with.
      </SectionHeading>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => {
          const Icon = icons[g.group] ?? Code2
          return (
            <Reveal key={g.group} delay={(i % 3) * 80} className="card-hover rounded-2xl border border-line bg-panel/60 p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="font-display text-lg font-medium leading-tight">{g.group}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.group} skills`}>
                {g.items.map((item) => (
                  <li key={item} className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-accent/60 hover:text-white">{item}</li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
