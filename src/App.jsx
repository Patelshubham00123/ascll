import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import Lenis from 'lenis'
import './App.css'

const projects = [
  { number: '01', title: 'FORM / FUNCTION', type: 'Digital experience', year: '2025', mark: '[  F  ]' },
  { number: '02', title: 'QUIET OBJECTS', type: 'Identity & direction', year: '2024', mark: '(  .  )' },
  { number: '03', title: 'OPEN FREQUENCY', type: 'Creative development', year: '2024', mark: '{  /  }' },
]

function BootScreen({ onComplete }) {
  const [line, setLine] = useState(0)
  const lines = ['INITIALIZING PERSONAL INTERFACE', 'LOADING TYPE / FORM / FUNCTION', 'ESTABLISHING CONNECTION']
  useEffect(() => {
    const timers = [450, 900, 1350].map((delay, index) => setTimeout(() => setLine(index + 1), delay))
    const done = setTimeout(onComplete, 1750)
    return () => { timers.forEach(clearTimeout); clearTimeout(done) }
  }, [onComplete])
  return <motion.div className="boot" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.55 } }} aria-label="Loading portfolio">
    <div className="boot-inner"><div className="boot-top"><span>SP—001</span><span>PERSONAL ARCHIVE / 2025</span></div>
      <pre className="boot-mark">{`┌───────────────────┐
│  S H U B H A M    │
│      P A T E L    │
└───────────────────┘`}</pre>
      <div className="boot-log">{lines.slice(0, line).map((item, index) => <p key={item}><span>[ OK ]</span> {item}{index === line - 1 && <i className="cursor">_</i>}</p>)}</div>
      <div className="boot-progress"><span style={{ width: `${Math.min(line * 33, 100)}%` }} /></div>
      <div className="boot-bottom"><span>PORTFOLIO / 2025</span><span>PLEASE WAIT</span></div>
    </div>
  </motion.div>
}

function App() {
  const [ready, setReady] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let frame
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [])
  const closeMenu = () => setMenuOpen(false)

  return <>
    <AnimatePresence>{!ready && <BootScreen key="boot" onComplete={() => setReady(true)} />}</AnimatePresence>
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Shubham Patel home">SP<span>®</span></a>
        <span className="topbar-label">INDEPENDENT DESIGNER & DEVELOPER</span>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}<span>{menuOpen ? 'CLOSE' : 'MENU'}</span></button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>WORK <span>01</span></a><a href="#about" onClick={closeMenu}>ABOUT <span>02</span></a><a href="#contact" onClick={closeMenu}>CONTACT <span>03</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-grid" aria-labelledby="hero-title">
          <div className="hero-meta"><span>PORTFOLIO / 2025</span><span>BASED IN INDIA<br />AVAILABLE WORLDWIDE</span></div>
          <div className="hero-main">
            <motion.div className="ascii-art" initial={{ opacity: 0, y: 14 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }} transition={{ duration: 0.8, delay: 0.12 }} aria-hidden="true">
              <pre>{`             .-=========-.
          .-'  _     _  '-.
        .'    (o)   (o)    '.
       /          ^          \\
      ;        .-___-.        ;
      |       /  ___  \\       |
      ;       \\_____/        ;
       \\      '.___.'       /
        '.                 .'
          '-.___________.-'
             /|       |\\
            /_|_______|_\\`}</pre>
            </motion.div>
            <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.25 }}>DESIGN WITH INTENTION. CODE WITH CURIOSITY.</motion.p>
            <motion.h1 id="hero-title" initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }} transition={{ duration: 0.75, delay: 0.32 }}>SHUBHAM<br /><span>PATEL</span></motion.h1>
            <motion.div className="hero-foot" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.52 }}><p>I make thoughtful digital things<br />for people and the world they shape.</p><a className="round-link" href="#work" aria-label="Scroll to selected work"><ArrowDown size={18} /></a></motion.div>
          </div>
          <div className="hero-index"><span>01 / 04</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="work section-grid" id="work">
          <div className="section-aside"><span className="eyebrow">01 — SELECTED WORK</span><span className="aside-note">A FEW THINGS<br />MADE WITH CARE.</span></div>
          <div className="work-list">{projects.map((project) => <motion.a className="project" href="#contact" key={project.number} whileHover={{ x: 6 }} transition={{ duration: 0.22 }}>
            <span className="project-number">{project.number}</span><span className="project-mark" aria-hidden="true">{project.mark}</span><span className="project-info"><strong>{project.title}</strong><small>{project.type}</small></span><span className="project-year">{project.year}</span><ArrowUpRight className="project-arrow" size={18} />
          </motion.a>)}</div>
        </section>

        <section className="about section-grid" id="about">
          <div className="section-aside"><span className="eyebrow">02 — A LITTLE ABOUT ME</span></div>
          <div className="about-copy"><p className="about-statement">I WORK AT THE INTERSECTION OF <span>DESIGN, TECHNOLOGY & HUMAN FEELING.</span></p><div className="about-details"><p>Curious by default, detail-oriented by choice. I turn ideas into clear, characterful digital experiences, from the first sketch to the final line of code.</p><div className="about-facts"><span>FOCUS</span><p>Creative development<br />Interface design<br />Visual storytelling</p><span>STATUS</span><p>Open to select projects<br />2025 — 2026</p></div></div></div>
        </section>

        <section className="contact section-grid" id="contact"><div className="section-aside"><span className="eyebrow">03 — YOUR TURN</span><span className="aside-note">HAVE A GOOD<br />ONE IN MIND?</span></div><div className="contact-main"><p>LET'S MAKE<br />SOMETHING <span>MATTER.</span></p><a className="contact-link" href="mailto:hello@shubhampatel.dev"><span>HELLO@SHUBHAMPATEL.DEV</span><ArrowUpRight size={19} /></a></div></section>
      </main>
      <footer className="footer"><a className="wordmark" href="#top">SP<span>®</span></a><span>DESIGNED & BUILT WITH INTENTION.</span><a href="#top" className="back-top">BACK TO TOP ↑</a><span>© 2025 SHUBHAM PATEL</span></footer>
    </div>
  </>
}

export default App
