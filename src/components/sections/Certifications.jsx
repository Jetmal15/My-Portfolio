import { ExternalLink, FileBadge } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { certifications } from '../../data/portfolio.js'

export default function Certifications() {
  return (
    <div id="certifications">
      <Reveal as="h3" className="font-display text-2xl font-semibold">Certifications</Reveal>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal as="li" key={c.title} delay={(i % 3) * 80} className="card-hover flex items-start gap-4 rounded-2xl border border-line bg-panel/60 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><FileBadge size={20} aria-hidden="true" /></span>
            <div>
              <h4 className="font-medium leading-snug">{c.title}</h4>
              <p className="mt-0.5 text-sm text-mist">{c.issuer}</p>
              {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-accent hover:text-white">View certificate <ExternalLink size={13} aria-hidden="true" /></a>}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
