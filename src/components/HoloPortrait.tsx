import { useEffect, useRef } from 'react'
import portrait from '../assets/generated/portrait.txt?raw'

const RAMP = ' .:-=+*csoS#%@' // dark to bright: a character's place in the ramp is also its brightness
const ROWS = portrait.split('\n')
const CW = 8, CH = CW / 0.6 // JetBrains Mono cell; the canvas is drawn once at this size and CSS scales it
const W = 140 * CW, H = ROWS.length * CH

/** ASCII portrait projected as a hologram. Drawn once; all motion is CSS (see .holo in index.css). */
export default function HoloPortrait({ className = '' }: { className?: string }) {
  const main = useRef<HTMLCanvasElement>(null)
  const ghost = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const tint = (c: CanvasRenderingContext2D, fill: string | CanvasGradient) => {
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-in'; c.fillStyle = fill; c.fillRect(0, 0, W, H)
      c.globalCompositeOperation = 'source-over'
    }
    const draw = () => {
      const c = main.current?.getContext('2d'), g = ghost.current?.getContext('2d')
      if (!c || !g) return
      c.clearRect(0, 0, W, H); g.clearRect(0, 0, W, H)
      c.font = `700 ${CH}px "JetBrains Mono", monospace`
      c.textBaseline = 'top'
      ROWS.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          if (row[x] === ' ') continue
          c.globalAlpha = 0.12 + 0.88 * (RAMP.indexOf(row[x]) / (RAMP.length - 1)) ** 1.4
          c.fillText(row[x], x * CW, y * CH)
        }
      })
      const grad = c.createLinearGradient(0, 0, 0, H)
      grad.addColorStop(0, '#a5e8ff'); grad.addColorStop(0.45, '#8ff7d8'); grad.addColorStop(1, '#2ee6ac')
      tint(c, grad)
      g.drawImage(c.canvas, 0, 0); tint(g, '#a78bfa')
    }
    document.fonts.load(`700 ${CH}px "JetBrains Mono"`).then(draw, draw)
  }, [])

  return (
    <div role="img" aria-label="Hologram portrait of Sathya Krishna made of text characters" className={`holo ${className}`}>
      <div className="holo-beam" />
      <div className="holo-base" />
      <div className="holo-figure">
        <canvas ref={main} width={W} height={H} />
        <canvas ref={ghost} width={W} height={H} className="holo-ghost" />
        <div className="holo-lines" />
        <div className="holo-band" />
      </div>
    </div>
  )
}
