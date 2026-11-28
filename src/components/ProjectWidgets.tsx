import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import type { WidgetKey } from '../data/projects'

/** Steps 0..n-1 on an interval, only while on screen and motion is allowed. */
function useStep(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-80px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const live = inView && !reduce
  useEffect(() => {
    if (!live) return
    const id = setInterval(() => setStep(s => (s + 1) % n), ms)
    return () => clearInterval(id)
  }, [live, n, ms])
  // reduced motion: freeze on the last step, which is a complete frame for every widget
  return { ref, step: reduce ? n - 1 : step, live }
}

function Frame({ label, accent, children, r }: { label: string; accent: string; children: ReactNode; r: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={r} className="overflow-hidden rounded-[18px] border border-line bg-[#0d0e12]/80">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2 font-mono text-[11px] text-dim">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
        <span>{label}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

/* ── Vesyn: agents pass messages, memory feeds the next run ── */
const VN = { mem: [160, 182], orch: [160, 30], search: [40, 100], valid: [125, 106], critic: [210, 106], eval: [285, 100] } as const
const VE: [keyof typeof VN, keyof typeof VN, string][] = [
  ['mem', 'orch', 'recall earlier findings'], ['orch', 'search', 'search synthesis routes'], ['orch', 'valid', 'validate each step'],
  ['valid', 'critic', 'apply lessons to flagged transforms'], ['critic', 'eval', 'rank routes'], ['eval', 'mem', 'retain the outcome'],
]
function Vesyn({ accent }: { accent: string }) {
  const { ref, step } = useStep(VE.length, 1100)
  const [a, b, msg] = VE[step]
  return (
    <Frame r={ref} label="vesyn · agents.graph" accent={accent}>
      <svg viewBox="0 0 320 205" className="w-full">
        {VE.map(([x, y], i) => (
          <line key={i} x1={VN[x][0]} y1={VN[x][1]} x2={VN[y][0]} y2={VN[y][1]} stroke={i === step ? accent : '#2a2a33'} strokeWidth={i === step ? 2 : 1} strokeDasharray={x === 'eval' || x === 'mem' ? '4 4' : undefined} />
        ))}
        <motion.circle key={step} r="4" fill={accent} initial={{ cx: VN[a][0], cy: VN[a][1] }} animate={{ cx: VN[b][0], cy: VN[b][1] }} transition={{ duration: 0.8, ease: 'easeInOut' }} />
        {Object.entries(VN).map(([k, [x, y]]) => {
          const on = k === a || k === b
          return (
            <g key={k}>
              <rect x={x - 34} y={y - 12} width="68" height="24" rx="6" fill={on ? `${accent}22` : '#16161c'} stroke={on ? accent : '#2a2a33'} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono" fill={on ? '#fff' : '#8b8f99'}>{k === 'mem' ? 'hindsight' : k}</text>
            </g>
          )
        })}
      </svg>
      <p className="mt-2 font-mono text-xs text-muted"><span style={{ color: accent }}>→</span> {msg}</p>
    </Frame>
  )
}

/* ── EKIP: typo-tolerant search with permission filtering ── */
const QUERY = 'remte workng standrd'
const HITS = [
  { t: 'Hybrid and Remote Working Standard', m: 'fuzzy', s: '0.94' },
  { t: 'Home Office Equipment Policy', m: 'semantic', s: '0.81' },
  { t: 'Board minutes: remote pay review', m: 'restricted', s: '—' },
  { t: 'Travel and Expenses Procedure', m: 'keyword', s: '0.42' },
]
function Ekip({ accent }: { accent: string }) {
  const { ref, step } = useStep(QUERY.length + 12, 110)
  const typed = QUERY.slice(0, step)
  const shown = Math.max(0, step - QUERY.length)
  return (
    <Frame r={ref} label="ekip · search?mode=hybrid" accent={accent}>
      <div className="flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2 font-mono text-sm">
        <span className="text-dim">⌕</span><span className="text-fg">{typed}</span><span className="caret text-accent" />
      </div>
      <ul className="mt-3 space-y-1.5">
        {HITS.map((h, i) => (
          <motion.li key={h.t} initial={false} animate={{ opacity: shown > i * 2 ? 1 : 0, y: shown > i * 2 ? 0 : 6 }}
            className={`flex items-center justify-between gap-3 rounded-md px-3 py-2 text-xs ${h.m === 'restricted' ? 'border border-dashed border-line text-dim' : 'bg-white/[0.03] text-fg'}`}>
            <span className="truncate">{h.m === 'restricted' ? '🔒 hidden: no read grant, filtered before ranking' : h.t}</span>
            {h.m !== 'restricted' && <span className="shrink-0 font-mono text-[10px]"><span style={{ color: accent }}>{h.m}</span> <span className="text-dim">{h.s}</span></span>}
          </motion.li>
        ))}
      </ul>
    </Frame>
  )
}

/* ── LuckyLook: Ctrl+Alt+L → frosted answer ── */
function LuckyLook({ accent }: { accent: string }) {
  const { ref, step } = useStep(12, 450)
  const key = (k: string, i: number) => (
    <kbd className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${step >= i && step < 4 ? 'border-white/60 bg-white/15 text-white' : 'border-line bg-panel text-muted'}`}>{k}</kbd>
  )
  const open = step >= 4
  return (
    <Frame r={ref} label="luckylook · on-device, no cloud" accent={accent}>
      <div className="flex justify-center gap-1.5">{key('Ctrl', 1)}{key('Alt', 2)}{key('L', 3)}</div>
      <motion.div initial={false} animate={{ opacity: open ? 1 : 0.15, scale: open ? 1 : 0.97 }}
        className="mt-4 rounded-xl border border-white/15 p-4 text-xs text-white"
        style={{ background: 'linear-gradient(135deg,#9d174d99,#4c1d95aa 45%,#0e7490aa)' }}>
        <p className="rounded-lg bg-white/15 px-3 py-1.5 font-medium">Is my PC healthy?</p>
        <p className={`mt-2 transition-opacity ${step >= 6 ? 'opacity-100' : 'opacity-0'}`}>✓ Checking machine</p>
        <p className={`transition-opacity ${step >= 7 ? 'opacity-100' : 'opacity-0'}`}>✓ Checking disk</p>
        <div className={`mt-2 space-y-1 transition-opacity ${step >= 8 ? 'opacity-100' : 'opacity-0'}`}>
          <p className="font-semibold">Your PC looks healthy overall.</p>
          {[['C:', 85], ['D:', 62]].map(([d, u]) => (
            <div key={d} className="flex items-center gap-2 font-mono text-[10px]"><span className="w-4">{d}</span>
              <span className="h-1.5 flex-1 rounded bg-white/20"><span className="block h-full rounded bg-white" style={{ width: `${u}%` }} /></span>{u}%</div>
          ))}
        </div>
      </motion.div>
    </Frame>
  )
}

/* ── NSEQuant: live 5-level book + model prediction ── */
function rng(seed: number) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647) }
function NSEQuant({ accent }: { accent: string }) {
  const { ref, step } = useStep(1000, 600)
  const r = rng(step + 7)
  const asks = Array.from({ length: 5 }, () => 20 + r() * 80)
  const bids = Array.from({ length: 5 }, () => 20 + r() * 80)
  const up = r(), down = r() * (1 - up), flat = 1 - up - down
  const probs: [string, number][] = [['↑ up', up], ['→ flat', flat], ['↓ down', down]]
  const best = probs.reduce((m, p) => (p[1] > m[1] ? p : m))
  const mid = (24310.5 + (r() - 0.5) * 3).toFixed(2)
  const row = (w: number, side: 'a' | 'b', i: number) => (
    <div key={side + i} className="relative flex h-5 items-center justify-between px-2 font-mono text-[10px]">
      <span className={`absolute inset-y-0.5 ${side === 'a' ? 'right-0 bg-red-500/20' : 'right-0 bg-emerald-500/20'} transition-all duration-500`} style={{ width: `${w}%` }} />
      <span className={`relative ${side === 'a' ? 'text-red-400' : 'text-emerald-400'}`}>{(24310.5 + (side === 'a' ? 5 - i : -i - 1) * 0.5).toFixed(1)}</span>
      <span className="relative text-muted">{Math.round(w * 3)}</span>
    </div>
  )
  return (
    <Frame r={ref} label="nsequant · simulated LOB L5" accent={accent}>
      <div className="grid grid-cols-[1fr_auto] gap-4">
        <div>
          {asks.map((w, i) => row(w, 'a', i))}
          <div className="my-1 border-y border-line py-1 text-center font-mono text-xs text-fg">mid {mid}</div>
          {bids.map((w, i) => row(w, 'b', i))}
        </div>
        <div className="flex w-28 flex-col justify-center gap-2 font-mono text-[10px]">
          <span className="text-dim">p(next 10 events)</span>
          {probs.map(([l, p]) => (
            <div key={l}>
              <div className="flex justify-between"><span className={l === best[0] ? 'text-fg' : 'text-dim'}>{l}</span><span className="text-muted">{p.toFixed(2)}</span></div>
              <div className="h-1 rounded bg-white/10"><div className="h-full rounded transition-all duration-500" style={{ width: `${p * 100}%`, background: accent }} /></div>
            </div>
          ))}
          <span className="mt-2 rounded border border-line px-1.5 py-1 text-center text-muted">int8 · 532 B<br />~0.14 µs/tick</span>
        </div>
      </div>
    </Frame>
  )
}

/* ── Aero: flight arc + seat pick ── */
const ARC = 'M 20 120 Q 160 -10 300 110'
function Aero({ accent }: { accent: string }) {
  const { ref, step, live } = useStep(24, 900)
  const seat = (step * 7) % 24
  return (
    <Frame r={ref} label="aero · booking/seat-select" accent={accent}>
      <svg viewBox="0 0 320 140" className="w-full overflow-visible">
        <path d={ARC} fill="none" stroke="#2a2a33" strokeWidth="1.5" strokeDasharray="5 6" />
        <circle cx="20" cy="120" r="4" fill={accent} /><circle cx="300" cy="110" r="4" fill={accent} />
        <text x="20" y="137" fontSize="10" fill="#8b8f99" fontFamily="JetBrains Mono" textAnchor="middle">HYD</text>
        <text x="300" y="127" fontSize="10" fill="#8b8f99" fontFamily="JetBrains Mono" textAnchor="middle">DXB</text>
        <g style={{ offsetPath: `path('${ARC}')`, offsetRotate: 'auto', animation: 'fly 4.5s ease-in-out infinite', animationPlayState: live ? 'running' : 'paused' }}>
          <path d="M-9 0 L9 0 M2 -7 L-2 0 L2 7 M-8 -3 L-6 0 L-8 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      </svg>
      <div className="mx-auto mt-2 grid w-fit grid-cols-[repeat(3,1fr)_12px_repeat(3,1fr)] gap-1.5">
        {Array.from({ length: 24 }, (_, i) => [
          ...(i % 6 === 3 ? [<span key={`gap${i}`} />] : []),
          <span key={i} className="h-4 w-5 rounded-t-md transition-colors duration-300" style={{ background: i === seat ? accent : [2, 9, 13, 20].includes(i) ? '#3a3a44' : '#1d1d24', border: '1px solid #2a2a33' }} />,
        ])}
      </div>
      <p className="mt-3 text-center font-mono text-[11px] text-muted">seat <span style={{ color: accent }}>{Math.floor(seat / 6) + 12}{'ABCDEF'[seat % 6]}</span> selected · 3D cabin view</p>
      <style>{'@keyframes fly { from { offset-distance: 0% } to { offset-distance: 100% } }'}</style>
    </Frame>
  )
}

/* ── Babuhub: step through Java with live stack / heap ── */
const CODE = ['int a = 5;', 'int b = 7;', 'int sum = a + b;', 'String s = "sum=" + sum;', 'System.out.println(s);']
const STACK = [['a', '5'], ['b', '7'], ['sum', '12'], ['s', '→ #1']]
function Babuhub({ accent }: { accent: string }) {
  const { ref, step } = useStep(CODE.length + 1, 1100)
  return (
    <Frame r={ref} label="babuhub · Main.java ▶ step" accent={accent}>
      <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <pre className="font-mono text-[11px] leading-6">
          {CODE.map((l, i) => (
            <div key={i} className="rounded px-2 transition-colors" style={{ background: i === step ? `${accent}22` : 'transparent', color: i === step ? '#fff' : '#8b8f99' }}>
              <span className="mr-3 text-dim">{i + 1}</span>{l}
            </div>
          ))}
        </pre>
        <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded-md border border-line p-2"><p className="mb-1 text-dim">stack</p>
            {STACK.slice(0, Math.min(step, 4)).map(([k, v]) => <motion.p key={k} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-fg">{k} <span style={{ color: accent }}>{v}</span></motion.p>)}
          </div>
          <div className="rounded-md border border-line p-2"><p className="mb-1 text-dim">heap</p>
            {step >= 4 && <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="rounded bg-white/5 px-1 text-fg">#1 "sum=12"</motion.p>}
          </div>
        </div>
      </div>
      <p className="mt-2 font-mono text-[11px] text-muted">{step === 5 ? <span style={{ color: accent }}>› sum=12</span> : '› …'}</p>
    </Frame>
  )
}

const MAP: Record<WidgetKey, (p: { accent: string }) => ReactNode> = { vesyn: Vesyn, ekip: Ekip, luckylook: LuckyLook, nsequant: NSEQuant, aero: Aero, babuhub: Babuhub }
export default function ProjectWidget({ id, accent }: { id: WidgetKey; accent: string }) {
  const W = MAP[id]
  return <W accent={accent} />
}
