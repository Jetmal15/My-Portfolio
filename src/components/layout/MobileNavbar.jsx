import { Download } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import Button from '../ui/Button.jsx'

export default function MobileNavbar({ open, items, active, onNavigate }) {
  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      inert={!open}
      className={`absolute inset-x-0 top-full border-b border-white/[0.07] bg-ink px-5 pb-6 pt-3 shadow-2xl shadow-black/60 transition duration-300 lg:hidden ${open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}`}
    >
      <ul className="space-y-1">
        {items.map(([label, href]) => {
          const isActive = active === href.slice(1)
          return (
            <li key={href}>
              <a href={href} onClick={onNavigate} aria-current={isActive ? 'true' : undefined} className={`flex items-center justify-between rounded-xl px-4 py-3 text-lg transition-colors ${isActive ? 'bg-white/[0.06] text-white' : 'text-slate-300 hover:bg-white/[0.04]'}`}>
                {label}
                {isActive && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gradient-to-r from-accent to-violet" />}
              </a>
            </li>
          )
        })}
      </ul>
      <Button href={profile.cv} icon={Download} download className="mt-4 w-full" onClick={onNavigate}>Download Resume</Button>
    </nav>
  )
}
