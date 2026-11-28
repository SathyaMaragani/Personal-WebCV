import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Glass eyebrow pill + hairline, big title, optional right-side note (spec §4). */
export default function SectionHeader({ eyebrow, title, note, right }: { eyebrow: string; title: ReactNode; note?: string; right?: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.35 }}
      className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4"
    >
      <div>
        <div className="flex items-center gap-3">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />{eyebrow}
          </span>
          <span className="h-px w-12 bg-line" aria-hidden />
        </div>
        <h2 className="mt-4 text-[clamp(30px,4.4vw,48px)] leading-[1.12] font-bold tracking-tight text-white">{title}</h2>
      </div>
      {note && <p className="max-w-xs text-sm leading-relaxed text-muted">{note}</p>}
      {right}
    </motion.div>
  )
}
