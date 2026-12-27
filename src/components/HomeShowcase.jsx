import { motion } from 'framer-motion'
import { ArrowUpRight, Flower2, Shield } from 'lucide-react'
import Monogram from './Monogram.jsx'

const ease = [0.22, 1, 0.36, 1]
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }

export default function HomeShowcase({ gallery, setView, onPhoto }) {
  const playHero = gallery.heroes?.play || gallery.play[0]?.file
  const seniorHero = gallery.heroes?.senior || gallery.senior[0]?.file
  const strip = []
  for (let i = 0; i < 3; i++) {
    if (gallery.play[i]) strip.push({ ...gallery.play[i], wing: 'play' })
    if (gallery.senior[i]) strip.push({ ...gallery.senior[i], wing: 'senior' })
  }

  return (
    <div className="home-showcase">
      <section className="home-section container">
        <motion.div className="section-intro section-intro--compact" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          <span className="kicker">ONE FAMILY · TWO WINGS</span>
          <h2>Choose a wing</h2>
        </motion.div>

        <div className="wing-cards">
          <motion.button className="wing-showcase wing-showcase--play" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} whileHover={{ y: -6 }} onClick={() => setView('play')}>
            <div className="wing-showcase__img">{playHero && <img src={playHero} alt="Litera Kids" loading="lazy" />}</div>
            <div className="wing-showcase__shade" />
            <div className="wing-showcase__body">
              <span className="wing-showcase__badge"><Flower2 size={13} /> PLAY GROUP · AGES 2–6</span>
              <h3>Litera Kids</h3>
              <p>A joyful first home for curious little minds.</p>
              <span className="wing-showcase__cta">Explore Litera Kids <ArrowUpRight size={16} /></span>
            </div>
            <span className="wing-showcase__logo"><Monogram variant="play" size={48} /></span>
          </motion.button>

          <motion.button className="wing-showcase wing-showcase--senior" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} transition={{ delay: 0.1 }} whileHover={{ y: -6 }} onClick={() => setView('senior')}>
            <div className="wing-showcase__img">{seniorHero && <img src={seniorHero} alt="ARMS Senior Wing" loading="lazy" />}</div>
            <div className="wing-showcase__shade" />
            <div className="wing-showcase__body">
              <span className="wing-showcase__badge"><Shield size={13} /> CLASSES I – X · CBSE</span>
              <h3>Senior Wing</h3>
              <p>Strong foundations, labs, sports and arts.</p>
              <span className="wing-showcase__cta">Explore Senior Wing <ArrowUpRight size={16} /></span>
            </div>
            <span className="wing-showcase__logo"><Monogram variant="school" size={48} /></span>
          </motion.button>
        </div>
      </section>

      <section className="home-section home-strip">
        <div className="container">
          <div className="home-strip__head">
            <div><span className="kicker">LIFE AT ARMS</span><h2>Moments from both wings</h2></div>
            <span className="home-strip__hint">Tap a photo to view</span>
          </div>
          <div className="photo-strip">
            {strip.map((p, i) => (
              <motion.button key={p.file + i} className="photo-strip__item" onClick={() => onPhoto(p)}
                initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.05 }} whileHover={{ y: -4 }}>
                <img src={p.file} alt={p.caption} loading="lazy" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
