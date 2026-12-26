import { motion } from 'framer-motion'
import { ArrowUpRight, Flower2, Shield, Sparkles } from 'lucide-react'
import { SCHOOL } from '../data.js'
import Monogram from './Monogram.jsx'

const reveal = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }

export default function HomeShowcase({ gallery, setView, onPhoto }) {
  const playPhotos = gallery.play.slice(0, 6)
  const seniorPhotos = gallery.senior.slice(0, 6)
  const playHero = gallery.heroes?.play || playPhotos[0]?.file
  const seniorHero = gallery.heroes?.senior || seniorPhotos[0]?.file
  const mosaic = []
  for (let i = 0; i < Math.min(9, Math.max(playPhotos.length, seniorPhotos.length)); i++) {
    if (playPhotos[i]) mosaic.push({ ...playPhotos[i], wing: 'play' })
    if (seniorPhotos[i]) mosaic.push({ ...seniorPhotos[i], wing: 'senior' })
  }

  return (
    <div className="home-showcase">
      {/* Marquee */}
      <div className="marquee">
        <motion.div className="marquee__track" animate={{ x: ['0%', '-50%'] }} transition={{ repeat: Infinity, duration: 34, ease: 'linear' }}>
          {[0, 1].map((dup) => (
            <div className="marquee__group" key={dup}>
              {['PLAY', 'LEARN', 'GROW', 'BELONG', 'EST. 2004', 'CBSE · PATNA', 'A HOME AWAY FROM HOME', 'LITERA KIDS', 'ARMS SENIOR WING'].map((w) => (
                <span key={w}>{w}<i>✦</i></span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Two wings, two worlds */}
      <section className="home-section container">
        <motion.div className="section-intro" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <span className="kicker">ONE FAMILY · TWO WORLDS</span>
          <h2>Pick the chapter <em>your child is in.</em></h2>
          <p>Two distinct experiences under one caring roof in Ashiana Nagar — a joyful start for little ones, and a confident academic journey all the way to Class X.</p>
        </motion.div>

        <div className="wing-cards">
          <motion.button className="wing-showcase wing-showcase--play" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} whileHover={{ y: -10 }} onClick={() => setView('play')}>
            <div className="wing-showcase__img">{playHero && <img src={playHero} alt="Litera Kids" loading="lazy" />}</div>
            <div className="wing-showcase__shade" />
            <div className="wing-showcase__body">
              <span className="wing-showcase__badge"><Flower2 size={14} /> PLAY GROUP · AGES 2–6</span>
              <h3>Litera Kids</h3>
              <p>Colour, songs, stories and joyful discovery. A gentle first home for curious little minds.</p>
              <span className="wing-showcase__cta">Explore Litera Kids <ArrowUpRight size={18} /></span>
            </div>
            <span className="wing-showcase__no">01</span>
            <span className="wing-showcase__logo"><Monogram variant="play" size={56} /></span>
          </motion.button>

          <motion.button className="wing-showcase wing-showcase--senior" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} transition={{ delay: 0.12 }} whileHover={{ y: -10 }} onClick={() => setView('senior')}>
            <div className="wing-showcase__img">{seniorHero && <img src={seniorHero} alt="ARMS Senior Wing" loading="lazy" />}</div>
            <div className="wing-showcase__shade" />
            <div className="wing-showcase__body">
              <span className="wing-showcase__badge"><Shield size={14} /> CLASSES I – X · CBSE</span>
              <h3>Senior Wing</h3>
              <p>Strong foundations, labs, sports, arts and the discipline to dream big.</p>
              <span className="wing-showcase__cta">Explore Senior Wing <ArrowUpRight size={18} /></span>
            </div>
            <span className="wing-showcase__no">02</span>
            <span className="wing-showcase__logo"><Monogram variant="school" size={56} /></span>
          </motion.button>
        </div>
      </section>

      {/* Story / collage */}
      <section className="home-story">
        <div className="container home-story__grid">
          <motion.div className="home-story__left" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }}>
            <span className="kicker kicker--gold">SINCE 2004 · ASHIANA NAGAR, PATNA</span>
            <h2>A school that feels like <em>home.</em></h2>
            <p className="home-story__quote">“A Home Away From Home.”</p>
            <p>Twenty-two years of CBSE English-medium, co-educational learning — where toddlers find their first friends and Class X students find their footing for the world ahead.</p>
            <div className="home-story__stats">
              <div><strong>2004</strong><span>Established</span></div>
              <div><strong>Play–X</strong><span>CBSE journey</span></div>
              <div><strong>4.4★</strong><span>81 parent ratings</span></div>
            </div>
            <div className="home-story__socials">
              <a href={SCHOOL.facebook} target="_blank" rel="noopener">f &nbsp; Facebook</a>
              <a href={SCHOOL.instagram} target="_blank" rel="noopener">◎ &nbsp; @armsschool23</a>
            </div>
          </motion.div>

          <div className="home-story__collage">
            {[playPhotos[1], seniorPhotos[0], seniorPhotos[2], playPhotos[2]].filter(Boolean).map((p, i) => (
              <motion.button key={i} className={`collage-tile collage-tile--${i + 1}`} onClick={() => onPhoto(p)}
                initial={{ opacity: 0, scale: 0.86, rotate: i % 2 ? 4 : -4 }}
                whileInView={{ opacity: 1, scale: 1, rotate: i % 2 ? 2 : -2 }}
                whileHover={{ scale: 1.04, rotate: 0, zIndex: 5 }}
                viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: i * 0.1 }}>
                <img src={p.file} alt={p.caption} loading="lazy" />
              </motion.button>
            ))}
            <motion.div className="collage-seal" animate={{ rotate: [0, 6, -4, 0] }} transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}>
              <Sparkles size={18} /> ARMS · PATNA
            </motion.div>
          </div>
        </div>
      </section>

      {/* Both-wing photo mosaic */}
      <section className="home-section container">
        <motion.div className="section-intro section-intro--row" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div><span className="kicker">LIFE AT ARMS</span><h2>Moments from <em>both wings.</em></h2></div>
          <p>Real photographs from our classrooms, play spaces, celebrations and campus. Tap any photo to look closer.</p>
        </motion.div>

        <div className="mosaic-grid">
          {mosaic.slice(0, 10).map((p, i) => (
            <motion.button key={p.file + i} className={`mosaic-tile mosaic-tile--${(i % 5) + 1} mosaic-tile--${p.wing}`}
              onClick={() => onPhoto(p)} whileHover={{ scale: 1.015 }} initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}>
              <img src={p.file} alt={p.caption} loading="lazy" />
              <span className="mosaic-tile__tag">{p.wing === 'play' ? '✿ Litera Kids' : '◆ Senior Wing'}</span>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  )
}
