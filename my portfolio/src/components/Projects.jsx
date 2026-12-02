import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { designStudies, filterWork, filters, projects } from '../data/content'
import Button from './Button'
import { GitHubIcon } from './Icons'
import Poster from './Poster'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function countFor(id) {
  if (id === 'frontend') return projects.length
  if (id === 'javascript') return projects.filter((item) => item.tech.includes('JavaScript')).length
  if (id === 'design') return designStudies.length
  return projects.length + designStudies.length
}

function ProjectCard({ item, featured = false }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel transition duration-300 hover:-translate-y-1.5 hover:border-brass/40 ${
        featured ? 'lg:grid lg:grid-cols-2' : ''
      }`}
    >
      <Poster cover={item.cover} title={item.title} kind={item.kind} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-ivory/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-mist uppercase">
            {item.kind === 'design' ? 'UI/UX · Figma' : 'Frontend'}
          </span>
          {item.featured ? (
            <span className="rounded-full bg-[#1ed760]/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#b6f5cf] uppercase">
              Featured
            </span>
          ) : null}
          {item.highlight ? (
            <span className="rounded-full bg-brass/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-brass-2 uppercase">
              {item.highlight}
            </span>
          ) : null}
        </div>
        <h3 className="mt-4 font-display text-3xl text-ivory">{item.title}</h3>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-mist">
          {item.description.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.tech.map((tag) => (
            <li key={tag} className="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-ivory">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={item.live} external variant={item.kind === 'design' ? 'brass' : 'primary'}>
            {item.cta}
          </Button>
          {item.github ? (
            <a
              href={item.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/15 px-5 text-sm text-ivory transition hover:border-brass hover:text-brass-2"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const items = useMemo(() => filterWork(filter), [filter])
  const featured = items.find((item) => item.featured && items.length > 2)
  const rest = featured ? items.filter((item) => item.id !== featured.id) : items

  return (
    <section id="projects" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title="Development Projects"
          intro="My three featured frontend coding projects, plus filterable access to my Figma UI/UX work. Open any Live Demo or Figma link to explore the full project."
        />

        <div className="mt-8 flex flex-wrap gap-2" role="toolbar" aria-label="Filter projects">
          {filters.map((item) => {
            const selected = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item.id)}
                className={`min-h-11 rounded-full px-4 text-sm transition ${
                  selected ? 'bg-ivory text-ink' : 'border border-ivory/15 text-mist hover:text-ivory'
                }`}
              >
                {item.label}
                <span className="ml-2 font-mono text-[11px]">{countFor(item.id)}</span>
              </button>
            )
          })}
        </div>

        <motion.div
          key={filter}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 space-y-4"
        >
          {featured ? (
            <Reveal>
              <ProjectCard item={featured} featured />
            </Reveal>
          ) : null}
          <div className="grid gap-4 md:grid-cols-2">
            {rest.map((item, index) => (
              <Reveal key={item.id} delay={Math.min(index * 0.04, 0.2)}>
                <ProjectCard item={item} />
              </Reveal>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
