import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/* School monograms live in assets/ and are detected automatically:
   assets/monogram.png  (ARMS School crest, from skool related/arms.jpeg.jpg)
   assets/litera-kids.png (Litera Kids emblem, from skool related/litera kids.jpg)
   Replace either file and the whole site updates — no code edit needed. */
const SCHOOL_CANDIDATES = [
  '/assets/monogram.png',
  '/assets/monogram.svg',
  '/assets/monogram.webp',
  '/assets/monogram.jpg',
  '/assets/school-logo.png',
  '/assets/logo.png',
  '/assets/logo.svg',
  '/images/monogram.svg',
  '/images/monogram.png',
  '/images/monogram.webp',
  '/images/logo.png',
  '/monogram.png',
  '/monogram.svg',
]
const PLAY_CANDIDATES = [
  '/assets/litera-kids.png',
  '/assets/litera-kids.svg',
  '/assets/litera-kids.webp',
  ...SCHOOL_CANDIDATES,
]

const cache = {}

function probe(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(src)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

export function useMonogram(variant = 'school') {
  const key = variant === 'play' ? 'play' : 'school'
  const [src, setSrc] = useState(cache[key])
  useEffect(() => {
    if (key in cache) { setSrc(cache[key]); return }
    let alive = true
    const candidates = key === 'play' ? PLAY_CANDIDATES : SCHOOL_CANDIDATES
    Promise.all(candidates.map(probe)).then((results) => {
      const hit = results.find(Boolean) || null
      cache[key] = hit
      if (alive) setSrc(hit)
    })
    return () => { alive = false }
  }, [key])
  return src
}

export default function Monogram({ variant = 'school', className = '', size = 46, animated = false }) {
  const src = useMonogram(variant)
  const Wrapper = animated ? motion.div : 'div'
  return (
    <Wrapper
      className={`monogram ${className}`}
      style={{ width: size, height: size }}
      {...(animated ? { whileHover: { rotate: -6, scale: 1.08 }, transition: { type: 'spring', stiffness: 260, damping: 14 } } : {})}
    >
      {src ? (
        <img src={src} alt={variant === 'play' ? 'Litera Kids logo' : 'ARMS School monogram'} />
      ) : (
        <svg viewBox="0 0 64 64" fill="none" aria-label="ARMS School crest">
          <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" opacity="0.9" />
          <circle cx="32" cy="32" r="23" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <path d="M15 39c5.5-7.4 11-7.4 17 0 6-7.4 11.5-7.4 17 0" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M32 12v17M25.5 19l6.5-7 6.5 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="45" r="2" fill="currentColor" />
        </svg>
      )}
    </Wrapper>
  )
}
