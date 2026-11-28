import { ArrowUpRight, ExternalLink, HeartPulse, PawPrint } from 'lucide-react'
import { GithubIcon } from '../ui/Icons.jsx'
import Reveal from '../ui/Reveal.jsx'

const covers = { heart: HeartPulse, paw: PawPrint }

/** Real screenshot when there is one, otherwise a clearly generated cover (never a stock photo). */
export function ProjectMedia({ project, className = '' }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" className={`h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 ${className}`} />
  }
  const Icon = covers[project.cover] ?? HeartPulse
  return (
    <div role="img" aria-label={`${project.name} cover artwork`} className={`relative grid h-full w-full place-items-center overflow-hidden bg-gradient-to-br from-raise via-panel to-ink ${className}`}>
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-violet/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-accent/25 blur-3xl" />
      <span className="relative grid h-20 w-20 place-items-center rounded-3xl border border-white/10 bg-white/[0.05] text-accent transition-transform duration-700 group-hover:scale-110"><Icon size={36} aria-hidden="true" /></span>
      <span className="absolute bottom-3 left-4 text-[0.65rem] uppercase tracking-widest text-mist/80">Cover artwork</span>
    </div>
  )
}

export function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((t) => <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300">{t}</li>)}
    </ul>
  )
}

const linkBtn = 'inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm text-slate-200 transition hover:border-accent hover:text-white'

export function ProjectLinks({ project }) {
  return (
    <>
      {project.github && <a href={project.github} target="_blank" rel="noreferrer" className={linkBtn}><GithubIcon size={15} />Code</a>}
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className={linkBtn}><ExternalLink size={15} aria-hidden="true" />Live demo</a>}
    </>
  )
}

export function FeaturedProject({ project, onDetails }) {
  return (
    <Reveal as="article" className="group overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-panel to-raise/60 transition-colors duration-300 hover:border-accent/50">
      {/* Ratio matches the real screenshot so nothing is cropped */}
      <div className="relative aspect-[1568/680] overflow-hidden bg-ink">
        <ProjectMedia project={project} />
        <span className="absolute bottom-4 left-4 rounded-full bg-gradient-to-r from-accent to-violet px-3 py-1 text-xs font-semibold text-ink shadow-lg">Featured project</span>
      </div>
      <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{project.name}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{project.description}</p>
          <div className="mt-6"><Tags items={project.tech} /></div>
        </div>
        <div className="flex flex-col">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Key features</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{f}</li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <button type="button" onClick={(e) => onDetails(project, e.currentTarget)} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-violet px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110">View details <ArrowUpRight size={15} aria-hidden="true" /></button>
            <a href="#case-study" className={linkBtn}>Read case study</a>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function ProjectCard({ project, onDetails, delay = 0 }) {
  return (
    <Reveal as="article" delay={delay} className="group card-hover flex flex-col overflow-hidden rounded-2xl border border-line bg-panel/60">
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <ProjectMedia project={project} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{project.description}</p>
        <div className="mt-5"><Tags items={project.tech} /></div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button type="button" onClick={(e) => onDetails(project, e.currentTarget)} className="inline-flex items-center gap-2 rounded-lg bg-white/[0.06] px-3.5 py-2 text-sm font-medium text-white transition hover:bg-white/10">View details <ArrowUpRight size={15} aria-hidden="true" /></button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </Reveal>
  )
}
