import { useEffect, useRef, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import ProjectWidget from './ProjectWidgets'
import { GithubIcon } from './icons'
import { BUILDS, FEATURED, GH, type Build, type Featured } from '../data/projects'

const go = (id: string) => document.getElementById(`proj-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function Links({ url, repo, accent, title }: { url?: string; repo: string; accent: string; title: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live site`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition hover:brightness-110" style={{ background: accent, color: '#062b20' }}>
          View live <ArrowUpRight size={15} />
        </a>
      )}
      <a href={`${GH}/${repo}`} target="_blank" rel="noopener noreferrer" aria-label={`${title} source code on GitHub`}
        className="glass inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm text-fg transition hover:border-white/25">
        <GithubIcon size={15} /> Source
      </a>
    </div>
  )
}

function BrowserShot({ src, alt, url, accent }: { src: string; alt: string; url?: string; accent: string }) {
  return (
    <div className="[perspective:1200px]">
      <div
        onMouseMove={e => {
          const r = e.currentTarget.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
          e.currentTarget.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`
        }}
        onMouseLeave={e => { e.currentTarget.style.transform = '' }}
        style={{ transition: 'transform .25s ease-out', boxShadow: `0 24px 60px -20px ${accent}40` }}
        className="glass overflow-hidden rounded-[18px]"
      >
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <i className="h-2 w-2 rounded-full bg-[#ff5f57]" /><i className="h-2 w-2 rounded-full bg-[#febc2e]" /><i className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 truncate rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-dim">{url ? url.replace(/^https?:\/\//, '') : 'localhost'}</span>
        </div>
        <img src={src} alt={alt} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
      </div>
    </div>
  )
}

function Scene({ p, i }: { p: Featured; i: number }) {
  return (
    <motion.article id={`proj-${p.id}`} aria-labelledby={`proj-${p.id}-title`}
      initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.35 }}
      className="glass scroll-mt-28 rounded-[22px] p-5 sm:p-7" style={{ borderColor: `${p.accent}2a` }}>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-mono text-5xl leading-none font-bold text-transparent" style={{ WebkitTextStroke: `1px ${p.accent}` }} aria-hidden>{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 id={`proj-${p.id}-title`} className="text-[clamp(22px,2.6vw,30px)] leading-tight font-bold text-white">{p.title}</h3>
            <p className="text-sm text-muted">{p.sub}</p>
          </div>
        </div>
        <Links url={p.url} repo={p.repo} accent={p.accent} title={p.title} />
      </header>

      <div className={`grid items-start gap-5 ${p.img && p.widget ? 'lg:grid-cols-2' : ''}`}>
        {p.widget && <ProjectWidget id={p.widget} accent={p.accent} />}
        {p.img && <BrowserShot src={p.img} alt={`${p.title} screenshot`} url={p.url} accent={p.accent} />}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <p className="max-w-[65ch] text-base leading-relaxed text-fg/85">{p.desc}</p>
        <ul className="space-y-2">
          {p.bullets.map(b => (
            <li key={b} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.accent }} aria-hidden />{b}
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {p.tags.map(t => <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-muted">{t}</li>)}
      </ul>
    </motion.article>
  )
}

/** Text-only thumbnail for repos without screenshots: accent light behind a frosted card. */
function GlassThumb({ b }: { b: Build }) {
  return (
    <div className="relative h-full overflow-hidden bg-[#0a0b0f]">
      <div aria-hidden className="absolute -top-1/3 -left-1/4 h-[90%] w-[70%] rounded-full blur-2xl transition duration-700 group-hover:scale-110" style={{ background: `${b.accent}55` }} />
      <div aria-hidden className="absolute -right-1/4 -bottom-1/3 h-[80%] w-[60%] rounded-full bg-violet/30 blur-2xl" />
      <div aria-hidden className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)' }} />
      <div className="glass glass-edge absolute inset-x-[9%] top-1/2 -translate-y-1/2 rounded-2xl px-4 py-3.5 transition duration-500 group-hover:-translate-y-[54%]">
        <p className="font-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: b.accent }}>{b.kicker ?? 'Repository'}</p>
        <p className="mt-1 bg-gradient-to-b from-white to-white/60 bg-clip-text text-xl leading-tight font-bold text-transparent">{b.title}</p>
        <p className="mt-1.5 truncate font-mono text-[10px] text-dim">SathyaMaragani/{b.repo}</p>
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
    </div>
  )
}

function BuildCard({ b, i, wide }: { b: Build; i: number; wide?: boolean }) {
  return (
    <motion.article initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.3, delay: (i % 4) * 0.05 }}
      className={`glass group flex flex-col overflow-hidden rounded-[18px] transition-colors hover:border-white/25 ${wide ? 'sm:col-span-2' : ''}`}>
      <div className={`relative overflow-hidden border-b border-line ${wide ? 'aspect-[16/10] sm:aspect-[33/10]' : 'aspect-[16/10]'}`}>
        {b.img
          ? <img src={b.img} alt={`${b.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
          : <GlassThumb b={b} />}
        <span className="glass absolute top-3 left-3 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-fg" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
        {/* an agent cursor drifts in on hover */}
        <div aria-hidden className="pointer-events-none absolute right-6 bottom-5 flex translate-x-6 translate-y-4 items-start opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
          <svg width="16" height="18" viewBox="0 0 20 22"><path d="M2 2l15 8.5-6.6 1.7L7 19z" fill={b.accent} stroke="#0b0b0d" strokeWidth="1.5" /></svg>
          <span className="mt-3 rounded px-1 font-mono text-[9px] font-bold text-ink" style={{ background: b.accent }}>reviewing</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h4 className="font-semibold text-white">{b.title}</h4>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{b.line}</p>
        <ul className="mt-3 flex flex-wrap gap-1" aria-label="Technologies">
          {b.tags.map(t => <li key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-dim">{t}</li>)}
        </ul>
        <div className="mt-4 flex gap-2 text-sm">
          {b.url && <a href={b.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${b.title} live site`} className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 font-semibold" style={{ background: b.accent, color: '#062b20' }}>Live <ArrowUpRight size={14} /></a>}
          <a href={`${GH}/${b.repo}`} target="_blank" rel="noopener noreferrer" aria-label={`${b.title} source on GitHub`} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-muted hover:text-fg"><GithubIcon size={14} /> Code</a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [active, setActive] = useState<string>(FEATURED[0].id)
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] })

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id.replace('proj-', ''))), { rootMargin: '-40% 0px -55% 0px' })
    FEATURED.forEach(p => { const el = document.getElementById(`proj-${p.id}`); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <section id="projects" className="w-full px-5 py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader eyebrow="Featured" title="Things I've shipped" right={<a href={GH} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-accent">All repos on GitHub <ArrowUpRight size={14} /></a>} />

        <div>{/* bounds the sticky mobile strip to the featured list */}
          <nav aria-label="Featured projects" className="glass sticky top-20 z-20 mb-6 flex gap-2 overflow-x-auto rounded-2xl p-2 [scrollbar-width:none] lg:hidden">
            {FEATURED.map(p => (
              <button key={p.id} onClick={() => go(p.id)} aria-current={active === p.id ? 'true' : undefined}
                className={`min-h-10 shrink-0 cursor-pointer rounded-xl px-3 text-sm ${active === p.id ? 'bg-white/[0.08] text-fg' : 'text-muted'}`}>
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} aria-hidden />{p.title}
              </button>
            ))}
          </nav>

          <div className="grid gap-8 lg:grid-cols-[210px_minmax(0,1fr)]">
            {/* desktop: sticky translucent dock with scroll progress */}
            <nav aria-label="Featured projects" className="hidden lg:block">
              <div className="glass sticky top-24 overflow-hidden rounded-[18px] p-2">
                <div className="absolute top-3 bottom-3 left-2 w-px bg-line" aria-hidden />
                <motion.div className="absolute top-3 bottom-3 left-2 w-px origin-top bg-accent" style={{ scaleY: scrollYProgress }} aria-hidden />
                {FEATURED.map((p, i) => (
                  <button key={p.id} onClick={() => go(p.id)} aria-current={active === p.id ? 'true' : undefined}
                    className={`relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl pr-3 pl-5 text-left text-sm transition-colors ${active === p.id ? 'bg-white/[0.07] text-fg' : 'text-muted hover:text-fg'}`}>
                    <span className="font-mono text-[11px] text-dim">{String(i + 1).padStart(2, '0')}</span>
                    {p.title}
                    {active === p.id && <motion.span layoutId="dock-dot" className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: p.accent, boxShadow: `0 0 10px ${p.accent}` }} />}
                  </button>
                ))}
              </div>
            </nav>

            <div ref={listRef} className="space-y-8">
              {FEATURED.map((p, i) => <Scene key={p.id} p={p} i={i} />)}
            </div>
          </div>
        </div>

        <div id="more-projects" className="mt-28 scroll-mt-28">
          <SectionHeader eyebrow="More projects" title="More projects" note="The next best builds. Everything else lives on GitHub." />
          {/* bento: the first (strongest) card spans two columns */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {BUILDS.map((b, i) => <BuildCard key={b.repo} b={b} i={i} wide={i === 0} />)}
          </div>
          <a href={`${GH}?tab=repositories`} target="_blank" rel="noopener noreferrer"
            className="glass glass-edge group mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[20px] p-5 transition hover:border-white/25 sm:p-6">
            <span className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent"><GithubIcon size={22} /></span>
              <span>
                <span className="block text-lg font-semibold text-white">Explore every repository</span>
                <span className="block font-mono text-xs text-muted">experiments, coursework, firmware and older builds · github.com/SathyaMaragani</span>
              </span>
            </span>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-ink transition group-hover:brightness-110">
              View all on GitHub <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
