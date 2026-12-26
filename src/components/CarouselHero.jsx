import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Flower2, Shield, Play } from 'lucide-react'
import Monogram from './Monogram.jsx'

const DURATION = 5200

const QUOTES = {
  play: { kicker: 'LITERA KIDS · PLAY GROUP', headline: 'Little hands.\nBig worlds.', line: 'Where curiosity leads and every day begins with a song.' },
  senior: { kicker: 'ARMS SCHOOL · CLASSES I – X', headline: 'Rooted in values.\nReady for the world.', line: 'Twenty-two years of shaping confident minds in Patna.' },
}

export default function CarouselHero({ slides, setView, onEnquire }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 150])
  const fade = useTransform(scrollY, [0, 600], [1, 0.15])

  useEffect(() => {
    if (paused || slides.length < 2) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), DURATION)
    return () => clearInterval(timer)
  }, [paused, slides.length])

  if (!slides.length) return null
  const slide = slides[index % slides.length]
  const meta = QUOTES[slide.wing] || QUOTES.senior

  const next = () => setIndex((i) => (i + 1) % slides.length)
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)

  return (
    <section className="hero-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <motion.div
        className="hero-carousel__stage"
        style={{ y }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.14}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) next()
          else if (info.offset.x > 60) prev()
        }}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.file + index}
            className="hero-carousel__photo"
            initial={{ opacity: 0.75, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }, scale: { duration: 6.5, ease: 'linear' } }}
          >
            <img src={slide.file} alt={slide.caption} />
          </motion.div>
        </AnimatePresence>
        <div className="hero-carousel__scrim" />
      </motion.div>

      <motion.div className="hero-carousel__content container" style={{ opacity: fade }}>
        <div className="hero-carousel__top">
          <motion.div className="hero-carousel__tag" key={'tag' + slide.wing}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <span className={`dot dot--${slide.wing}`} />
            {meta.kicker}
          </motion.div>
          <p className="hero-carousel__est">EST. 2004 · A HOME AWAY FROM HOME</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={index} className="hero-carousel__copy"
            initial={{ opacity: 0, y: 36, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -22, filter: 'blur(4px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <h1>{meta.headline.split('\n').map((line, i) => <span key={i}>{line}<br /></span>)}</h1>
            <p>{meta.line}</p>
          </motion.div>
        </AnimatePresence>

        <div className="hero-carousel__bottom">
          <div className="wing-launch">
            <motion.button className="wing-launch__btn wing-launch__btn--play" whileHover={{ y: -6, scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setView('play')}>
              <span className="wing-launch__icon"><Flower2 size={22} /></span>
              <span><small>PLAY GROUP · AGES 2–6</small><strong>Enter Litera Kids</strong></span>
              <ArrowUpRight size={22} />
            </motion.button>
            <motion.button className="wing-launch__btn wing-launch__btn--senior" whileHover={{ y: -6, scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setView('senior')}>
              <span className="wing-launch__icon"><Shield size={22} /></span>
              <span><small>CLASSES I – X · CBSE</small><strong>Enter Senior Wing</strong></span>
              <ArrowUpRight size={22} />
            </motion.button>
          </div>

          <div className="hero-carousel__controls">
            <div className="hero-carousel__arrows">
              <button onClick={prev} aria-label="Previous photo"><ChevronLeft size={20} /></button>
              <button onClick={next} aria-label="Next photo"><ChevronRight size={20} /></button>
            </div>
            <div className="hero-carousel__count"><strong>{String(index + 1).padStart(2, '0')}</strong> / {String(slides.length).padStart(2, '0')}</div>
          </div>
        </div>
      </motion.div>

      {/* progress rail */}
      <div className="hero-carousel__rail">
        {slides.map((s, i) => (
          <button key={i} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} className={`rail-item ${i === index ? 'is-active' : ''}`}>
            {i === index && <motion.span className="rail-fill" key={'fill' + index} initial={{ scaleX: 0 }} animate={{ scaleX: paused ? 0.5 : 1 }} transition={{ duration: DURATION / 1000, ease: 'linear' }} />}
          </button>
        ))}
      </div>

      <div className="hero-carousel__monogram"><Monogram size={54} /></div>
      <button className="hero-carousel__scroll" onClick={onEnquire}><Play size={12} fill="currentColor" /> ADMISSIONS OPEN · ENQUIRE</button>
    </section>
  )
}
