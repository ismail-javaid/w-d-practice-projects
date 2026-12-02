import { ArrowUpRight } from 'lucide-react'

const styles = {
  primary: 'bg-ivory text-ink hover:bg-brass-2',
  ghost: 'border border-ivory/15 bg-white/[0.03] text-ivory hover:border-brass hover:text-brass-2',
  brass: 'bg-brass text-ink hover:bg-brass-2',
}

export default function Button({
  href,
  children,
  variant = 'primary',
  download,
  external = false,
  className = '',
}) {
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      {external ? <ArrowUpRight size={16} aria-hidden="true" /> : null}
    </a>
  )
}
