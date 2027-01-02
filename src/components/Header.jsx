import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight, Flower2, Shield } from 'lucide-react'
import Monogram from './Monogram.jsx'

const TABS = [
  { id: 'home', label: 'Home' },
  { id: 'play', label: 'Litera Kids', icon: Flower2 },
  { id: 'senior', label: 'Senior Wing', icon: Shield },
]

export default function Header({ view, setView, onEnquire }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setView(id)
    setOpen(false)
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className={`header ${scrolled || view !== 'home' ? 'header--solid' : ''}`}>
        <div className="container header__inner">
          <button className="brand" onClick={() => go('home')} aria-label="ARMS School home">
            <Monogram variant={view === 'play' ? 'play' : 'school'} size={44} animated />
            <span className="brand__text">
              <strong>ARMS SCHOOL</strong>
              <small>Litera Kids · Patna</small>
            </span>
          </button>

          <nav className="wing-tabs" aria-label="Choose a wing">
            {TABS.map((t) => (
              <button key={t.id} className={`wing-tab ${view === t.id ? 'is-active' : ''}`} onClick={() => go(t.id)}>
                {view === t.id && <motion.span layoutId="activeWingPill" className="wing-tab__bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="wing-tab__label">
                  {t.icon && <t.icon size={14} strokeWidth={2.3} />}
                  {t.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="header__actions">
            <button className="btn btn--gold" onClick={onEnquire}>Enquire <ArrowUpRight size={16} /></button>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {TABS.map((t) => (
              <button key={t.id} onClick={() => go(t.id)}>{t.label}</button>
            ))}
            <button onClick={() => { setOpen(false); onEnquire() }}>Enquire / Admissions</button>
            <a href="/photos.html">Manage photos</a>
          </motion.nav>
        )}
      </header>
    </>
  )
}
