import { designStudies } from '../data/content'
import Button from './Button'
import Poster from './Poster'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Design() {
  return (
    <section id="design" className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Figma"
          title="UI/UX Design & Case Studies"
          intro="These are Figma prototypes and a case-study presentation. They are design work, not coded websites."
        />
        <div className="mt-12 space-y-6">
          {designStudies.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="group grid overflow-hidden rounded-3xl border border-line bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-brass/40 lg:grid-cols-[1.1fr_0.9fr]">
                <Poster cover={item.cover} title="Classe" kind="design" />
                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-brass uppercase">Figma · not a coded site</p>
                  <h3 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">{item.title}</h3>
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-mist">
                    {item.description.split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-ivory">Technology: Figma</p>
                  <div className="mt-6">
                    <Button href={item.live} external variant="brass">
                      {item.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
