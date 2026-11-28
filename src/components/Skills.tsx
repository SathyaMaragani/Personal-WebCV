import { lazy, Suspense } from 'react'
import SectionHeader from './SectionHeader'

// Perf: the globe (canvas + 35 brand logos) is far below the fold, so it loads after first paint
const TechGlobe = lazy(() => import('./TechGlobe'))

export default function Skills() {
  return (
    <section id="stack" className="w-full px-5 py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader eyebrow="Stack" title="Stack I reach for" note="35 tools from my projects in orbit around a live hologram. Hover or focus any orb to pause it and read its name." />
        <Suspense fallback={<div className="h-[min(60vw,600px)] max-sm:h-[100vw]" />}>
          <TechGlobe />
        </Suspense>
      </div>
    </section>
  )
}
