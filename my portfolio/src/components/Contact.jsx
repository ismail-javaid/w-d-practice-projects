import { useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data/content'
import Button from './Button'
import { WhatsAppIcon } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `${profile.emailHref}?subject=${subject}&body=${body}`
  }

  async function onCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Contact"
          intro="Email and WhatsApp open your own apps. The form opens your email client pre-filled with your message."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-white/[0.03] p-5 transition hover:border-brass/40">
                <a href={profile.emailHref} className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ivory text-ink">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs tracking-[0.16em] text-mist uppercase">Email</span>
                    <span className="mt-1 block break-all text-ivory">{profile.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ivory/15 px-3.5 text-xs text-ivory transition hover:border-brass hover:text-brass-2"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-4 rounded-3xl border border-line bg-white/[0.03] p-5 transition hover:border-brass/40"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1f6b45] text-ivory">
                  <WhatsAppIcon />
                </span>
                <span>
                  <span className="block text-xs tracking-[0.16em] text-mist uppercase">WhatsApp</span>
                  <span className="mt-1 block text-ivory">{profile.phone}</span>
                </span>
              </a>
              <div className="rounded-3xl border border-line p-5">
                <p className="text-sm text-mist">GitHub and LinkedIn</p>
                <SocialLinks className="mt-4" />
                <div className="mt-5">
                  <Button href={profile.cv} download="Ismail-Javaid-CV.pdf" variant="ghost">
                    Download CV
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
              <h3 className="font-display text-3xl text-ivory">Send an email</h3>
              <div className="mt-6 space-y-4">
                <label className="block text-sm text-mist" htmlFor="name">
                  Name
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-2 w-full rounded-2xl border border-ivory/10 bg-ink px-4 py-3 text-ivory outline-none focus:border-brass"
                  />
                </label>
                <label className="block text-sm text-mist" htmlFor="email">
                  Your email
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-2 w-full rounded-2xl border border-ivory/10 bg-ink px-4 py-3 text-ivory outline-none focus:border-brass"
                  />
                </label>
                <label className="block text-sm text-mist" htmlFor="message">
                  Message
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    className="mt-2 w-full resize-y rounded-2xl border border-ivory/10 bg-ink px-4 py-3 text-ivory outline-none focus:border-brass"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-ivory px-5 text-sm font-medium text-ink transition hover:bg-brass-2"
              >
                Send email
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
