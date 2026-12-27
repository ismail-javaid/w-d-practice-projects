import { Braces, CodeXml, Database, GitBranch, Palette, PenTool, Triangle, Wind } from 'lucide-react'
import { skillCategories } from '../data/content'
import { ExpressIcon, FigmaIcon, GitHubIcon, MongoIcon, NodeIcon, ReactIcon } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const icons = {
  html: CodeXml,
  css: Palette,
  js: Braces,
  tailwind: Wind,
  react: ReactIcon,
  nextjs: Triangle,
  git: GitBranch,
  github: GitHubIcon,
  node: NodeIcon,
  express: ExpressIcon,
  mongo: MongoIcon,
  database: Database,
  ux: PenTool,
  figma: FigmaIcon,
}

function SkillCard({ skill, index }) {
  const Icon = icons[skill.icon] || CodeXml
  return (
    <Reveal delay={Math.min(index * 0.04, 0.2)}>
      <article className="group flex h-full flex-col rounded-3xl border border-line bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-brass/50 hover:bg-brass/[0.05]">
        <div className="flex items-start justify-between gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-ivory/10 text-brass-2 transition group-hover:border-brass/40">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          {skill.status ? (
            <span className="rounded-full border border-brass/30 bg-brass/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-brass-2 uppercase">
              {skill.status}
            </span>
          ) : null}
        </div>
        <h4 className="mt-5 font-display text-2xl text-ivory">{skill.name}</h4>
        <p className="mt-2 text-sm leading-relaxed text-mist">{skill.note}</p>
      </article>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Technical Skills"
          intro="HTML, CSS, JavaScript, and Tailwind CSS are core skills. React.js, Next.js, backend tools, MongoDB, and the MERN stack are in progress. Labels describe where I actually am — there are no scores or percentages."
        />

        <div className="mt-12 space-y-12">
          {skillCategories.map((category) => (
            <div key={category.id}>
              <Reveal>
                <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-ivory sm:text-3xl">{category.title}</h3>
                    <p className="mt-1 text-sm text-mist">{category.description}</p>
                  </div>
                  <span className="w-fit rounded-full border border-ivory/15 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-brass-2 uppercase">
                    {category.badge}
                  </span>
                </div>
              </Reveal>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
