import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]
const reveal = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }

export default function HomeShowcase({ gallery, setView }) {
  const playHero = gallery.heroes?.play || gallery.play[0]?.file
  const seniorHero = gallery.heroes?.senior || gallery.senior[0]?.file

  return (
    <section className="home-wings">
      <div className="container home-wings__head">
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          <span className="kicker">ONE FAMILY · TWO WINGS</span>
          <h2>Choose a wing</h2>
        </motion.div>
      </div>

      <div className="wing-cards">
        <motion.button className="wing-showcase wing-showcase--play" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} onClick={() => setView('play')}>
          <div className="wing-showcase__img">{playHero && <img src={playHero} alt="Litera Kids" loading="lazy" />}</div>
          <div className="wing-showcase__shade" />
          <div className="wing-showcase__body">
            <span className="wing-showcase__kicker">PLAY GROUP · AGES 2–6</span>
            <h3>Litera Kids</h3>
            <p>A joyful first home for curious little minds.</p>
            <span className="wing-showcase__link">Explore Litera Kids <ArrowUpRight size={17} /></span>
          </div>
        </motion.button>

        <motion.button className="wing-showcase wing-showcase--senior" variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay: 0.1 }} onClick={() => setView('senior')}>
          <div className="wing-showcase__img">{seniorHero && <img src={seniorHero} alt="ARMS Senior Wing" loading="lazy" />}</div>
          <div className="wing-showcase__shade" />
          <div className="wing-showcase__body">
            <span className="wing-showcase__kicker">CLASSES I – X · CBSE</span>
            <h3>Senior Wing</h3>
            <p>Strong foundations, labs, sports and arts.</p>
            <span className="wing-showcase__link">Explore Senior Wing <ArrowUpRight size={17} /></span>
          </div>
        </motion.button>
      </div>
    </section>
  )
}
