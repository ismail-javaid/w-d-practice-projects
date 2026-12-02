import Button from './Button'
import Reveal from './Reveal'

export default function Internship() {
  return (
    <section id="internship" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-brass/25 bg-[#17140f] px-6 py-12 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brass/15 blur-3xl" />
            <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">07 / Internship</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight text-ivory md:text-6xl">
              Open to Front-End Development Internship Opportunities
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
              I am looking for an opportunity to apply my frontend development skills, gain professional experience, collaborate with developers, and contribute to real-world projects while continuously improving my technical abilities.
            </p>
            <div className="mt-8">
              <Button href="#contact">Contact Me</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
