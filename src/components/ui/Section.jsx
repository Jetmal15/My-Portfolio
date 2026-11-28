/** Consistent section wrapper: anchor id, width, and spacing. */
export default function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 sm:py-28 ${className}`}>
      {children}
    </section>
  )
}
