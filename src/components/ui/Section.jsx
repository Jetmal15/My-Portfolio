/** Consistent section wrapper: anchor id, width, and spacing. */
export default function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-20 ${className}`}>
      {children}
    </section>
  )
}
