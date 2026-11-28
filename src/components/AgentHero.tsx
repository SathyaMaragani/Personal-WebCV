import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { FEATURED, GH, EMAIL } from '../data/projects'
import { GithubIcon } from './icons'
import heroBg from '../assets/generated/hero-bg.webp'

const KEY = 'agent-intro-v2'
const PROMPT = '> build a glass portfolio for Sathya Krishna'
const AGENTS = [
  { key: 'layout', name: 'layout-agent', color: 'var(--color-a-layout)' },
  { key: 'image', name: 'image-agent', color: 'var(--color-a-image)' },
  { key: 'copy', name: 'copy-agent', color: 'var(--color-a-copy)' },
  { key: 'data', name: 'data-agent', color: 'var(--color-a-data)' },
  { key: 'style', name: 'style-agent', color: 'var(--color-a-style)' },
  { key: 'nav', name: 'nav-agent', color: 'var(--color-a-nav)' },
] as const
const LOG = ['spawned 6 agents', 'layout.tsx · 2-col grid', 'hero-bg.webp · generated', 'copy.md · hero text', 'profile.ts · terminal', 'theme.css · glass + gradient', 'Nav.tsx · pill + rail', 'build passed · ready']
const SKELETONS = ['name', 'role', 'tag', 'cta', 'card'] as const

// the terminal's object literal, one entry per animated line
const CODE: [string, string][] = [
  ['const ', 'sathyaKrishna = {'],
  ["  role: ", "'Web Developer',"],
  ['  focus: ', "['Web', 'AI/ML', 'Data Science', '3D'],"],
  ['  stack: ', "['React', 'TypeScript', 'Python'],"],
  ['  shipped: ', "'10+ projects',"],
  ['  motto: ', "'Building ideas into reality',"],
  ['', '}'],
]

function shouldPlay() {
  try {
    return !location.hash && !sessionStorage.getItem(KEY) && !matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch { return false }
}

type Pt = { x: number; y: number }

export default function AgentHero({ onNav }: { onNav: () => void }) {
  const root = useRef<HTMLElement>(null)
  const [playing, setPlaying] = useState(shouldPlay)
  const finishRef = useRef(() => {})

  useLayoutEffect(() => {
    if (!playing) { onNav(); return }
    const el = root.current!
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const q = (s: string) => el.querySelector<HTMLElement>(s)!
    const qa = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s))
    const T = Object.fromEntries(['chip', 'name', 'role', 'tag', 'cta', 'socials', 'card', 'bg', 'scroll'].map(k => [k, q(`[data-a=${k}]`)]))
    const lines = qa('[data-line]')
    const backs = qa('[data-back]')
    let cancelled = false
    let tl: gsap.core.Timeline | undefined

    const ctx = gsap.context(() => {
      // hide the real content before first paint; reverting the context restores it exactly
      gsap.set([T.chip, T.socials, T.scroll], { opacity: 0 })
      gsap.set([T.name, T.role, T.tag, ...lines], { clipPath: 'inset(0 100% 0 0)' })
      gsap.set(T.name, { color: '#f4f5f7' })
      gsap.set(T.cta, { opacity: 0, x: 60 })
      gsap.set(T.card, { opacity: 0, y: 24, scale: 0.98 })
      gsap.set(backs, { opacity: 0 })
      gsap.set(T.bg, { opacity: 0, filter: 'blur(18px) saturate(0.4)' })
    }, el)

    const done = () => {
      try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ }
      ctx.revert()
      setPlaying(false)
      onNav()
    }
    const finish = () => (tl ? tl.progress(1) : done())
    finishRef.current = finish

    // fonts settle the layout, but never hold the intro hostage to a slow font CDN
    Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1000))]).then(() => {
      if (cancelled) return
      ctx.add(() => {
        const base = el.getBoundingClientRect()
        const box = (n: HTMLElement) => { const r = n.getBoundingClientRect(); return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height } }
        // measure at the resting layout: the CTAs/card are pre-offset for their entrance, and
        // getBoundingClientRect includes transforms (that offset put the selection box 60px out)
        gsap.set([T.cta, T.card], { x: 0, y: 0, scale: 1 })
        const B = Object.fromEntries(Object.entries(T).map(([k, n]) => [k, box(n)]))
        gsap.set(T.cta, { x: 60 })
        gsap.set(T.card, { y: 24, scale: 0.98 })
        // the image region: the visible part of the background, inside the first screen
        const vh = Math.min(base.height, window.innerHeight)
        const img = { x: Math.max(B.bg.x, base.width * 0.45), y: 90, w: 0, h: 0 }
        img.w = Math.min(B.bg.x + B.bg.w, base.width - 16) - img.x
        img.h = Math.min(vh - 60, B.bg.h) - img.y
        const parts = [B.name, B.role, B.tag, B.cta, B.card]
        const pad = 18
        const fx = Math.min(...parts.map(b => b.x)) - pad, fy = Math.min(...parts.map(b => b.y)) - pad
        const F = { x: fx, y: fy, w: Math.max(...parts.map(b => b.x + b.w)) - fx + pad, h: Math.max(...parts.map(b => b.y + b.h)) - fy + pad }

        const cur = Object.fromEntries(AGENTS.map(a => [a.key, q(`[data-cursor=${a.key}]`)])) as Record<(typeof AGENTS)[number]['key'], HTMLElement>
        const sk = (k: string) => q(`[data-sk=${k}]`)
        const frame = q('[data-o=frame]'), size = q('[data-o=size]'), sel = q('[data-o=sel]'), sw = q('[data-o=swatch]')
        const marq = q('[data-o=marquee]'), pct = q('[data-o=pct]'), ptext = q('[data-o=ptext]')
        const logs = qa('[data-log]')

        SKELETONS.forEach(k => gsap.set(sk(k), { left: B[k].x, top: B[k].y, width: B[k].w, height: B[k].h, opacity: 0, scaleX: 0, transformOrigin: 'left center' }))
        gsap.set(frame, { left: F.x, top: F.y, width: 0, height: 0, opacity: 0 })
        gsap.set(marq, { left: img.x, top: img.y, width: 0, height: 0, opacity: 0 })
        gsap.set(logs, { opacity: 0, x: -6 })

        // every cursor starts under the prompt, fanned out a little
        const pos = new Map<HTMLElement, Pt>()
        Object.values(cur).forEach((c, i) => {
          const p = { x: base.width / 2 + (i - 2.5) * 26, y: 132 }
          pos.set(c, p)
          gsap.set(c, { x: p.x, y: p.y, opacity: 0 })
        })

        tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: () => { setTimeout(done) } })
        const t = tl

        /** Glide a cursor along a gentle quadratic curve; much smoother than straight tweens. */
        let bend = 1
        const fly = (c: HTMLElement, to: Pt, at: number, d = 0.7, ease = 'power3.inOut') => {
          const from = pos.get(c)!
          pos.set(c, to)
          const dx = to.x - from.x, dy = to.y - from.y
          const k = 0.22 * (bend = -bend)
          const cx = (from.x + to.x) / 2 - dy * k, cy = (from.y + to.y) / 2 + dx * k
          const p = { u: 0 }
          t.to(p, {
            u: 1, duration: d, ease,
            onUpdate: () => {
              const u = p.u, v = 1 - u
              gsap.set(c, { x: v * v * from.x + 2 * v * u * cx + u * u * to.x, y: v * v * from.y + 2 * v * u * cy + u * u * to.y })
            },
          }, at)
        }
        /** Straight, linear drag (used while "holding" something). */
        const drag = (c: HTMLElement, to: Pt, at: number, d: number, ease = 'none') => {
          pos.set(c, to)
          t.to(c, { x: to.x, y: to.y, duration: d, ease }, at)
        }
        const click = (c: HTMLElement, at: number) => {
          t.to(c, { scale: 0.82, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.inOut' }, at)
            .fromTo(c.querySelector('[data-ripple]'), { scale: 0, opacity: 0.9 }, { scale: 2.6, opacity: 0, duration: 0.55, ease: 'power2.out' }, at)
        }
        const log = (i: number, at: number) => t.to(logs[i], { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }, at)

        // ── 0. the prompt ──
        const typed = { n: 0 }
        t.from(q('[data-o=prompt]'), { opacity: 0, y: -12, duration: 0.45, ease: 'power3.out' }, 0)
          .to(typed, { n: PROMPT.length, duration: 1.05, ease: 'none', onUpdate: () => { ptext.textContent = PROMPT.slice(0, Math.round(typed.n)) } }, 0.2)
          .from(q('[data-o=pchip]'), { opacity: 0, scale: 0.6, duration: 0.35, ease: 'back.out(2)' }, 1.25)
          .to(Object.values(cur), { opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out' }, 1.3)
        log(0, 1.3)

        // ── 1. layout-agent: frame + skeletons ──
        fly(cur.layout, { x: F.x, y: F.y }, 1.45, 0.65)
        click(cur.layout, 2.1)
        t.set(frame, { opacity: 1 }, 2.1)
        drag(cur.layout, { x: F.x + F.w, y: F.y + F.h }, 2.15, 0.85, 'power2.inOut')
        t.to(frame, {
          width: F.w, height: F.h, duration: 0.85, ease: 'power2.inOut',
          onUpdate: () => { size.textContent = `${Math.round(Number(gsap.getProperty(frame, 'width')))} × ${Math.round(Number(gsap.getProperty(frame, 'height')))}` },
        }, 2.15)
          .to(SKELETONS.map(sk), { opacity: 1, scaleX: 1, duration: 0.45, stagger: 0.09, ease: 'power3.out' }, 2.95)
        fly(cur.layout, { x: F.x + F.w * 0.5, y: F.y + F.h + 24 }, 3.1, 0.8)
        log(1, 3.2)

        // ── 2. image-agent: marquee → "generating" → background resolves ──
        fly(cur.image, { x: img.x, y: img.y }, 1.5, 0.8)
        click(cur.image, 2.3)
        t.set(marq, { opacity: 1 }, 2.3)
        drag(cur.image, { x: img.x + img.w, y: img.y + img.h }, 2.35, 0.75, 'power2.inOut')
        t.to(marq, { width: img.w, height: img.h, duration: 0.75, ease: 'power2.inOut' }, 2.35)
        const gen = { p: 0 }
        t.to(q('[data-o=shimmer]'), { opacity: 1, duration: 0.3 }, 3.1)
          .to(gen, { p: 100, duration: 1.5, ease: 'power1.inOut', onUpdate: () => { pct.textContent = `generating… ${Math.round(gen.p)}%` } }, 3.1)
          .to(T.bg, { opacity: 1, filter: 'blur(0px) saturate(1)', duration: 1.1, ease: 'power2.out' }, 4.4)
          .to([marq, q('[data-o=shimmer]')], { opacity: 0, duration: 0.5 }, 4.9)
        fly(cur.image, { x: img.x + img.w * 0.55, y: img.y + img.h * 0.5 }, 3.2, 1.2, 'sine.inOut')
        log(2, 4.9)

        // ── 3. copy-agent writes the text; the reveal edge rides with the cursor ──
        let at = 3.1
        fly(cur.copy, { x: B.name.x - 8, y: B.name.y + B.name.h * 0.35 }, at, 0.6)
        at += 0.6
        ;([['name', 0.85], ['role', 0.45], ['tag', 0.6]] as const).forEach(([k, d], i) => {
          if (i) { fly(cur.copy, { x: B[k].x, y: B[k].y + B[k].h * 0.6 }, at, 0.35); at += 0.35 }
          click(cur.copy, at)
          t.to(sk(k), { opacity: 0, duration: 0.2 }, at)
            .to(T[k], { clipPath: 'inset(0 0% 0 0)', duration: d, ease: 'power1.inOut' }, at)
          drag(cur.copy, { x: B[k].x + B[k].w, y: pos.get(cur.copy)!.y }, at, d, 'power1.inOut')
          at += d + 0.08
        })
        log(3, at)

        // ── 4. data-agent fills the terminal line by line ──
        fly(cur.data, { x: B.card.x + 24, y: B.card.y + 20 }, 2.9, 0.8)
        click(cur.data, 3.7)
        t.to(sk('card'), { opacity: 0, duration: 0.3 }, 3.7)
          .to(T.card, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' }, 3.7)
          .to(backs, { opacity: (i: number) => (i ? 0.6 : 0.4), duration: 0.6, stagger: 0.12, ease: 'power2.out' }, 4.0)
        lines.forEach((ln, i) => {
          const b = box(ln)
          const s = 4.25 + i * 0.26
          t.to(ln, { clipPath: 'inset(0 0% 0 0)', duration: 0.24, ease: 'none' }, s)
          drag(cur.data, { x: b.x + b.w, y: b.y + b.h * 0.7 }, s, 0.24, 'sine.out')
        })
        const dataEnd = 4.25 + lines.length * 0.26
        log(4, dataEnd)
        fly(cur.data, { x: B.card.x + B.card.w - 30, y: B.card.y + B.card.h + 20 }, dataEnd + 0.1, 0.8)

        // ── 5. style-agent: gradient swatch onto the name, then the CTAs ──
        const s0 = Math.max(at, 5.4)
        const nx = B.name.x + B.name.w * 0.55, ny = B.name.y + B.name.h * 0.5
        fly(cur.style, { x: base.width - 120, y: 150 }, 1.5, 1.0, 'sine.inOut')
        t.set(sw, { x: base.width - 108, y: 166, opacity: 1, scale: 0 }, s0)
          .to(sw, { scale: 1, duration: 0.25, ease: 'back.out(3)' }, s0)
        fly(cur.style, { x: nx - 12, y: ny - 16 }, s0 + 0.1, 0.75)
        t.to(sw, { x: nx, y: ny, duration: 0.75, ease: 'power3.inOut' }, s0 + 0.1)
          .to(sw, { scale: 0, opacity: 0, duration: 0.25 }, s0 + 0.85)
          .to(T.name, { color: 'rgba(244,245,247,0)', duration: 0.6, ease: 'power1.out' }, s0 + 0.85)
        log(5, s0 + 0.9)
        fly(cur.style, { x: B.cta.x + B.cta.w + 60, y: B.cta.y + B.cta.h / 2 }, s0 + 1.0, 0.55)
        const c0 = s0 + 1.55
        click(cur.style, c0)
        t.to(T.cta, { opacity: 1, duration: 0.15 }, c0)
          .to(T.cta, { x: 0, duration: 0.55, ease: 'power3.out' }, c0 + 0.05)
          .to(sk('cta'), { opacity: 0, duration: 0.2 }, c0)
          .set(sel, { left: B.cta.x - 6, top: B.cta.y - 6, width: B.cta.w + 12, height: B.cta.h + 12, opacity: 1 }, c0 + 0.6)
          .to(sel, { opacity: 0, duration: 0.35 }, c0 + 1.0)
        drag(cur.style, { x: B.cta.x + B.cta.w, y: B.cta.y + B.cta.h / 2 }, c0 + 0.05, 0.55, 'power3.out')

        // ── 6. nav-agent places the navigation ──
        const n0 = c0 + 0.3
        fly(cur.nav, { x: base.width / 2, y: 40 }, n0 - 0.9, 0.9)
        click(cur.nav, n0)
        t.call(onNav, undefined, n0)
        fly(cur.nav, { x: 60, y: base.height / 3 }, n0 + 0.35, 0.8)
        log(6, n0 + 0.3)

        // ── wrap up ──
        const end = Math.max(c0 + 1.1, n0 + 1.2)
        t.to([T.chip, T.socials, T.scroll], { opacity: 1, duration: 0.5, stagger: 0.08 }, end - 0.4)
        log(7, end)
        Object.values(cur).forEach((c, i) => {
          t.to(c, { opacity: 0, y: '+=26', duration: 0.45, ease: 'power2.in' }, end + 0.25 + i * 0.05)
        })
        t.to([frame, q('[data-o=prompt]'), q('[data-o=log]')], { opacity: 0, duration: 0.45 }, end + 0.3)
      })
    })

    // Any interaction, or a real width change, jumps straight to the finished hero.
    const opts = { once: true, passive: true } as const
    const evs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
    evs.forEach(e => window.addEventListener(e, finish, opts))
    const w0 = window.innerWidth
    const onResize = () => { if (Math.abs(window.innerWidth - w0) > 40) finish() }
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      cancelled = true
      evs.forEach(e => window.removeEventListener(e, finish))
      window.removeEventListener('resize', onResize)
      tl?.kill()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Perf: the spotlight is a fixed-size, pre-painted layer moved with transform (no repaint per pointer move)
  const light = useRef<HTMLDivElement>(null)
  const lightRaf = useRef(0)
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    cancelAnimationFrame(lightRaf.current)
    lightRaf.current = requestAnimationFrame(() => {
      if (light.current) light.current.style.transform = `translate3d(${x - 520}px, ${y - 520}px, 0)`
    })
  }

  return (
    <section id="hero" ref={root} onPointerMove={spot} className="hero-lines relative min-h-[100svh] overflow-hidden">
      {/* generated background (glass monoliths), faded into the canvas on the left */}
      <img data-a="bg" src={heroBg} alt="" aria-hidden fetchPriority="high"
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-right opacity-90 lg:w-[72%]"
        style={{ maskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)', WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 38%)' }} />
      <div ref={light} aria-hidden className="pointer-events-none absolute top-0 left-0 h-[1040px] w-[1040px] will-change-transform"
        style={{ background: 'radial-gradient(520px circle at center, rgba(46,230,172,0.08), transparent 65%)', transform: 'translate3d(calc(30vw - 520px), calc(40svh - 520px), 0)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />

      {/* ── the real hero ── */}
      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1200px] grid-cols-1 items-center gap-12 px-5 pt-28 pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:pl-[110px]">
        <div>
          <p data-a="chip" className="glass mb-7 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> personal portfolio · v2.0
          </p>
          <h1 data-a="name" className="text-name w-fit text-[clamp(56px,9.5vw,116px)] leading-[0.92] font-bold tracking-[-0.045em]">
            Sathya<br />Krishna
          </h1>
          <p data-a="role" className="mt-6 w-fit text-lg font-medium text-fg sm:text-xl">
            Web Developer <span className="text-accent">·</span> AI/ML Engineer <span className="text-accent">·</span> Data Scientist <span className="text-accent">·</span> 3D Artist <span className="text-accent">·</span> Problem Solver
          </p>
          <p data-a="tag" className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted sm:text-[17px]">
            I build fast, good-looking web apps: multi-agent chemistry workbenches, on-device AI and 3D booking flows. I take ideas all the way to production.
          </p>
          <div data-a="cta" className="mt-9 flex w-fit flex-wrap gap-3">
            <a href="#projects" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-ink shadow-[0_0_30px_rgba(46,230,172,.25)] transition hover:brightness-110">
              Explore my work <ArrowUpRight size={16} />
            </a>
            <a href="#about" className="glass inline-flex min-h-11 items-center rounded-xl px-6 text-sm font-medium text-fg transition hover:border-accent/50">About me</a>
          </div>
          <div data-a="socials" className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
            <a href={GH} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent"><GithubIcon size={14} /> github</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-accent">email ↗</a>
            <span className="inline-flex items-center gap-2"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> available · Hyderabad, India</span>
          </div>
        </div>

        {/* terminal card with offset glass backing layers */}
        <div className="relative">
          <div aria-hidden data-back className="glass absolute -top-5 -right-3 h-full w-full rotate-[3deg] rounded-2xl opacity-40" />
          <div aria-hidden data-back className="glass absolute -top-2.5 -right-1.5 h-full w-full rotate-[1.5deg] rounded-2xl opacity-60" />
          <div data-a="card" className="glass glass-edge relative overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3 font-mono text-[11px] text-dim">
              <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2">profile.ts</span>
            </div>
            <pre className="overflow-x-auto px-5 pt-4 pb-3 font-mono text-[13px] leading-7">
              {CODE.map(([k, v], i) => (
                <div key={i} data-line className="w-fit whitespace-pre">
                  <span className="mr-4 inline-block w-4 text-right text-dim select-none">{i + 1}</span>
                  <span className={i === 0 ? 'text-violet' : 'text-cyan'}>{k}</span>
                  <span className={v.startsWith("'") || v.startsWith('[') ? 'text-accent' : 'text-fg'}>{v}</span>
                </div>
              ))}
            </pre>
            <div className="border-t border-line px-5 py-4 font-mono text-[13px]">
              <p className="text-muted"><span className="text-accent">$</span> ls -t ~/projects</p>
              <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5">
                {FEATURED.map(p => (
                  <li key={p.id}>
                    <a href={`#proj-${p.id}`} className="flex items-center gap-2 rounded px-1.5 py-1 text-fg transition hover:bg-white/[0.05]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.accent }} />{p.title.toLowerCase()}/
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <a data-a="scroll" href="#about" className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] text-dim hover:text-fg">
        scroll <span className="glass grid h-8 w-8 place-items-center rounded-full"><ArrowDown size={14} /></span>
      </a>

      {/* ── agent overlay (decorative) ── */}
      {playing && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
            <div className="absolute inset-x-0 top-20 flex justify-center px-4">
              <div data-o="prompt" className="glass flex max-w-[92vw] items-center gap-3 rounded-xl px-4 py-2.5 font-mono text-xs text-fg sm:text-sm">
                <span><span data-o="ptext" /><span className="caret ml-0.5 text-accent" /></span>
                <span data-o="pchip" className="shrink-0 rounded-md bg-accent/15 px-2 py-0.5 text-[11px] text-accent">6 agents</span>
              </div>
            </div>

            <div data-o="frame" className="absolute rounded-2xl border-2 border-dashed" style={{ borderColor: 'var(--color-a-layout)' }}>
              <span data-o="size" className="absolute -top-6 left-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink" style={{ background: 'var(--color-a-layout)' }}>0 × 0</span>
            </div>
            <div data-o="marquee" className="absolute overflow-hidden rounded-2xl border-2 border-dashed" style={{ borderColor: 'var(--color-a-image)' }}>
              <div data-o="shimmer" className="absolute inset-0 opacity-0" style={{ background: 'linear-gradient(110deg, transparent 30%, rgba(167,139,250,.18) 50%, transparent 70%)', backgroundSize: '200% 100%', animation: 'shimmer 1.2s linear infinite' }}>
                <span data-o="pct" className="absolute bottom-3 left-3 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink" style={{ background: 'var(--color-a-image)' }}>generating… 0%</span>
              </div>
            </div>
            {SKELETONS.map(k => <div key={k} data-sk={k} className="absolute rounded-lg border border-white/10 bg-white/[0.06]" />)}
            <div data-o="sel" className="absolute rounded-xl border-2 opacity-0" style={{ borderColor: 'var(--color-a-style)' }}>
              {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map(p => <i key={p} className={`absolute h-2 w-2 bg-white ${p}`} />)}
            </div>
            <div data-o="swatch" className="absolute top-0 left-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white opacity-0 shadow-lg" style={{ background: 'linear-gradient(180deg,#fff,#2ee6ac)' }} />

            {AGENTS.map(a => (
              <div key={a.key} data-cursor={a.key} className="absolute top-0 left-0 flex items-start will-change-transform">
                <span data-ripple className="absolute -top-3 -left-3 h-6 w-6 rounded-full border-2 opacity-0" style={{ borderColor: a.color }} />
                <svg width="20" height="22" viewBox="0 0 20 22" className="drop-shadow-lg"><path d="M2 2l15 8.5-6.6 1.7L7 19z" fill={a.color} stroke="#0b0b0d" strokeWidth="1.5" strokeLinejoin="round" /></svg>
                <span className="mt-4 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap text-ink shadow-lg" style={{ background: a.color }}>{a.name}</span>
              </div>
            ))}

            <ul data-o="log" className="glass absolute bottom-6 left-5 hidden w-72 space-y-1 rounded-xl p-3 font-mono text-[11px] text-muted [@media(min-height:820px)]:lg:block xl:left-[110px]">
              {LOG.map(l => <li key={l} data-log><span className="text-accent">✓</span> {l}</li>)}
            </ul>
          </div>
          <button onClick={() => finishRef.current()} className="glass absolute right-5 bottom-6 z-30 min-h-11 cursor-pointer rounded-lg px-3 font-mono text-xs text-muted transition hover:text-fg">
            skip intro ⏭
          </button>
          <style>{'@keyframes shimmer { from { background-position: 200% 0 } to { background-position: -200% 0 } }'}</style>
        </>
      )}
    </section>
  )
}
