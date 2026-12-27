import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SCHOOL } from '../data.js'

const ease = [0.22, 1, 0.36, 1]

export default function Admissions() {
  const [form, setForm] = useState({ parentName: '', parentPhone: '', wingChoice: '', enquiryMessage: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const phone = form.parentPhone.replace(/\D/g, '')
    if (!form.parentName.trim()) { setError('Please enter your name.'); return }
    if (phone.length < 10) { setError('Please enter a valid 10-digit mobile number.'); return }
    if (!form.wingChoice) { setError('Please choose a wing or class.'); return }
    setError('')
    const lines = [
      'Hello ARMS School, Patna! I would like to enquire about admission.',
      `Parent/Guardian: ${form.parentName.trim()}`,
      `Mobile: ${phone}`,
      `Wing / Class: ${form.wingChoice}`,
      form.enquiryMessage.trim() ? `Message: ${form.enquiryMessage.trim()}` : '',
    ].filter(Boolean)
    window.open(`https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section className="admissions-section" id="admissions">
      <div className="container admissions-wrap">
        <motion.div className="admissions-intro" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
          <span className="kicker">ADMISSIONS · ENQUIRIES OPEN</span>
          <h2>Quick enquiry</h2>
          <p>Tell us a little about your child. We'll prepare a WhatsApp message straight to the school office.</p>
          <p className="admissions-contact">Prefer to call? <a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a></p>
        </motion.div>

        <motion.div className="panel panel--form" id="enquiry-panel" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.08, ease }}>
          <form onSubmit={submit} noValidate>
            <div className="form-row">
              <div className="field"><label htmlFor="parentName">Parent / Guardian name *</label><input id="parentName" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="Your name" autoComplete="name" /></div>
              <div className="field"><label htmlFor="parentPhone">Mobile number *</label><input id="parentPhone" value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} placeholder="10-digit number" inputMode="tel" autoComplete="tel" /></div>
            </div>
            <div className="field"><label htmlFor="wingChoice">Wing / Class *</label>
              <select id="wingChoice" value={form.wingChoice} onChange={(e) => setForm({ ...form, wingChoice: e.target.value })}>
                <option value="">Choose…</option>
                {['Litera Kids · Play Group', 'Litera Kids · Nursery', 'Litera Kids · Prep / KG', 'Senior Wing · Classes I–V', 'Senior Wing · Classes VI–VIII', 'Senior Wing · Classes IX–X'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="field"><label htmlFor="enquiryMessage">Anything you'd like to ask? <span>(optional)</span></label><textarea id="enquiryMessage" rows="2" value={form.enquiryMessage} onChange={(e) => setForm({ ...form, enquiryMessage: e.target.value })} placeholder="Timings, campus visit…" /></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            {sent && <p className="form-ok" role="status">Your message is ready in WhatsApp — just tap Send. Or call {SCHOOL.phone}.</p>}
            <button className="btn btn--primary btn--full" type="submit">Send enquiry via WhatsApp <ArrowRight size={16} /></button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
