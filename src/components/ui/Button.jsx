const styles = {
  primary:
    'bg-gradient-to-r from-accent to-violet text-ink font-semibold shadow-[0_10px_30px_-10px_rgb(110_168_255/0.7)] hover:-translate-y-0.5 hover:brightness-110',
  ghost:
    'border border-line bg-white/[0.03] text-slate-100 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-white/[0.06]',
}

export const buttonClass = (variant = 'primary', size = 'md') =>
  `group inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition duration-300 ${
    size === 'lg' ? 'px-6 py-3.5' : size === 'sm' ? 'px-3.5 py-2' : 'px-5 py-3'
  } ${styles[variant]}`

/** A link styled as a button. Without an href it renders as a disabled placeholder instead of a fake link. */
export default function Button({ href, variant = 'primary', size = 'md', icon: Icon, className = '', children, ...rest }) {
  const content = (
    <>
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </>
  )
  if (!href) {
    return (
      <span aria-disabled="true" title="Link not added yet" className={`${buttonClass(variant, size)} cursor-not-allowed opacity-50 ${className}`}>
        {content}
      </span>
    )
  }
  const external = /^https?:/.test(href)
  return (
    <a href={href} className={`${buttonClass(variant, size)} ${className}`} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {content}
    </a>
  )
}
