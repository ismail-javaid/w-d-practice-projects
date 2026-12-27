const items = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Tailwind CSS',
  'Git',
  'GitHub',
  'Figma',
  'React.js — learning',
  'Next.js — learning',
  'Node.js & Express — learning',
  'MongoDB — learning',
  'MERN Stack — in progress',
  'SQL & MySQL — basic',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-line py-4" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-6 px-3 font-mono text-xs tracking-[0.22em] text-mist uppercase">
            {item}
            <span className="text-brass">+</span>
          </span>
        ))}
      </div>
    </div>
  )
}
