import { about, facts } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="About" title="About Me" />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-7">
            {about.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-ivory/90 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <dl className="divide-y divide-line rounded-3xl border border-line bg-white/[0.03] p-2">
              {facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[7rem_1fr] sm:items-baseline">
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-brass uppercase">{fact.label}</dt>
                  <dd className="text-sm leading-relaxed text-ivory">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
