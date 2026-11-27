import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { education } from '../../data/portfolio.js'

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading title="Education" />
      <ol className="space-y-8 border-l border-line pl-6">
        {education.map((e) => (
          <li key={e.title} className="relative">
            <span aria-hidden="true" className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
            <h3 className="text-xl font-medium">{e.title}</h3>
            <p className="text-slate-300">{e.place}</p>
            <p className="text-sm text-mist">{e.period}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
