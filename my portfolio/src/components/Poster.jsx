const covers = {
  spotify: { bg: '#07140d', accent: '#1ed760', label: '01' },
  netflix: { bg: '#160407', accent: '#e50914', label: '02' },
  currency: { bg: '#17130e', accent: '#e7d3a1', label: '03' },
  classe: { bg: '#1a1410', accent: '#f4efe6', label: '04' },
  study: { bg: '#12141a', accent: '#d4b483', label: '05' },
}

export default function Poster({ cover, title, kind }) {
  const theme = covers[cover] || covers.currency
  return (
    <div
      className="relative aspect-[16/10] overflow-hidden"
      style={{ background: theme.bg }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-75 transition duration-500 group-hover:scale-105"
        style={{ background: `radial-gradient(circle at 80% 20%, ${theme.accent}33, transparent 46%)` }}
      />
      {cover === 'spotify' ? (
        <>
          <div
            className="absolute right-6 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border border-white/10 transition duration-500 group-hover:scale-105"
            style={{ background: `${theme.accent}22` }}
          />
          <div className="absolute bottom-6 right-8 flex items-end gap-1.5 opacity-60">
            <span className="h-3 w-1 rounded-full" style={{ background: theme.accent }} />
            <span className="h-6 w-1 rounded-full" style={{ background: theme.accent }} />
            <span className="h-4 w-1 rounded-full" style={{ background: theme.accent }} />
            <span className="h-7 w-1 rounded-full" style={{ background: theme.accent }} />
            <span className="h-3.5 w-1 rounded-full" style={{ background: theme.accent }} />
          </div>
        </>
      ) : null}
      {cover === 'netflix' ? (
        <>
          <div className="absolute left-0 top-0 h-full w-2" style={{ background: theme.accent }} />
          <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 items-end gap-2.5 sm:flex">
            <div className="h-20 w-28 rounded-lg border border-white/15 bg-white/[0.03] p-2">
              <div className="h-2 w-10 rounded-full" style={{ background: `${theme.accent}aa` }} />
              <div className="mt-2 grid grid-cols-3 gap-1">
                <div className="h-6 rounded bg-white/10" />
                <div className="h-6 rounded bg-white/10" />
                <div className="h-6 rounded bg-white/10" />
              </div>
            </div>
            <div className="h-16 w-9 rounded-md border border-white/20 bg-white/[0.05] p-1.5">
              <div className="h-1.5 w-4 rounded-full" style={{ background: `${theme.accent}aa` }} />
              <div className="mt-1.5 h-4 rounded bg-white/10" />
              <div className="mt-1 h-4 rounded bg-white/10" />
            </div>
          </div>
        </>
      ) : null}
      {cover === 'currency' ? (
        <div className="absolute right-6 top-6 text-right">
          <p className="font-mono text-[10px] tracking-[0.22em] text-white/50 uppercase">USD → PKR</p>
          <p className="mt-1 font-display text-4xl text-white/80 sm:text-5xl">1.00</p>
        </div>
      ) : null}
      {cover === 'classe' ? (
        <div className="absolute right-6 top-1/2 grid -translate-y-1/2 grid-cols-2 gap-2 opacity-60">
          <div className="h-14 w-11 rounded-lg border border-white/15 bg-white/[0.04]" />
          <div className="h-14 w-11 translate-y-3 rounded-lg border border-white/15 bg-white/[0.04]" />
        </div>
      ) : null}
      {cover === 'study' ? (
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      ) : null}
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div
          className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase"
          style={{ color: theme.accent }}
        >
          <span>{theme.label}</span>
          <span>{kind === 'design' ? 'Figma' : 'Web App'}</span>
        </div>
        <p className="max-w-[14ch] font-display text-3xl leading-none text-ivory sm:text-4xl">{title}</p>
      </div>
    </div>
  )
}
