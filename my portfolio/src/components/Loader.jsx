import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[70] grid place-items-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-6 h-px w-24 origin-left bg-brass"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <p className="font-mono text-[11px] tracking-[0.38em] text-brass">PORTFOLIO</p>
        <p className="mt-3 font-display text-4xl text-ivory sm:text-5xl">Ismail Javaid</p>
      </div>
    </motion.div>
  )
}
