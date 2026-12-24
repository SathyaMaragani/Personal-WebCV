import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, BadgeCheck, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'

const TIMELINE = [
  {
    when: 'Nov 2026 – Now', Icon: Briefcase, role: 'Backend Engineer', org: 'Sanyam · early-stage startup', now: true,
    points: ['Building the Python and FastAPI backend of a discipline-first trading platform', 'Order validation, risk checks and paper-trade execution', 'Versioned database migrations, automated tests and Windows builds in CI'],
    tags: ['Python', 'FastAPI', 'SQL'],
  },
  {
    when: '2023 – Now', Icon: Briefcase, role: 'Independent Web Developer', org: 'Self-employed', now: true,
    points: ['Built 10+ projects from scratch, from production web apps to AI agents', 'Scalable, responsive, user-friendly solutions with a focus on performance', 'Collaborated with users and peers to ship high-quality products'],
    tags: ['React', 'TypeScript', 'Full-stack'],
  },
  { when: 'Ongoing', Icon: GraduationCap, role: 'B.Tech, Artificial Intelligence & Data Science', org: 'Undergraduate', points: [], tags: ['AI', 'Data Science'] },
]

const FCC = { issuer: 'freeCodeCamp', href: 'https://www.freecodecamp.org/SathyaKrishna' }
const nasscom = (id: string) => ({ issuer: 'NASSCOM FutureSkills Prime', href: `https://www.futureskillsprime.in/LX/ecertificate/verification?id=${id}` })

const CERTS = [
  { name: 'Responsive Web Design', color: '#2ee6ac', ...FCC },
  { name: 'Front End Development Libraries (React)', color: '#38bdf8', ...FCC },
  { name: 'React JS', color: '#fbbf24', ...nasscom('08288733-41923-008132-0') },
  { name: 'Python / Python Django', color: '#a78bfa', ...nasscom('08288733-41923-497132-0') },
  { name: 'Mobile App Development', color: '#f472b6', ...nasscom('08288733-41923-897132-0') },
]

const reveal = { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } }

export default function Experience() {
  return (
    <section id="experience" className="w-full px-5 py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader eyebrow="Journey" title="Experience & certifications" />

        <div className="grid gap-6 lg:grid-cols-[7fr_5fr]">
          <ol className="relative space-y-4 pl-8 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-accent before:via-line before:to-transparent">
            {TIMELINE.map((e, i) => (
              <motion.li key={e.role} {...reveal} transition={{ duration: 0.35, delay: i * 0.05 }} className="relative">
                <span aria-hidden className={`absolute top-6 -left-[26px] h-3 w-3 rounded-full border-2 ${e.now ? 'border-accent bg-accent shadow-[0_0_12px_#2ee6ac]' : 'border-dim bg-ink'}`} />
                <div className="glass rounded-[18px] p-5">
                  <div className="flex flex-wrap items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent"><e.Icon size={18} aria-hidden /></span>
                    <div className="min-w-0 flex-1">
                      <p className={`font-mono text-xs ${e.now ? 'text-accent' : 'text-dim'}`}>{e.when}</p>
                      <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                      <p className="text-sm text-muted">{e.org}</p>
                    </div>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Areas">
                      {e.tags.map(t => <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">{t}</li>)}
                    </ul>
                  </div>
                  {e.points.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                      {e.points.map(p => <li key={p} className="flex gap-2.5 text-[15px] text-muted"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />{p}</li>)}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>

          <motion.div {...reveal} transition={{ duration: 0.35, delay: 0.1 }} className="space-y-3">
            <h3 className="font-mono text-xs tracking-[0.18em] text-dim uppercase">Certifications</h3>
            {CERTS.map(c => (
              <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer"
                className="glass flex min-h-16 items-center gap-4 rounded-[18px] p-4 transition hover:border-white/25">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ color: c.color, background: `${c.color}18` }}><BadgeCheck size={18} aria-hidden /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-fg">{c.name}</p>
                  <p className="font-mono text-[11px] text-dim">{c.issuer} · verify</p>
                </div>
                <ArrowUpRight size={16} className="shrink-0 text-dim" aria-hidden />
              </a>
            ))}
            <blockquote className="glass rounded-[18px] border-accent/30 p-5" style={{ background: 'linear-gradient(135deg, rgba(46,230,172,.12), rgba(56,189,248,.04))' }}>
              <p className="text-lg font-semibold text-accent">"Building digital experiences that are fast, beautiful and meaningful."</p>
              <p className="mt-2 font-mono text-[11px] text-dim">— Sathya Krishna</p>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
