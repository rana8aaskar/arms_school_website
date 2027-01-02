import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'
import { DATA, SCHOOL } from '../data.js'

const CHIPS = { home: ['Classes offered?', 'Timings', 'Documents', 'Admissions', 'Instagram & photos'], play: ['Play Group age?', 'Timings', 'Documents', 'Book a visit'], senior: ['Classes offered?', 'Facilities', 'Timings', 'Book a visit'] }

function reply(q, view) {
  const s = q.toLowerCase()
  if (/age|play group|nursery|prep|kg|class|which/.test(s)) {
    return view === 'play'
      ? 'Litera Kids welcomes little ones from <b>Play Group (around 2 years)</b> through <b>Nursery, Prep & Senior KG</b>. <a href="#admissions">Enquire →</a>'
      : 'ARMS School offers <b>Play Group to Class X</b> — Litera Kids for early years and Classes I–X in the Senior Wing (CBSE, English medium, co-ed). <a href="#admissions">Enquire →</a>'
  }
  if (/time|hour|open|schedule/.test(s)) return `${SCHOOL.hoursNote} Call <a href="${SCHOOL.phoneHref}">${SCHOOL.phone}</a> to confirm.`
  if (/doc|paper|certificate|aadhaar/.test(s)) return `Usually required: ${DATA.admissionDocs.join('; ')}. The office confirms the final list. <a href="#admissions">Enquire →</a>`
  if (/visit|admission|apply|enquir|fee|seat/.test(s)) return `Admission enquiries are open! Use the <a href="#admissions">enquiry form</a> (it prepares a WhatsApp message), call <a href="${SCHOOL.phoneHref}">${SCHOOL.phone}</a>, or email <a href="mailto:${SCHOOL.email}">${SCHOOL.email}</a>.`
  if (/photo|picture|gallery|social|instagram|facebook/.test(s)) return `Explore the <a href="#litera-kids">Litera Kids</a> or <a href="#senior-wing">Senior Wing</a> gallery, and follow <a href="${SCHOOL.facebook}" target="_blank" rel="noopener">Facebook</a> and <a href="${SCHOOL.instagram}" target="_blank" rel="noopener">Instagram @armsschool23</a>.`
  if (/facilit|lab|library|sport|dance|music|activit/.test(s)) return 'Families appreciate our dance, music and sports activities, clean and safe campus, library, labs and parking. Explore <a href="#senior-wing">Senior Wing</a> or <a href="#litera-kids">Litera Kids</a>.'
  if (/where|address|location|map|direction/.test(s)) return `${SCHOOL.address}. <a href="${SCHOOL.maps}" target="_blank" rel="noopener">Open Google Maps</a>.`
  if (/contact|phone|call|whatsapp|email/.test(s)) return `Call / WhatsApp <a href="${SCHOOL.phoneHref}">${SCHOOL.phone}</a> · <a href="mailto:${SCHOOL.email}">${SCHOOL.email}</a>.`
  if (/board|cbse|medium|co-ed/.test(s)) return 'ARMS School is <b>CBSE</b>, <b>English medium</b>, <b>co-educational</b>, established in 2004.'
  return `I can help with classes, admissions, documents, timings, facilities, photos and directions — or call <a href="${SCHOOL.phoneHref}">${SCHOOL.phone}</a>.`
}

export default function Assistant({ view }) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([{ who: 'bot', html: 'Namaste! 👋 I am your ARMS School helper. Ask me anything about admissions, classes, timings or campus life.' }])
  const endRef = useRef(null)
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, open])

  const send = (text) => {
    const q = text.trim()
    if (!q) return
    setMessages((m) => [...m, { who: 'user', html: q }])
    setInput('')
    setTimeout(() => setMessages((m) => [...m, { who: 'bot', html: reply(q, view) }]), 200)
  }

  return (
    <>
      <motion.button className="assistant-fab" onClick={() => setOpen(!open)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} aria-label="Ask ARMS assistant">
        <Sparkles size={17} /> <span>Ask ARMS</span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.aside className="assistant-panel" initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.96 }} transition={{ type: 'spring', stiffness: 320, damping: 26 }}>
            <div className="assistant-panel__head"><MessageCircle size={18} /><div><strong>Ask ARMS</strong><small>Smart school helper</small></div><button onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button></div>
            <div className="assistant-panel__messages">
              {messages.map((m, i) => <div key={i} className={`chat chat--${m.who}`} dangerouslySetInnerHTML={{ __html: m.who === 'user' ? m.html.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) : m.html }} />)}
              <div ref={endRef} />
            </div>
            <div className="assistant-panel__chips">
              {(CHIPS[view] || CHIPS.home).map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}
            </div>
            <form className="assistant-panel__form" onSubmit={(e) => { e.preventDefault(); send(input) }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about admissions, classes…" />
              <button type="submit" aria-label="Send"><Send size={16} /></button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
