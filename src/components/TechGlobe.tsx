import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  siReact, siNextdotjs, siTypescript, siJavascript, siTailwindcss, siVite, siThreedotjs, siFramer, siGreensock, siHtml5, siCss, siReactrouter,
  siNodedotjs, siExpress, siSocketdotio, siPython, siFastapi, siSpringboot, siOpenjdk, siPostgresql, siMongodb, siQdrant, siFirebase,
  siLanggraph, siOllama, siPytorch, siOpencv, siJupyter, siC, siLeaflet, siDocker, siGithubactions, siVercel, siGit, siFigma,
  type SimpleIcon,
} from 'simple-icons'

type Tech = [SimpleIcon, string?] // icon + optional label override

/** Three orbits: each a true circle in its own plane, tipped toward the viewer (pitch) and rolled in the screen plane (roll), in degrees. */
const RINGS: { name: string; techs: Tech[]; speed: number; k: number; pitch: number; roll: number }[] = [
  { name: 'Frontend', speed: 0.22, k: 1.5, pitch: 24, roll: -16, techs: [[siReact], [siNextdotjs], [siTypescript], [siJavascript], [siTailwindcss], [siVite], [siThreedotjs], [siFramer, 'Framer Motion'], [siGreensock, 'GSAP'], [siHtml5], [siCss, 'CSS3'], [siReactrouter]] },
  { name: 'Backend & data', speed: -0.15, k: 1.98, pitch: 17, roll: 11, techs: [[siNodedotjs], [siExpress], [siSocketdotio, 'Socket.IO'], [siPython], [siFastapi], [siSpringboot], [siOpenjdk, 'Java'], [siPostgresql], [siMongodb], [siQdrant], [siFirebase]] },
  { name: 'AI & tools', speed: 0.1, k: 2.46, pitch: 12, roll: -5, techs: [[siLanggraph], [siOllama], [siPytorch], [siOpencv], [siJupyter], [siC], [siLeaflet], [siDocker], [siGithubactions], [siVercel], [siGit], [siFigma]] },
]
const ALL = RINGS.flatMap((r, ri) => r.techs.map((t, i) => ({ icon: t[0], label: t[1] ?? t[0].title, ri, i, n: r.techs.length })))

// near-black brand marks (Next.js, Vercel, Express…) render white on the dark glass
const lum = (hex: string) => { const n = parseInt(hex, 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 }
const ink = (hex: string) => (lum(hex) < 0.25 ? '#e8eaee' : `#${hex}`)

// ── hologram earth: coarse land mask as [lat band centre, [lonFrom, lonTo]…] in 5° bands ──
// ponytail: hand-approximated continents, good enough for a dot hologram; swap for a real geo mask if it ever needs accuracy
const LAND: [number, number[][]][] = [
  [82.5, [[-90, -62], [-60, -25]]], [77.5, [[-120, -75], [-70, -20], [15, 25], [95, 105]]],
  [72.5, [[-160, -140], [-125, -80], [-55, -22], [18, 30], [55, 60], [70, 140]]],
  [67.5, [[-165, -60], [-55, -30], [-24, -13], [12, 180]]], [62.5, [[-165, -65], [-50, -40], [5, 180]]],
  [57.5, [[-158, -95], [-78, -60], [-6, -2], [5, 18], [22, 140], [155, 163]]],
  [52.5, [[-130, -56], [-10, 2], [4, 140], [156, 160]]], [47.5, [[-125, -53], [-5, 135], [140, 145]]],
  [42.5, [[-124, -70], [-9, 3], [10, 28], [40, 47], [54, 132], [139, 142]]],
  [37.5, [[-123, -76], [-9, -1], [3, 10], [14, 16], [21, 23], [26, 122], [126, 129], [132, 141]]],
  [32.5, [[-118, -80], [-10, 32], [34, 122], [130, 132]]], [27.5, [[-113, -97], [-83, -80], [-15, 33], [35, 122]]],
  [22.5, [[-106, -97], [-84, -75], [-17, 37], [39, 60], [68, 90], [92, 121]]],
  [17.5, [[-102, -88], [-77, -65], [-16, 42], [43, 53], [73, 84], [94, 110], [120, 122]]],
  [12.5, [[-90, -83], [-17, 51], [75, 80], [98, 108], [122, 126]]], [7.5, [[-80, -60], [-13, 48], [80, 81], [98, 104], [122, 126]]],
  [2.5, [[-80, -50], [9, 42], [95, 118], [120, 125]]], [-2.5, [[-81, -41], [10, 40], [100, 122], [131, 150]]],
  [-7.5, [[-79, -35], [13, 40], [106, 115], [138, 148]]], [-12.5, [[-77, -38], [13, 41], [48, 50], [130, 142]]],
  [-17.5, [[-71, -39], [12, 38], [44, 50], [122, 146]]], [-22.5, [[-70, -41], [14, 35], [43, 48], [114, 150]]],
  [-27.5, [[-71, -49], [15, 32], [114, 153]]], [-32.5, [[-71, -53], [18, 28], [116, 124], [134, 151]]],
  [-37.5, [[-73, -57], [140, 150], [174, 178]]], [-42.5, [[-74, -63], [145, 148], [171, 174]]],
  [-47.5, [[-75, -66], [167, 170]]], [-52.5, [[-74, -66]]],
  [-67.5, [[-180, 180]]], [-72.5, [[-180, 180]]], [-77.5, [[-180, 180]]],
]
const D = Math.PI / 180
const LAND_PTS: [number, number][] = []
for (const [lat, spans] of LAND) for (const [a, b] of spans) for (let lon = a; lon <= b; lon += 2.5) for (const dl of [-1.25, 1.25]) LAND_PTS.push([(lat + dl) * D, lon * D])
const GRID_PTS: [number, number][] = []
for (let lat = -60; lat <= 60; lat += 30) for (let lon = -180; lon < 180; lon += 3) GRID_PTS.push([lat * D, lon * D])
for (let lon = -180; lon < 180; lon += 30) for (let lat = -84; lat <= 84; lat += 4) GRID_PTS.push([lat * D, lon * D])

const TILT = 0.38 // earth tilt toward the viewer, radians

type V = { x: number; y: number; z: number }

/** Point at angle th on a ring of radius r, in screen space (x right, y down, z toward the viewer). */
function orbitPoint(r: number, th: number, pitch: number, roll: number): V {
  const x0 = r * Math.cos(th), z0 = r * Math.sin(th) // circle in the horizontal plane
  const y1 = z0 * Math.sin(pitch), z1 = z0 * Math.cos(pitch) // tipped toward the viewer
  return { x: x0 * Math.cos(roll) - y1 * Math.sin(roll), y: x0 * Math.sin(roll) + y1 * Math.cos(roll), z: z1 } // rolled in the screen plane
}

export default function TechGlobe() {
  const wrap = useRef<HTMLDivElement>(null)
  const backCv = useRef<HTMLCanvasElement>(null)
  const frontCv = useRef<HTMLCanvasElement>(null)
  const holo = useRef<HTMLDivElement>(null)
  const orbs = useRef<(HTMLLIElement | null)[]>([])
  const paused = useRef(false)
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<string | null>(null)

  useEffect(() => {
    const el = wrap.current!, bc = backCv.current!, fc = frontCv.current!, hl = holo.current!
    const bx = bc.getContext('2d')!, fx = fc.getContext('2d')!
    let W = 0, H = 0, R = 0, orbSize = 48, dpr = 1, raf = 0, last = 0, t = 0, visible = true
    const radius = (k: number) => Math.min(R * k, W / 2 - orbSize * 0.6)

    // Perf: everything that only depends on size is computed once per resize, not per frame.
    let atm: CanvasGradient, body: CanvasGradient
    let frontRings: { path: Path2D; style: string }[] = []
    const ringR: number[] = []
    const zCache: string[] = []

    const size = () => {
      W = el.clientWidth
      H = W < 640 ? W : Math.min(W * 0.6, 600)
      el.style.height = `${H}px`
      R = Math.min(W / 5.4, H * 0.27)
      orbSize = W < 640 ? 32 : 48
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (const c of [bc, fc]) { c.width = W * dpr; c.height = H * dpr; c.style.width = `${W}px`; c.style.height = `${H}px` }
      Object.assign(hl.style, { width: `${R * 2}px`, height: `${R * 2}px`, left: `${W / 2 - R}px`, top: `${H / 2 - R}px` })

      const cx = W / 2, cy = H / 2
      atm = fx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.3)
      atm.addColorStop(0, 'rgba(46,230,172,0.22)'); atm.addColorStop(1, 'rgba(46,230,172,0)')
      body = fx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
      body.addColorStop(0, 'rgba(56,189,248,0.18)'); body.addColorStop(1, 'rgba(8,26,30,0.62)')

      // rings are fixed in space: far halves go on the back canvas once, near halves become cached paths
      bx.setTransform(dpr, 0, 0, dpr, 0, 0); bx.clearRect(0, 0, W, H)
      frontRings = []
      const N = 160
      RINGS.forEach((ring, i) => {
        const r = radius(ring.k), pitch = ring.pitch * D, roll = ring.roll * D
        ringR[i] = r
        const back = new Path2D(), front = new Path2D()
        for (let j = 0; j < N; j++) {
          const a = orbitPoint(r, (j / N) * Math.PI * 2, pitch, roll), b = orbitPoint(r, ((j + 1) / N) * Math.PI * 2, pitch, roll)
          const path = a.z + b.z > 0 ? front : back
          path.moveTo(cx + a.x, cy + a.y); path.lineTo(cx + b.x, cy + b.y)
        }
        bx.strokeStyle = i === 0 ? 'rgba(46,230,172,0.14)' : 'rgba(170,190,255,0.08)'
        bx.lineWidth = 1; bx.stroke(back)
        frontRings.push({ path: front, style: i === 0 ? 'rgba(46,230,172,0.5)' : 'rgba(170,190,255,0.32)' })
      })

      orbs.current.forEach(n => { if (n) n.style.width = n.style.height = `${orbSize}px` })
      zCache.length = 0
    }

    // precomputed trig for every dot on the sphere
    const prep = (pts: [number, number][]) => ({ cl: Float32Array.from(pts, p => Math.cos(p[0])), sl: Float32Array.from(pts, p => Math.sin(p[0])), lon: Float32Array.from(pts, p => p[1]) })
    const GRID = prep(GRID_PTS), LANDP = prep(LAND_PTS)
    const ct = Math.cos(TILT), st = Math.sin(TILT)

    const drawEarth = (ctx: CanvasRenderingContext2D, rot: number) => {
      const cx = W / 2, cy = H / 2
      ctx.fillStyle = atm; ctx.beginPath(); ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = 'rgba(46,230,172,0.45)'; ctx.lineWidth = 1; ctx.stroke()
      // one path per colour instead of a fillStyle change + fill per dot
      const plot = (P: ReturnType<typeof prep>, r: number, front: string, back: string) => {
        const f = new Path2D(), b = new Path2D(), h = r / 2
        for (let i = 0; i < P.lon.length; i++) {
          const a = P.lon[i] + rot, x = P.cl[i] * Math.sin(a), z0 = P.cl[i] * Math.cos(a)
          const y = P.sl[i] * ct - z0 * st, z = P.sl[i] * st + z0 * ct
          ;(z > 0 ? f : b).rect(cx + x * R - h, cy - y * R - h, r, r)
        }
        ctx.fillStyle = back; ctx.fill(b)
        ctx.fillStyle = front; ctx.fill(f)
      }
      plot(GRID, 1, 'rgba(120,220,255,0.35)', 'rgba(120,220,255,0.06)')
      plot(LANDP, 2.2, 'rgba(46,230,172,0.95)', 'rgba(46,230,172,0.12)')
    }

    const drawRings = () => {
      fx.lineWidth = 1.2
      for (const r of frontRings) { fx.strokeStyle = r.style; fx.stroke(r.path) }
    }

    const placeOrbs = () => {
      for (let idx = 0; idx < ALL.length; idx++) {
        const node = orbs.current[idx]
        if (!node) continue
        const o = ALL[idx], ring = RINGS[o.ri], r = ringR[o.ri]
        const th = t * ring.speed + (o.i / o.n) * Math.PI * 2 + o.ri * 0.5
        const p = orbitPoint(r, th, ring.pitch * D, ring.roll * D)
        const depth = p.z / r // -1 far … +1 near
        const behindGlobe = p.z < 0 && Math.hypot(p.x, p.y) < R
        node.style.transform = `translate3d(${p.x - orbSize / 2}px, ${p.y - orbSize / 2}px, 0) scale(${0.66 + 0.2 * (depth + 1)})`
        node.style.opacity = String(behindGlobe ? 0.35 : 0.55 + 0.225 * (depth + 1))
        // z-order only changes when an orb crosses a depth band: skip the style write otherwise
        const z = String(p.z > 0 ? 40 + Math.round(depth * 10) : 10 + Math.round((depth + 1) * 4))
        if (zCache[idx] !== z) { zCache[idx] = z; node.style.zIndex = z }
      }
    }

    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      if (!paused.current) t += dt
      fx.setTransform(dpr, 0, 0, dpr, 0, 0); fx.clearRect(0, 0, W, H) // back canvas holds the static far ring halves
      drawEarth(fx, t * 0.25)
      drawRings()
      placeOrbs()
      if (visible && !reduce) raf = requestAnimationFrame(frame)
    }
    const start = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame) }

    size()
    start()
    const ro = new ResizeObserver(() => { size(); start() })
    ro.observe(el)
    // only animate while on screen
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else cancelAnimationFrame(raf) })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [reduce])

  const pause = (label: string | null) => { paused.current = !!label; setHover(label) }

  return (
    <div ref={wrap} className="relative w-full select-none">
      {/* back to front: far ring halves (z 0) · far orbs (z 10–18) · globe + near ring halves (z 20) · near orbs (z 30–50) */}
      <canvas ref={backCv} aria-hidden className="pointer-events-none absolute inset-0 z-0" />
      <canvas ref={frontCv} aria-hidden className="pointer-events-none absolute inset-0 z-20" />
      <div ref={holo} aria-hidden className="pointer-events-none absolute z-20">
        <div className="absolute inset-0 overflow-hidden rounded-full mix-blend-screen">
          <div className="h-full w-full" style={{ background: 'repeating-linear-gradient(180deg, rgba(46,230,172,.07) 0 1px, transparent 1px 4px)' }} />
          <div className="absolute inset-x-0 h-1/3" style={{ background: 'linear-gradient(180deg, transparent, rgba(46,230,172,.18), transparent)', animation: 'holo-scan 3.6s linear infinite' }} />
        </div>
        <div className="absolute -bottom-[14%] left-1/2 h-[16%] w-[86%] -translate-x-1/2 rounded-[50%] border border-accent/40" style={{ background: 'radial-gradient(ellipse, rgba(46,230,172,.32), transparent 70%)' }} />
        <span className="glass absolute -bottom-[30%] left-1/2 -translate-x-1/2 rounded-md px-2 py-0.5 font-mono text-[10px] tracking-[0.25em] text-muted">TECH MAP</span>
      </div>

      <ul aria-label="Technologies I use" className="absolute top-1/2 left-1/2 h-0 w-0">
        {ALL.map((o, idx) => (
          <li key={o.icon.slug} ref={n => { orbs.current[idx] = n }} tabIndex={0} aria-label={o.label}
            onMouseEnter={() => pause(o.label)} onMouseLeave={() => pause(null)}
            onFocus={() => pause(o.label)} onBlur={() => pause(null)}
            className="absolute top-0 left-0 grid cursor-pointer place-items-center rounded-full outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-accent"
            style={{
              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.62) 0%, rgba(255,255,255,.14) 36%, #${o.icon.hex}33 66%, rgba(11,11,13,.7) 100%)`,
              border: '1px solid rgba(255,255,255,.45)',
              boxShadow: `0 0 22px 4px #${o.icon.hex}40, 0 8px 22px rgba(0,0,0,.55), inset 0 2px 2px rgba(255,255,255,.7)`,
            }}>
            <svg viewBox="0 0 24 24" className="h-[46%] w-[46%]" fill={ink(o.icon.hex)} aria-hidden><path d={o.icon.path} /></svg>
            <span className={`glass pointer-events-none absolute top-full mt-2 rounded-md px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-fg transition-opacity ${hover === o.label ? 'opacity-100' : 'opacity-0'}`}>{o.label}</span>
          </li>
        ))}
      </ul>

      <p className="sr-only">{RINGS.map(r => `${r.name}: ${r.techs.map(t => t[1] ?? t[0].title).join(', ')}.`).join(' ')}</p>
      <style>{'@keyframes holo-scan { from { top: -35% } to { top: 100% } }'}</style>
    </div>
  )
}
