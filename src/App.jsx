import { useEffect, useRef, useState } from 'react'
import IntroOverlay from './components/IntroOverlay'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ExperienceSection from './components/ExperienceSection'
import TechStackSection from './components/TechStackSection'
import ProjectsSection from './components/ProjectsSection'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  const [activeNav, setActiveNav] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [visibleSections, setVisibleSections] = useState({})
  const sectionRefs = useRef({})

  // Intro animation phases
  // 0=blank 1=Amrit blooms 2=</> slides in 3=ball bounces
  // 4=Developer fades + </>→| 5=hold 6=fly-to-nav 7=done
  const [iPhase, setIPhase] = useState(0)
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    const T = []
    T.push(setTimeout(() => setIPhase(1), 350))
    T.push(setTimeout(() => setIPhase(2), 1200))
    T.push(setTimeout(() => setIPhase(3), 2050))
    T.push(setTimeout(() => setIPhase(4), 3400))
    T.push(setTimeout(() => setIPhase(5), 4250))
    T.push(setTimeout(() => setIPhase(6), 5100))
    T.push(setTimeout(() => { setIPhase(7); setIntroDone(true) }, 6300))
    return () => T.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!introDone) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [e.target.id]: true }))
          }
        })
      },
      { threshold: 0.12 }
    )
    Object.values(sectionRefs.current).forEach((r) => r && obs.observe(r))
    return () => obs.disconnect()
  }, [introDone])

  const reg = (id) => (el) => {
    sectionRefs.current[id] = el
  }

  const vis = (id) => visibleSections[id]

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActiveNav(id.charAt(0).toUpperCase() + id.slice(1))
  }

  return (
    <div className="bg-[#0b0b1e] text-white font-sora overflow-x-hidden">
      <IntroOverlay iPhase={iPhase} introDone={introDone} scrollTo={scrollTo} />

      {introDone && (
        <>
          <Navbar scrolled={scrolled} activeNav={activeNav} scrollTo={scrollTo} />

          <HeroSection scrollTo={scrollTo} />

          <AboutSection sectionRef={reg('about')} visible={vis('about')} />

          <ExperienceSection sectionRef={reg('experience')} visible={vis('experience')} />

          <TechStackSection sectionRef={reg('skills')} visible={vis('skills')} />

          <ProjectsSection sectionRef={reg('work')} visible={vis('work')} />

          

          <ContactSection sectionRef={reg('contact')} visible={vis('contact')} />

          <Footer />
        </>
      )}
    </div>
  )
}
