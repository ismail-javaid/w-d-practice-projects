import { ExpressIcon, MongoIcon, NodeIcon, ReactIcon } from './Icons'
import Reveal from './Reveal'

const stack = [
  { name: 'MongoDB', Icon: MongoIcon },
  { name: 'Express.js', Icon: ExpressIcon },
  { name: 'React.js', Icon: ReactIcon },
  { name: 'Node.js', Icon: NodeIcon },
]

export default function MernStack() {
  return (
    <Reveal className="mt-12">
      <div className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-brass uppercase">Currently Learning MERN Stack</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">
          I am exploring how MongoDB, Express.js, React.js, and Node.js work together. This is a learning path, not professional MERN experience.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stack.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] px-4 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-brass/40"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-ivory/10 text-brass-2">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-display text-xl text-ivory">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
