import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { skills } from '../../data/portfolio.js'

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading title="Technical skills" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group} className="rounded-xl border border-line bg-panel/60 p-5">
            <h3 className="font-medium">{s.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <li key={i} className="rounded-md border border-line px-2.5 py-1 text-sm text-slate-300">{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
