const styles = {
  primary: 'bg-accent text-ink hover:bg-white',
  ghost: 'border border-line text-slate-200 hover:border-accent hover:text-white',
}

export const buttonClass = (variant = 'primary') =>
  `inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${styles[variant]}`

/** A link styled as a button. Without an href it renders as a disabled placeholder instead of a fake link. */
export default function Button({ href, variant = 'primary', icon: Icon, children, ...rest }) {
  const content = (
    <>
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </>
  )
  if (!href) {
    return (
      <span aria-disabled="true" title="Link not added yet" className={`${buttonClass(variant)} cursor-not-allowed opacity-50`}>
        {content}
      </span>
    )
  }
  const external = /^https?:/.test(href)
  return (
    <a href={href} className={buttonClass(variant)} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {content}
    </a>
  )
}
