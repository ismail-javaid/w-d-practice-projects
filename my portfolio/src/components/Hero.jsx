import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile, roles } from '../data/content'
import Button from './Button'
import SocialLinks from './SocialLinks'

function TypedRole() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(roles[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return undefined
    const current = roles[index]
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1)
          setText(next)
          if (next === current) setDeleting(true)
          return
        }
        const next = current.slice(0, text.length - 1)
        setText(next)
        if (!next) {
          setDeleting(false)
          setIndex((value) => (value + 1) % roles.length)
        }
      },
      deleting ? 48 : text === current ? 1400 : 85,
    )
    return () => clearTimeout(timeout)
  }, [text, deleting, index, reduce])

  return (
    <p className="mt-5 font-mono text-sm tracking-[0.18em] text-brass-2 sm:text-base">
      <span className="sr-only">{profile.role}</span>
      <span aria-hidden="true" className="inline-grid">
        <span className="invisible col-start-1 row-start-1 whitespace-nowrap">Student &amp; Front-End Developer</span>
        <span className="col-start-1 row-start-1 whitespace-nowrap">
          {reduce ? profile.role : text}
          <span className="caret" />
        </span>
      </span>
    </p>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pb-24">
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 top-10 h-[28rem] w-[28rem] rounded-full bg-brass/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#internship"
            className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-brass/10 px-3 py-1.5 text-xs tracking-[0.16em] text-brass-2 uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            Open to a front-end internship
          </a>

          <h1 className="mt-6 font-display text-[3.15rem] leading-[0.92] text-ivory sm:text-7xl lg:text-[5.4rem]">
            <span className="mb-3 block font-sans text-base font-medium tracking-[0.18em] text-mist uppercase sm:text-sm">
              Hi, I'm
            </span>
            Ismail <span className="italic text-brass-2">Javaid</span>
          </h1>

          <TypedRole />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            Building modern web experiences with HTML, CSS, JavaScript, and Tailwind CSS. Currently learning React, Next.js, and Back-End Development.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">View Projects</Button>
            <Button href="#contact" variant="ghost">
              Contact Me
            </Button>
            <Button href={profile.cv} download="Ismail-Javaid-CV.pdf" variant="brass">
              <Download size={16} aria-hidden="true" />
              Download CV
            </Button>
          </div>

          <SocialLinks className="mt-8" />
        </motion.div>

        <div className="lg:col-span-5">
          <div className={`relative mx-auto w-full max-w-[380px] ${reduce ? '' : 'float-slow'}`}>
            <div className="photo-glow absolute -inset-8" />
            <div className="absolute -left-4 top-8 hidden h-24 w-24 rounded-full border border-brass/30 sm:block" />
            <div className="absolute -right-3 bottom-10 hidden h-16 w-16 rounded-full border border-ivory/10 sm:block" />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-brass-2 via-brass/40 to-transparent p-[3px] shadow-[0_30px_80px_rgba(0,0,0,0.45)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(212,180,131,0.18)]">
              <div className="overflow-hidden rounded-[1.85rem] bg-[#eceae6]">
                <img
                  src={profile.photo}
                  alt="Portrait of Ismail Javaid in a black suit and tie"
                  width="768"
                  height="1024"
                  fetchPriority="high"
                  className="aspect-[3/4] w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
            <p className="relative mt-4 text-center font-mono text-[11px] tracking-[0.22em] text-mist uppercase">
              Student · Front-End Developer
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
