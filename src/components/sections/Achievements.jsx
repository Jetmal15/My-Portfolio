import { Trophy } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { achievements } from '../../data/portfolio.js'

export default function Achievements() {
  if (achievements.length === 0) return null
  return (
    <div id="achievements">
      <Reveal as="h3" className="font-display text-2xl font-semibold">Achievements</Reveal>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {achievements.map((a) => (
          <Reveal as="li" key={a.title} className="card-hover flex items-start gap-4 rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/[0.08] to-violet/[0.08] p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><Trophy size={20} aria-hidden="true" /></span>
            <div>
              <h4 className="font-medium">{a.title}</h4>
              {a.note && <p className="mt-0.5 text-sm text-slate-300">{a.note}</p>}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
