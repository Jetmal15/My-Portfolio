import { Quote } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import { objective } from '../../data/portfolio.js'

export default function CareerObjective() {
  return (
    <section id="objective" aria-label="Career objective" className="mx-auto w-full max-w-6xl px-5 sm:px-6">
      <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-panel to-raise p-8 sm:p-12">
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/20 blur-3xl" />
        <Quote size={28} className="relative text-accent" aria-hidden="true" />
        <p className="relative mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-accent">Career objective</p>
        <p className="relative mt-4 max-w-3xl font-display text-xl leading-snug text-white sm:text-3xl">{objective}</p>
      </Reveal>
    </section>
  )
}
