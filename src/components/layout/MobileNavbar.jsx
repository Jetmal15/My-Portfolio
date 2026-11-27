export default function MobileNavbar({ items, onNavigate }) {
  return (
    <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-ink px-6 py-4 md:hidden">
      <ul className="space-y-1">
        {items.map(([label, href]) => (
          <li key={href}>
            <a href={href} onClick={onNavigate} className="block rounded-md px-3 py-2 text-slate-200 hover:bg-panel">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
