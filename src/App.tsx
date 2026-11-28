import { useState } from 'react'
import Navbar from './components/Navbar'
import AgentHero from './components/AgentHero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AmbientBackground from './components/AmbientBackground'
import GlassCursor from './components/GlassCursor'

export default function App() {
  const [navReady, setNavReady] = useState(false)
  return (
    <div className="relative min-h-screen w-full">
      <AmbientBackground />
      <GlassCursor />
      <Navbar visible={navReady} />
      <main id="main" className="w-full">
        <AgentHero onNav={() => setNavReady(true)} />
        {/* xl: leave room for the fixed side rail */}
        <div className="xl:pl-[92px]">
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}
