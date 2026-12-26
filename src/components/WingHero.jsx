import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Flower2, Shield } from 'lucide-react'
import Monogram from './Monogram.jsx'

export default function WingHero({ wing, data, photos, onEnquire, setView }) {
  const list = photos.length ? photos.slice(0, 6) : []
  const [i, setI] = useState(0)

  useEffect(() => { setI(0) }, [wing])
  useEffect(() => {
    if (list.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % list.length), 6000)
    return () => clearInterval(t)
  }, [list.length, wing])

  const current = list[i % Math.max(1, list.length)]

  return (
    <section className={`wing-hero wing-hero--${wing}`}>
      <div className="wing-hero__bg">
        <AnimatePresence mode="sync">
          {current && (
            <motion.img key={current.file + i} src={current.file} alt={current.caption}
              initial={{ opacity: 0.8, scale: 1.09 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }} />
          )}
        </AnimatePresence>
        <div className="wing-hero__overlay" />
      </div>

      <div className="container wing-hero__inner">
        <motion.div key={wing + '-copy'} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
          <span className="wing-hero__eyebrow">
            {wing === 'play' ? <Flower2 size={15} /> : <Shield size={15} />}
            {data.eyebrow}
          </span>
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>
          <div className="wing-hero__ctas">
            <button className="btn btn--primary-lg" onClick={onEnquire}>{data.ctaPrimary} <ArrowUpRight size={18} /></button>
            <a className="btn btn--outline-lg" href="#life">{data.ctaSecondary} <ArrowDown size={17} /></a>
          </div>
          <div className="wing-hero__stats">
            {data.stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>
        </motion.div>

        <div className="wing-hero__side">
          <Monogram variant={wing === 'play' ? 'play' : 'school'} size={72} />
          <div className="wing-hero__dots">
            {list.map((_, n) => (
              <button key={n} className={n === i ? 'is-active' : ''} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} />
            ))}
          </div>
          <button className="wing-hero__switch" onClick={() => setView(wing === 'play' ? 'senior' : 'play')}>
            Switch to {wing === 'play' ? 'Senior Wing' : 'Litera Kids'} →
          </button>
        </div>
      </div>
    </section>
  )
}
