import { useRef } from 'react'
import { useSectionReveals } from './components/v3/useSectionReveals.js'
import Header from './components/v3/Header.jsx'
import { About, Contact, FAQ, Footer, Hero, Problem, Projects, Solution } from './components/v3/Sections.jsx'

export default function App() {
  const content = useRef(null)
  useSectionReveals(content)

  return (
    <>
      <a className="v3-skip" href="#v3-content">Saltar al contenido</a>
      <Header />
      <main ref={content} id="v3-content" tabIndex={-1}>
        <Hero />
        <Problem />
        <Solution />
        <Projects />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
