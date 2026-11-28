import { useCallback, useState } from 'react'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProjectCard, { FeaturedProject } from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import { projects } from '../../data/portfolio.js'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const open = useCallback((project, opener) => setSelected({ project, opener }), [])
  const close = useCallback(() => setSelected(null), [])

  const featured = projects.find((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <Section id="projects">
      <SectionHeading eyebrow="Featured projects" title="Things I have built.">
        Practical applications from my full-stack and machine learning work.
      </SectionHeading>

      {featured && <FeaturedProject project={featured} onDetails={open} />}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {others.map((p, i) => <ProjectCard key={p.id} project={p} onDetails={open} delay={i * 100} />)}
      </div>

      {selected && <ProjectModal project={selected.project} opener={selected.opener} onClose={close} />}
    </Section>
  )
}
