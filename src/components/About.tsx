import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import arch from '../assets/generated/about-arch.webp'

const STATS = [
  ['10+', 'Shipped projects'],
  ['2+', 'Years coding'],
  ['3', 'Certifications'],
  ['35', 'Tools in my stack'],
]

const LINES: React.ReactNode[] = [
  <><span className="text-violet">## </span><span className="font-bold text-white">Sathya Krishna</span></>,
  <>I'm a <b className="text-white">motivated, detail-oriented web developer</b> who builds modern, responsive, user-focused web apps.</>,
  <>I specialise in the <span className="text-accent">React ecosystem</span> with TypeScript. Lately that also means <span className="text-cyan">AI agents</span>, on-device models and 3D on the web.</>,
  <>Currently pursuing a <b className="text-white">B.Tech in AI &amp; Data Science</b>, bringing technical depth and design thinking together.</>,
  <><span className="text-dim">- </span>Hyderabad, Telangana · independent developer, open to opportunities</>,
]

const reveal = { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } }

export default function About() {
  return (
    <section id="about" className="w-full px-5 py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader eyebrow="About" title="About me" note="A developer and builder who loves crafting useful, performant and good-looking digital experiences." />

        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          {/* image card */}
          <motion.figure {...reveal} transition={{ duration: 0.35 }} className="glass glass-edge group relative min-h-[300px] overflow-hidden rounded-[20px]">
            <img src={arch} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden />
            <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <p className="text-sm leading-snug text-fg/90">Builder at heart,<br />product-minded in practice.</p>
              <a href="#projects" aria-label="See my projects" className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full text-fg transition hover:text-accent"><ArrowRight size={16} /></a>
            </figcaption>
          </motion.figure>

          <div className="flex flex-col gap-5">
            {/* frosted editor */}
            <motion.div {...reveal} transition={{ duration: 0.35, delay: 0.05 }} className="glass flex-1 overflow-hidden rounded-[20px]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-mono text-[11px] text-dim">
                <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2">about.md</span>
              </div>
              <ol className="py-4 font-mono text-[13px] leading-7 sm:text-sm">
                {LINES.map((l, i) => (
                  <li key={i} className="grid grid-cols-[3rem_1fr]">
                    <span className="border-r border-line pr-3 text-right text-dim select-none" aria-hidden>{i + 1}</span>
                    <p className="px-5 text-muted">{l}</p>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* stats strip */}
            <motion.dl {...reveal} transition={{ duration: 0.35, delay: 0.1 }} className="glass grid grid-cols-2 overflow-hidden rounded-[20px] sm:grid-cols-4">
              {STATS.map(([n, l], i) => (
                <div key={l} className={`px-5 py-4 ${i ? 'sm:border-l' : ''} ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t sm:border-t-0' : ''} border-line`}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-3xl font-bold text-accent">{n}</dd>
                  <dd className="font-mono text-[11px] text-muted">{l}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}
