import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../../data/portfolio.js'
import MobileNavbar from './MobileNavbar.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-semibold tracking-tight">{profile.name}</a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-7 text-sm text-mist">
            {nav.map(([label, href]) => (
              <li key={href}><a href={href} className="transition-colors hover:text-white">{label}</a></li>
            ))}
          </ul>
        </nav>
        <button type="button" className="rounded-md p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
      {open && <MobileNavbar items={nav} onNavigate={() => setOpen(false)} />}
    </header>
  )
}
