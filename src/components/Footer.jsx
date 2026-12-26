import { ArrowUpRight, Flower2, Shield } from 'lucide-react'
import Monogram from './Monogram.jsx'
import { SCHOOL } from '../data.js'

export default function Footer({ view, setView }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <button className="brand brand--footer" onClick={() => setView('home')}>
            <Monogram variant={view === 'play' ? 'play' : 'school'} size={52} animated />
            <span className="brand__text"><strong>ARMS SCHOOL</strong><small>Litera Kids · Patna</small></span>
          </button>
          <p>A Home Away From Home since 2004. CBSE, English Medium, Co-ed — Play Group to Class X in Ashiana Nagar, Patna.</p>
          <a className="footer__manager" href="/photos.html">Photo manager (school team) <ArrowUpRight size={14} /></a>
        </div>
        <div><h4>Wings</h4>
          <button onClick={() => setView('play')}><Flower2 size={13} /> Litera Kids · Play Group</button>
          <button onClick={() => setView('senior')}><Shield size={13} /> Senior Wing · Classes I–X</button>
          <button onClick={() => setView('home')}>Both wings & carousel</button>
          <a href="#admissions">Admissions</a>
        </div>
        <div><h4>Connect</h4>
          <a href={SCHOOL.facebook} target="_blank" rel="noopener">Facebook</a>
          <a href={SCHOOL.instagram} target="_blank" rel="noopener">Instagram · @armsschool23</a>
          <a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a>
          <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a>
        </div>
        <div><h4>Find us</h4>
          <p>{SCHOOL.address}</p>
          <a href={SCHOOL.maps} target="_blank" rel="noopener">Open in Google Maps <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} ARMS School · Litera Kids, Patna.</span>
        <span>Made with care for our school family.</span>
      </div>
    </footer>
  )
}
