import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ list, index, setIndex, close }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + list.length) % list.length)
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % list.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [list.length, close, setIndex])

  const photo = list[index]

  return (
    <AnimatePresence>
      {photo && (
        <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <button className="lightbox__close" onClick={close} aria-label="Close"><X size={22} /></button>
          {list.length > 1 && <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); setIndex((i) => (i - 1 + list.length) % list.length) }} aria-label="Previous"><ChevronLeft size={26} /></button>}
          <motion.figure key={photo.file} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()}>
            <img src={photo.file} alt={photo.caption} />
            <figcaption>{photo.caption} &nbsp;·&nbsp; {index + 1} / {list.length}</figcaption>
          </motion.figure>
          {list.length > 1 && <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); setIndex((i) => (i + 1) % list.length) }} aria-label="Next"><ChevronRight size={26} /></button>}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
