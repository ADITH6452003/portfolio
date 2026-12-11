import { useState, useEffect, useRef } from 'react'
import './App.css'
import { NAV_LINKS } from './data/portfolioData'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ExperiencePage from './pages/ExperiencePage'
import ContactPage from './pages/ContactPage'

function useParallax(targetRef) {
  useEffect(() => {
    let rafId = null
    let scroll = window.scrollY
    let mx = 0
    let my = 0

    const apply = () => {
      rafId = null
      const el = targetRef.current
      if (!el) return
      el.style.setProperty('--px-scroll', `${scroll}px`)
      el.style.setProperty('--px-mx', `${mx}px`)
      el.style.setProperty('--px-my', `${my}px`)
    }

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(apply)
    }

    const onScroll = () => {
      scroll = window.scrollY
      schedule()
    }
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 30
      my = (e.clientY / window.innerHeight - 0.5) * 20
      schedule()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMouse, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMouse)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [targetRef])
}

function EntranceAnimation({ onComplete }) {
  return (
    <div
      className="entrance-screen"
      role="status"
      aria-label="Welcome to Adith V C's portfolio"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === 'entrance-grow') onComplete()
      }}
    >
      <svg className="entrance-logo" viewBox="0 0 440 340" role="img" aria-labelledby="entrance-title">
        <title id="entrance-title">A gold letter A inside a portal arch, with Adith V C below</title>
        <defs><linearGradient id="entrance-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffe7a3" /><stop offset="100%" stopColor="#d49b42" /></linearGradient></defs>
        <path className="entrance-portal-frame" d="M148 192V120C148 80.235 180.235 48 220 48C259.765 48 292 80.235 292 120V192" />
        <path className="entrance-portal-inner" d="M166 181V123C166 93.177 190.177 69 220 69C249.823 69 274 93.177 274 123V181" />
        <path className="entrance-orbit-path" id="entrance-orbit" d="M119 151C136 88 187 45 244 49C283 52 315 75 330 110" />
        <circle className="entrance-orbiting-accent" r="4" fill="url(#entrance-gold)"><animateMotion dur="5s" repeatCount="indefinite" rotate="auto"><mpath href="#entrance-orbit" /></animateMotion></circle>
        <text className="entrance-initial" x="220" y="145" textAnchor="middle">A</text>
        <path className="entrance-accent" d="M187 159h66" />
        <text className="entrance-name" x="220" y="273" textAnchor="middle">{'ADITH V C'.split('').map((letter, i) => <tspan key={i} style={{ animationDelay: `${0.65 + i * 0.06}s` }}>{letter === ' ' ? '\u00a0' : letter}</tspan>)}</text>
      </svg>
      <button type="button" className="entrance-skip" onClick={onComplete} aria-label="Skip intro animation">
        Skip →
      </button>
    </div>
  )
}

function getPageFromHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase()
  const matched = NAV_LINKS.find((link) => link.toLowerCase() === hash)
  return matched || 'Home'
}

const PAGES = {
  Home: HomePage,
  About: AboutPage,
  Skills: SkillsPage,
  Projects: ProjectsPage,
  Experience: ExperiencePage,
  Contact: ContactPage,
}

export default function App() {
  const [entranceComplete, setEntranceComplete] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio_entrance_seen') === '1'
    } catch {
      return false
    }
  })
  const handleEntranceComplete = () => {
    try {
      sessionStorage.setItem('portfolio_entrance_seen', '1')
    } catch {
      // Ignore storage errors in restricted environments
    }
    setEntranceComplete(true)
  }

  const [activePage, setActivePage] = useState(getPageFromHash)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    const onHashChange = () => {
      setActivePage(getPageFromHash())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const navigateTo = (page) => {
    const targetHash = `#${page.toLowerCase()}`
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setActivePage(page)
    setMenuOpen(false)
  }

  const bgRef = useRef(null)
  useParallax(bgRef)

  const ActivePageComponent = PAGES[activePage] || HomePage

  return (
    <div className={`portfolio ${entranceComplete ? 'entry-ready' : ''}`}>
      {!entranceComplete && <EntranceAnimation onComplete={handleEntranceComplete} />}
      <div className="bg-scene" ref={bgRef}>
        <div className="bg-orb bg-orb1" />
        <div className="bg-orb bg-orb2" />
        <div className="bg-grid" />
      </div>

      <Navbar
        navLinks={NAV_LINKS}
        activePage={activePage}
        onNavigate={navigateTo}
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        scrolled={scrolled}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((m) => !m)}
      />

      <main className="page-view" key={activePage}>
        <ActivePageComponent onNavigate={navigateTo} />
      </main>

      <Footer />
    </div>
  )
}
