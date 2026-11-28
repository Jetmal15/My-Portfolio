import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import { GithubIcon, LinkedinIcon } from '../ui/Icons.jsx'

const YEAR = new Date().getFullYear()
const linkClass = 'grid h-10 w-10 place-items-center rounded-lg border border-line text-mist transition hover:-translate-y-0.5 hover:border-accent hover:text-white'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-sm text-mist sm:px-6 md:flex-row md:justify-between">
        <p>&copy; {YEAR} {profile.name}. All rights reserved.</p>
        <div className="flex items-center gap-2">
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={linkClass}><GithubIcon size={17} /></a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={linkClass}><LinkedinIcon size={17} /></a>}
          {profile.email && <a href={`mailto:${profile.email}`} aria-label="Email" className={linkClass}><Mail size={17} aria-hidden="true" /></a>}
          <a href="#home" aria-label="Back to top" className={linkClass}><ArrowUp size={17} aria-hidden="true" /></a>
        </div>
        <p>Built with React, Vite, and Tailwind CSS.</p>
      </div>
    </footer>
  )
}
