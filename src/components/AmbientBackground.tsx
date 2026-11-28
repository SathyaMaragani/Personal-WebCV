/**
 * Fixed, page-wide living backdrop (CSS-only, GPU-friendly transforms/opacity):
 * drifting aurora lights · perspective grid with a scanning glow · twinkling dust · light sweep · film grain.
 * Reduced motion: the global rule in index.css freezes every animation into a still frame.
 */
export default function AmbientBackground() {
  return (
    <div aria-hidden className="ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* aurora lights */}
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="aurora aurora-d" />

      {/* perspective floor grid, with a glow line travelling across it */}
      <div className="bg-floor">
        <div className="bg-floor-grid"><div className="bg-floor-lines" /></div>
        <div className="bg-floor-scan"><div className="bg-floor-band" /></div>
      </div>

      {/* star dust, two parallax layers */}
      <div className="dust dust-a" />
      <div className="dust dust-b" />

      {/* occasional diagonal light sweep */}
      <div className="sweep" />

      {/* film grain + vignette keep it from looking flat or banded */}
      <div className="grain" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(5,5,7,.75) 100%)' }} />
    </div>
  )
}
