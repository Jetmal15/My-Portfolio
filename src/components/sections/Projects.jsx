import { useState } from 'react'
import { X } from 'lucide-react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../../data/portfolio.js'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <Section id="projects">
      <SectionHeading title="Projects">Things I have built while learning full-stack development and machine learning.</SectionHeading>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => <ProjectCard key={p.id} project={p} onDetails={setSelected} />)}
      </div>
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="project-title" onClick={() => setSelected(null)} onKeyDown={(e) => e.key === 'Escape' && setSelected(null)}>
          <div className="max-h-full w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-panel p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h3 id="project-title" className="text-2xl font-medium">{selected.name}</h3>
              <button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close details" className="rounded-md p-1 text-mist hover:text-white"><X size={20} aria-hidden="true" /></button>
            </div>
            <p className="mt-3 text-slate-300">{selected.description}</p>
            <h4 className="mt-5 font-medium">Features</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-300">
              {selected.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        </div>
      )}
    </Section>
  )
}
