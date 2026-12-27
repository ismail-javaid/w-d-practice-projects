import { Database, Server } from 'lucide-react'
import { learning } from '../data/content'
import MernStack from './MernStack'
import { ReactIcon } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const icons = { react: ReactIcon, server: Server, database: Database }

export default function Learning() {
  return (
    <section id="learning" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="In progress"
          title="Currently Learning"
          intro="React.js, Next.js, Node.js, Express.js, and MongoDB are what I am studying now, alongside the MERN stack."
        />
        <MernStack />
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {learning.map((item, index) => {
            const Icon = icons[item.icon]
            return (
              <Reveal key={item.name} delay={index * 0.06}>
                <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel p-7">
                  <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-brass/10 blur-2xl" />
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-brass/30 text-brass-2">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-brass/30 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-brass-2 uppercase">
                      {item.status || 'In progress'}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-ivory">{item.name}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{item.note}</p>
                  {item.tags?.length ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-ivory">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
