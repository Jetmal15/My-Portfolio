import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { achievements } from '../../data/portfolio.js'

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading title="Achievements and awards" />
      {achievements.length === 0 ? (
        <p className="max-w-xl rounded-xl border border-dashed border-line p-5 text-mist">No achievements are listed yet. Add them in src/data/portfolio.js when you have verified details.</p>
      ) : (
        <ul className="space-y-3">{achievements.map((a) => <li key={a.title}>{a.title}</li>)}</ul>
      )}
    </Section>
  )
}
