import { ExternalLink } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { certifications } from '../../data/portfolio.js'

export default function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading title="Certifications and courses" />
      <div className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c) => (
          <div key={c.title} className="rounded-xl border border-line bg-panel/60 p-5">
            <h3 className="font-medium">{c.title}</h3>
            <p className="text-sm text-mist">{c.issuer}</p>
            {c.url ? (
              <a href={c.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-accent hover:text-white">View certificate <ExternalLink size={14} aria-hidden="true" /></a>
            ) : (
              <p className="mt-3 text-sm text-mist">Certificate link to be added.</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}
