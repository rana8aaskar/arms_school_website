import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Images, MapPin, Mail, Phone, Clock, Star } from 'lucide-react'
import { DATA, SCHOOL } from '../data.js'

const icons = { blocks: '🧱', palette: '🎨', star: '⭐', sun: '☀️', book: '📖', compass: '🧭', flask: '🔬', award: '🏅' }
const ease = [0.22, 1, 0.36, 1]

function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay, ease }}>{children}</motion.div>
}

export default function WingSections({ wing, data, gallery, onPhoto, onEnquire }) {
  const [expanded, setExpanded] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const wingPhotos = gallery[wing] || []
  const allPhotos = gallery.all || []
  const active = showAll && allPhotos.length ? allPhotos : wingPhotos
  const shown = expanded ? active : active.slice(0, 9)

  return (
    <div className={`wing-body wing-body--${wing}`}>
      {/* About */}
      <section className="section container about-split" id="about">
        <Reveal className="about-split__copy">
          <span className="kicker">ABOUT THIS WING</span>
          <h2>{data.aboutTitle}</h2>
          <p className="lead">{data.aboutText}</p>
          <div className="about-split__actions">
            <button className="btn btn--primary" onClick={onEnquire}>Book a campus visit <ArrowUpRight size={17} /></button>
            <a className="text-link" href={SCHOOL.phoneHref}>Talk to the office →</a>
          </div>
        </Reveal>
        <Reveal className="about-split__panel" delay={0.12}>
          <div className="about-panel__head"><span className="kicker">WHAT MAKES IT SPECIAL</span><h3>Everything a child needs to thrive.</h3></div>
          <ul className="tick-list">
            {data.highlights.map((h) => <li key={h}><Check size={15} /> {h}</li>)}
          </ul>
          <p className="about-panel__addr"><MapPin size={15} /> {SCHOOL.address}</p>
        </Reveal>
      </section>

      {/* Programs */}
      <section className="section section--tinted" id="programs">
        <div className="container">
          <Reveal className="section-head">
            <div><span className="kicker">{wing === 'play' ? 'EARLY YEARS' : 'ACADEMIC JOURNEY'}</span><h2>{data.programsTitle}</h2></div>
            <p>Not sure which class fits? Try the <a href="#classFinder">Smart Class Finder</a> below.</p>
          </Reveal>
          <div className="program-grid">
            {data.programs.map((p, idx) => (
              <motion.article key={p.name} className="program-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: idx * 0.08, ease }} whileHover={{ y: -8 }}>
                <span className="program-card__icon">{icons[p.icon] || '✦'}</span>
                <span className="program-card__tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <span className="program-card__num">0{idx + 1}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Day / Life */}
      <section className="section container" id="life">
        <Reveal className="section-head"><div><span className="kicker">THE EXPERIENCE</span><h2>{data.dayTitle}</h2></div></Reveal>
        <div className="day-grid">
          {data.day.map((d, idx) => (
            <motion.div key={d.title} className="day-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: idx * 0.08, ease }}>
              <span className="day-card__num">0{idx + 1}</span>
              <span className="day-card__time">{d.time}</span>
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="section section--tinted" id="gallery">
        <div className="container">
          <Reveal className="section-head">
            <div><span className="kicker">MOMENTS & MEMORIES</span><h2>{data.galleryTitle}</h2><p>{data.gallerySubtitle}</p></div>
            <span className="gallery-pill"><Images size={15} /> {active.length} photos</span>
          </Reveal>

          <div className="gallery-bento">
            {shown.map((p, idx) => (
              <motion.button key={p.file} className="gallery-bento__item" onClick={() => onPhoto(p, shown)}
                initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: (idx % 6) * 0.04 }} whileHover={{ scale: 1.02 }}>
                <img src={p.file} alt={p.caption} loading="lazy" />
                <span className="gallery-bento__cap">{p.caption}</span>
              </motion.button>
            ))}
          </div>

          <div className="gallery-actions">
            {active.length > shown.length && <button className="btn btn--primary" onClick={() => setExpanded(true)}>Show all {active.length} photos</button>}
            {expanded && active.length > 9 && <button className="btn btn--outline" onClick={() => setExpanded(false)}>Show fewer</button>}
            {allPhotos.length > wingPhotos.length && (
              <button className="text-link" onClick={() => { setShowAll(!showAll); setExpanded(false); }}>
                {showAll ? `← Back to ${wing === 'play' ? 'Litera Kids' : 'Senior Wing'} highlights` : `Browse all ${allPhotos.length} school photos →`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Notices + Social */}
      <section className="section container" id="notices">
        <div className="notices-grid">
          <Reveal>
            <span className="kicker">STAY IN THE LOOP</span>
            <h2>{data.noticeTitle}</h2>
            <p className="lead">Follow our official pages for the latest photos, events and announcements.</p>
            <div className="social-cards">
              <a className="social-card social-card--fb" href={SCHOOL.facebook} target="_blank" rel="noopener"><b>f</b><span><strong>Facebook</strong><small>ARMS School, Patna</small></span><ArrowUpRight size={18} /></a>
              <a className="social-card social-card--ig" href={SCHOOL.instagram} target="_blank" rel="noopener"><b>◎</b><span><strong>Instagram</strong><small>@armsschool23</small></span><ArrowUpRight size={18} /></a>
            </div>
          </Reveal>
          <div className="notice-stack">
            {data.notices.map((n, i) => (
              <Reveal key={n.date + i} delay={i * 0.08}>
                <article className="notice-card"><span className="notice-card__tag">{n.tag}</span><span className="notice-card__date">{n.date}</span><p>{n.text}</p></article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section--tinted">
        <div className="container">
          <Reveal className="section-head"><div><span className="kicker">PARENT VOICES</span><h2>What families say</h2></div>
            <div className="rating-chip"><Star size={16} fill="currentColor" /> {SCHOOL.rating} / 5 <span>81 ratings on Justdial</span></div>
          </Reveal>
          <div className="quote-grid">
            {DATA.testimonials.map((t, i) => (
              <motion.figure key={i} className="quote-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.08 }}>
                <span className="quote-card__mark">“</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>{t.by} · {t.source}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section container" id="contact">
        <Reveal className="section-head"><div><span className="kicker">VISIT US</span><h2>Come say hello.</h2></div></Reveal>
        <div className="contact-grid">
          <div className="contact-details">
            <div className="contact-row"><MapPin size={20} /><div><strong>Address</strong><p>{SCHOOL.address}</p></div></div>
            <div className="contact-row"><Phone size={20} /><div><strong>Call / WhatsApp</strong><p><a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a> · <a href={SCHOOL.altPhoneHref}>{SCHOOL.altPhone}</a></p></div></div>
            <div className="contact-row"><Mail size={20} /><div><strong>Email</strong><p><a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a></p></div></div>
            <div className="contact-row"><Clock size={20} /><div><strong>Timings</strong><p>{SCHOOL.hoursNote}</p></div></div>
            <div className="contact-btns">
              <a className="btn btn--primary" href={`https://wa.me/${SCHOOL.whatsapp}`} target="_blank" rel="noopener">WhatsApp Us <ArrowUpRight size={16} /></a>
              <a className="btn btn--outline" href={SCHOOL.maps} target="_blank" rel="noopener">Get Directions</a>
            </div>
          </div>
          <div className="map-card"><iframe title="ARMS School map" src={SCHOOL.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </section>
    </div>
  )
}
