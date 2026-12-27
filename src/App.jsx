import { headerLinks } from './data/navigation'
import useMagnetic from './hooks/useMagnetic'
import useActiveSection from './hooks/useActiveSection'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

// The list of section ids never changes, so it lives outside the component
const sectionIds = headerLinks.map((link) => link.id)

export default function App() {
  const active = useActiveSection(sectionIds)
  useMagnetic()

  return (
    <>
      <Navbar active={active} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
