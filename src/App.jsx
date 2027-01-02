import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header.jsx'
import CarouselHero from './components/CarouselHero.jsx'
import HomeShowcase from './components/HomeShowcase.jsx'
import WingHero from './components/WingHero.jsx'
import WingSections from './components/WingSections.jsx'
import Admissions from './components/Admissions.jsx'
import Footer from './components/Footer.jsx'
import Assistant from './components/Assistant.jsx'
import Lightbox from './components/Lightbox.jsx'
import { DATA } from './data.js'
import { buildCarouselSlides, loadGallery } from './lib/gallery.js'

function viewFromHash() {
  const h = (location.hash || '').toLowerCase()
  if (['#litera-kids', '#play', '#playgroup'].includes(h)) return 'play'
  if (['#senior-wing', '#senior'].includes(h)) return 'senior'
  return 'home'
}

export default function App() {
  const [view, setView] = useState(viewFromHash)
  const [gallery, setGallery] = useState({ play: [], senior: [], all: [], heroes: {} })
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => { loadGallery().then(setGallery) }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-wing', view)
    const hash = view === 'play' ? '#litera-kids' : view === 'senior' ? '#senior-wing' : ''
    const target = location.pathname + location.search + hash
    if (location.hash !== hash) history.replaceState(null, '', target)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [view])

  useEffect(() => {
    const onHash = () => setView(viewFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const scrollToAdmissions = useCallback(() => {
    document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const openPhoto = useCallback((photo, list) => {
    const arr = list || gallery.all || [photo]
    const idx = Math.max(0, arr.findIndex((p) => p.file === photo.file))
    setLightbox({ list: arr, index: idx })
  }, [gallery.all])

  const slides = buildCarouselSlides(gallery)
  const wingData = view === 'play' ? DATA.wings.play : DATA.wings.senior
  const wingPhotos = gallery[view] || []

  return (
    <div className={`app app--${view}`}>
      <Header view={view} setView={setView} onEnquire={scrollToAdmissions} />

      <motion.main
        key={view}
        initial={{ y: 8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {view === 'home' ? (
          <>
            <CarouselHero slides={slides} setView={setView} onEnquire={scrollToAdmissions} />
            <HomeShowcase gallery={gallery} setView={setView} />
          </>
        ) : (
          <WingHero wing={view} data={wingData} photos={wingPhotos} onEnquire={scrollToAdmissions} setView={setView} />
        )}
        {view !== 'home' && (
          <WingSections wing={view} data={wingData} gallery={gallery} onPhoto={openPhoto} onEnquire={scrollToAdmissions} />
        )}
        <Admissions />
      </motion.main>

      <Footer view={view} setView={setView} />
      <Assistant view={view} />
      {lightbox && (
        <Lightbox list={lightbox.list} index={lightbox.index} setIndex={(i) => setLightbox((l) => ({ ...l, index: typeof i === 'function' ? i(l.index) : i }))} close={() => setLightbox(null)} />
      )}
    </div>
  )
}
