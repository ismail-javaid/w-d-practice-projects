import { GraduationCap } from 'lucide-react'
import { education } from '../data/content'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="06" eyebrow="Education" title="Education" />
        <Reveal className="mt-12">
          <article className="grid gap-6 rounded-3xl border border-line bg-panel p-7 sm:grid-cols-[auto_1fr] sm:items-center sm:p-10">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-brass/30 text-brass-2">
              <GraduationCap aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-brass uppercase">Qualification</p>
              <h3 className="mt-2 font-display text-3xl text-ivory sm:text-4xl">{education.qualification}</h3>
              <p className="mt-3 text-lg text-mist">{education.institute}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
