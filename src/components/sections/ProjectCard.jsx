import { Code, ExternalLink, ImageOff } from 'lucide-react'
import Button from '../ui/Button.jsx'

export default function ProjectCard({ project, onDetails }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-panel/60">
      {project.image ? (
        <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" className="aspect-video w-full object-cover" />
      ) : (
        <div className="flex aspect-video items-center justify-center gap-2 bg-ink text-sm text-mist">
          <ImageOff size={16} aria-hidden="true" /> Screenshot to be added
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-medium">{project.name}</h3>
        <p className="mt-2 flex-1 text-slate-300">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((t) => <li key={t} className="rounded-md border border-line px-2 py-0.5 text-xs text-mist">{t}</li>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button href={project.github} variant="ghost" icon={Code}>Code</Button>
          <Button href={project.demo} variant="ghost" icon={ExternalLink}>Live demo</Button>
          <button type="button" onClick={() => onDetails(project)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-accent hover:text-white">View details</button>
        </div>
      </div>
    </article>
  )
}
