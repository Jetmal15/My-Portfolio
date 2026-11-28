import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../../data/portfolio.js'
import useActiveSection from '../../hooks/useActiveSection.js'
import useScrollProgress from '../../hooks/useScrollProgress.js'
import MobileNavbar from './MobileNavbar.jsx'

// Sections that have no nav link of their own highlight the link they belong to.
const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'case-study', 'experience', 'education', 'resume', 'contact']
const ALIAS = { 'case-study': 'projects', resume: 'education' }

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { progress, scrolled } = useScrollProgress()
  const current = useActiveSection(SECTION_IDS)
  const active = ALIAS[current] ?? current

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'border-b border-white/[0.07] bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#home" className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-violet text-sm font-bold text-ink transition-transform duration-300 group-hover:rotate-6">JS</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map(([label, href]) => {
              const isActive = active === href.slice(1)
              return (
                <li key={href}>
                  <a href={href} aria-current={isActive ? 'true' : undefined} className={`relative block rounded-lg px-3.5 py-2 transition-colors ${isActive ? 'text-white' : 'text-mist hover:text-white'}`}>
                    {label}
                    <span aria-hidden="true" className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-gradient-to-r from-accent to-violet transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white/[0.03] lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <MobileNavbar open={open} items={nav} active={active} onNavigate={() => setOpen(false)} />

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-transparent">
        <div className="h-full origin-left bg-gradient-to-r from-accent to-violet" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  )
}
