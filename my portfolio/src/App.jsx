import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import About from './components/About'
import Contact from './components/Contact'
import Design from './components/Design'
import Education from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Internship from './components/Internship'
import Learning from './components/Learning'
import Loader from './components/Loader'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const [booting, setBooting] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    if (!booting) return undefined
    const timeout = setTimeout(() => setBooting(false), 1600)
    return () => clearTimeout(timeout)
  }, [booting])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="absolute left-4 top-4 z-[80] -translate-y-24 rounded-full bg-ivory px-4 py-2 text-sm text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <AnimatePresence>{booting ? <Loader /> : null}</AnimatePresence>
      <div className={booting ? 'h-screen overflow-hidden' : 'overflow-x-clip'}>
        <Navbar />
        <main id="main">
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Learning />
          <Projects />
          <Design />
          <Education />
          <Internship />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
