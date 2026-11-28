import SectionHeader from './SectionHeader'
import TechGlobe from './TechGlobe'

export default function Skills() {
  return (
    <section id="stack" className="w-full px-5 py-28">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader eyebrow="Stack" title="Stack I reach for" note="35 tools from my projects in orbit around a live hologram. Hover or focus any orb to pause it and read its name." />
        <TechGlobe />
      </div>
    </section>
  )
}
