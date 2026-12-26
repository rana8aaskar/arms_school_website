let cached = null

export async function loadGallery() {
  if (cached) return cached
  try {
    const res = await fetch('/images/gallery.json')
    if (res.ok) {
      const json = await res.json()
      if (Array.isArray(json.play) || Array.isArray(json.senior)) {
        cached = {
          play: json.play || [],
          senior: json.senior || [],
          all: json.all || [],
          heroes: json.heroes || {},
        }
        return cached
      }
    }
  } catch { /* fall through to defaults */ }
  cached = { play: [], senior: [], all: [], heroes: {} }
  return cached
}

/* Pick alternating play / senior photos for the first-impression carousel */
export function buildCarouselSlides(gallery) {
  const play = gallery.play.length ? gallery.play : gallery.all.slice(0, 10)
  const senior = gallery.senior.length ? gallery.senior : gallery.all.slice(10, 20)
  const count = Math.min(12, Math.max(play.length, senior.length))
  const slides = []
  for (let i = 0; i < count; i++) {
    if (play[i]) slides.push({ ...play[i], wing: 'play' })
    if (senior[i]) slides.push({ ...senior[i], wing: 'senior' })
  }
  return slides.slice(0, 14)
}
