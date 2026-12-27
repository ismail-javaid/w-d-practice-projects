import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0.01 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus()
    } else if (wasOpen.current && window.innerWidth < 1024) {
      menuButtonRef.current?.focus()
    }
    wasOpen.current = open
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition duration-300 ${
        scrolled || open ? 'border-line bg-ink/85 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-brass/50 font-display text-sm text-brass-2">
            IJ
          </span>
          <span className="text-sm font-medium tracking-wide">Ismail Javaid</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? 'true' : undefined}
                className={`text-sm transition hover:text-brass-2 ${
                  active === link.href ? 'text-brass-2' : 'text-mist'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={profile.cv}
            download="Ismail-Javaid-CV.pdf"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/15 px-4 text-sm text-ivory transition hover:border-brass hover:text-brass-2"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
        </div>

        <button
          type="button"
          ref={menuButtonRef}
          className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[4.5rem] bottom-0 z-30 overflow-y-auto border-t border-line bg-ink px-5 py-6 lg:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  aria-current={active === link.href ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-3 py-3 text-lg text-ivory hover:bg-white/[0.04]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.cv}
            download="Ismail-Javaid-CV.pdf"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-5 text-sm font-medium text-ink"
          >
            <Download size={16} aria-hidden="true" />
            Download CV
          </a>
        </div>
      ) : null}
    </header>
  )
}
