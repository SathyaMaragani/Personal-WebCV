import { useEffect, useRef, useState } from 'react'
import { Menu, X, Mail } from 'lucide-react'
import { NAV } from './nav'
import avatar from '../assets/avatar.webp'
import { GithubIcon } from './icons'
import { GH, EMAIL } from '../data/projects'


const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Navbar({ visible }: { visible: boolean }) {
  const [active, setActive] = useState('hero')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(n => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  // mobile menu: close on Escape and outside click (spec §4.1)
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const click = (e: PointerEvent) => !menuRef.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', click)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('pointerdown', click) }
  }, [open])

  const hidden = visible ? '' : 'pointer-events-none opacity-0'

  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-md bg-accent px-3 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>

      {/* floating pill nav */}
      <header data-nav="top" className={`fixed inset-x-0 top-4 z-50 px-4 transition duration-700 ease-out ${hidden} ${visible ? '' : '-translate-y-6'}`}>
        <div ref={menuRef} className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
          <button onClick={() => go('hero')} aria-label="Back to top" className="glass h-11 w-11 cursor-pointer rounded-full p-0.5 xl:invisible"><img src={avatar} alt="" className="h-full w-full rounded-full object-cover" /></button>
          <nav aria-label="Sections" className={`glass hidden items-center gap-1 rounded-full p-1.5 transition-shadow md:flex ${scrolled ? 'shadow-2xl shadow-black/60' : ''}`}>
            {NAV.map(n => (
              <a key={n.id} href={`#${n.id}`} onClick={e => { e.preventDefault(); go(n.id) }} aria-current={active === n.id ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === n.id ? 'bg-white/[0.08] text-fg' : 'text-muted hover:text-fg'}`}>
                {n.label}
                {active === n.id && <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />}
              </a>
            ))}
            <a href="#contact" onClick={e => { e.preventDefault(); go('contact') }} className="ml-1 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition hover:brightness-110">Hire me ↗</a>
          </nav>
          <button onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu"
            className="glass grid h-11 w-11 cursor-pointer place-items-center rounded-xl text-fg md:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          {open && (
            <div id="mobile-menu" className="glass absolute inset-x-4 top-14 rounded-2xl p-2 md:hidden">
              {NAV.map(n => (
                <a key={n.id} href={`#${n.id}`} onClick={e => { e.preventDefault(); setOpen(false); go(n.id) }}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${active === n.id ? 'bg-white/[0.06] text-accent' : 'text-muted'}`}>
                  <n.Icon size={16} />{n.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* vertical side rail (wide screens) */}
      <aside data-nav="rail" aria-label="Quick navigation" className={`glass glass-edge fixed top-6 bottom-6 left-5 z-50 hidden w-[72px] flex-col items-center rounded-2xl py-4 transition duration-700 ease-out xl:flex ${hidden} ${visible ? '' : '-translate-x-6'}`}>
        <button onClick={() => go('hero')} aria-label="Back to top" className="mb-5 h-12 w-12 cursor-pointer rounded-full border border-accent/50 p-0.5 shadow-[0_0_16px_rgba(46,230,172,.35)] transition hover:border-accent"><img src={avatar} alt="" className="h-full w-full rounded-full object-cover" /></button>
        <ul className="flex flex-col gap-1">
          {NAV.map(n => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={e => { e.preventDefault(); go(n.id) }} aria-label={n.label}
                className={`group relative flex w-14 flex-col items-center gap-1 rounded-xl py-2 text-[10px] transition-colors ${active === n.id ? 'bg-white/[0.07] text-accent' : 'text-dim hover:text-fg'}`}>
                {active === n.id && <span className="absolute top-2 -right-[9px] bottom-2 w-0.5 rounded bg-accent shadow-[0_0_10px_#2ee6ac]" />}
                <n.Icon size={17} strokeWidth={1.75} />{n.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="my-auto h-24 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent" aria-hidden />
        <div className="flex flex-col gap-2">
          <a href={GH} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl text-dim transition hover:bg-white/5 hover:text-fg"><GithubIcon size={17} /></a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-xl text-dim transition hover:bg-white/5 hover:text-fg"><Mail size={17} /></a>
        </div>
      </aside>
    </>
  )
}
