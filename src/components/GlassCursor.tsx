import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="button"], [tabindex]:not([tabindex="-1"]), input, textarea, select, label'

/** Glowing dot cursor that tracks the pointer exactly. Mouse/trackpad only; touch keeps the OS behaviour. */
export default function GlassCursor() {
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const d = dot.current!
    document.documentElement.classList.add('glass-cursor')
    let hot = false

    const move = (e: PointerEvent) => {
      d.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`
      const isHot = !!(e.target as Element | null)?.closest?.(INTERACTIVE)
      if (isHot !== hot) { hot = isHot; d.dataset.hot = String(hot) }
      d.style.opacity = '1'
    }
    const leave = () => { d.style.opacity = '0' }
    const press = () => { d.dataset.down = 'true' }
    const release = () => { d.dataset.down = 'false' }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('glass-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <div ref={dot} aria-hidden className="cursor-dot pointer-events-none fixed top-0 left-0 z-[101] h-2.5 w-2.5 rounded-full opacity-0" />
}
