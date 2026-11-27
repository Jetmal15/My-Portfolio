import { Download } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { profile } from '../../data/portfolio.js'

export default function Resume() {
  return (
    <Section id="resume">
      <SectionHeading title="Resume">A one-page summary of my education, skills, and projects.</SectionHeading>
      <Button href={profile.cv} icon={Download} download>Download CV</Button>
      {!profile.cv && <p className="mt-3 text-sm text-mist">The CV file has not been added yet. Put the PDF in public/assets and set its path in src/data/portfolio.js.</p>}
    </Section>
  )
}
