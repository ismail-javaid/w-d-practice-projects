import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, intro }) {
  return (
    <Reveal>
      <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">
        {index} / {eyebrow}
      </p>
      <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-ivory md:text-5xl">{title}</h2>
      {intro ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">{intro}</p> : null}
    </Reveal>
  )
}
