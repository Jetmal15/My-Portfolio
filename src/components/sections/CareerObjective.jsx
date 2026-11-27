import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { objective } from '../../data/portfolio.js'

export default function CareerObjective() {
  return (
    <Section id="objective" className="pt-0">
      <SectionHeading title="Career objective" />
      <p className="max-w-2xl border-l-2 border-accent pl-5 text-lg leading-relaxed text-slate-300">{objective}</p>
    </Section>
  )
}
