import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { about } from '../../data/portfolio.js'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading title="About me" />
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-slate-300">
        {about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </Section>
  )
}
