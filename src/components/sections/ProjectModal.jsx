import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { ProjectLinks, ProjectMedia, Tags } from './ProjectCard.jsx'

/** Accessible details dialog: Esc and backdrop close it, focus returns to the opener, page scroll is locked. */
export default function ProjectModal({ project, opener, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const focusable = document.querySelectorAll('#project-dialog a[href], #project-dialog button')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [onClose, opener])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div id="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-2xl overflow-y-auto rounded-3xl border border-line bg-panel shadow-2xl shadow-black/50">
        <div className="relative aspect-[16/8] overflow-hidden bg-ink">
          <ProjectMedia project={project} />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-white backdrop-blur transition hover:bg-ink"><X size={20} aria-hidden="true" /></button>
        </div>
        <div className="p-6 sm:p-8">
          <h3 id="project-title" className="font-display text-2xl font-semibold sm:text-3xl">{project.name}</h3>
          <p className="mt-3 leading-relaxed text-slate-300">{project.description}</p>
          <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Key features</h4>
          <ul className="mt-3 space-y-2 text-slate-300">
            {project.features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{f}</li>)}
          </ul>
          <h4 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Technology</h4>
          <Tags items={project.tech} />
          <div className="mt-7 flex flex-wrap gap-2.5">
            <ProjectLinks project={project} />
            {project.featured && <a href="#case-study" onClick={onClose} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent to-violet px-4 py-2 text-sm font-semibold text-ink">Read the case study</a>}
            {!project.github && !project.demo && !project.featured && <p className="text-sm text-mist">Repository and live demo links have not been added yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
