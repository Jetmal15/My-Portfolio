import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, children, className = '' }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${className}`}>
      {eyebrow && (
        <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-accent to-violet" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{children}</p>}
    </Reveal>
  )
}
