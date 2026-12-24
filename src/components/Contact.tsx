import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Copy, Check, MapPin, Mail } from 'lucide-react'
import { GithubIcon } from './icons'
import HoloPortrait from './HoloPortrait'
import { EMAIL, GH } from '../data/projects'
import scene from '../assets/generated/contact-scene.webp'

export default function Contact() {
  const [msg, setMsg] = useState('')
  const copy = () => {
    navigator.clipboard.writeText(EMAIL).then(
      () => { setMsg('Email copied'); setTimeout(() => setMsg(''), 2200) },
      () => setMsg(`Copy failed: select ${EMAIL} manually`),
    )
  }

  return (
    <section id="contact" className="relative w-full overflow-hidden px-5 pt-28 pb-24">
      <img src={scene} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-80"
        style={{ maskImage: 'linear-gradient(180deg, transparent, #000 25%, #000 80%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 25%, #000 80%, transparent)' }} />

      <div className="relative mx-auto grid max-w-[1200px] items-end gap-10 lg:grid-cols-[1fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.35 }}
          className="lg:col-start-2">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />Let's connect
          </span>
          <h2 className="mt-5 text-[clamp(40px,6.5vw,76px)] leading-[0.98] font-bold tracking-tight text-white">
            Let's build<br /><span className="text-name">something</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Have an idea, a project or an opportunity in mind? I'm always open to building, collaborating and turning ideas into real products.
          </p>

          <div className="glass glass-edge mt-8 rounded-[22px] p-5 sm:p-6">
            <p className="font-mono text-xs text-dim"><span className="text-accent">$</span> ./contact.sh</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex min-w-0 items-center gap-2 text-lg break-all text-white sm:text-xl"><Mail size={18} className="shrink-0 text-accent" aria-hidden />{EMAIL}</span>
              <button onClick={copy} aria-label="Copy email address" className="glass inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm text-muted transition hover:text-fg">
                {msg === 'Email copied' ? <Check size={15} className="text-accent" /> : <Copy size={15} />} Copy
              </button>
            </div>
            <p role="status" aria-live="polite" className="mt-1 h-5 font-mono text-xs text-accent">{msg}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-ink shadow-[0_0_30px_rgba(46,230,172,.25)] transition hover:brightness-110">Get in touch <ArrowUpRight size={16} /></a>
              <a href={GH} target="_blank" rel="noopener noreferrer" className="glass inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm text-fg transition hover:border-white/25"><GithubIcon size={16} /> GitHub</a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} aria-hidden /> Hyderabad, India</span>
              <span className="inline-flex items-center gap-2"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden /> Available for opportunities</span>
            </div>
          </div>
        </motion.div>

        <HoloPortrait className="mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:col-start-1 lg:row-start-1 lg:max-w-[480px]" />
      </div>
    </section>
  )
}
