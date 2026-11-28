import { Download, FileText } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import { profile } from '../../data/portfolio.js'

export default function Resume() {
  return (
    <section id="resume" aria-label="Resume" className="mx-auto w-full max-w-6xl px-5 sm:px-6">
      <Reveal className="glass flex flex-col items-start gap-6 rounded-3xl p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="flex items-start gap-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent/20 to-violet/20 text-accent"><FileText size={26} aria-hidden="true" /></span>
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">Want the full picture?</h2>
            <p className="mt-1.5 text-mist">A summary of my education, skills, training, and projects.</p>
            {!profile.cv && <p className="mt-2 text-sm text-mist">The CV file has not been added yet. Put the PDF in src/assets and set its path in src/data/portfolio.js.</p>}
          </div>
        </div>
        <Button href={profile.cv} icon={Download} size="lg" download="Jetmal-Singh-Resume.pdf" className="w-full sm:w-auto">Download Resume</Button>
      </Reveal>
    </section>
  )
}
