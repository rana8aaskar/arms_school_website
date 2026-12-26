import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Sparkles, Send } from 'lucide-react'
import { DATA, SCHOOL } from '../data.js'

const ease = [0.22, 1, 0.36, 1]

function guessClass(age) {
  return DATA.classGuide.find((g) => age >= g.min && age < g.max) || DATA.classGuide[DATA.classGuide.length - 1]
}

export default function Admissions({ setView }) {
  const [age, setAge] = useState('4')
  const [result, setResult] = useState(() => guessClass(4))
  const [form, setForm] = useState({ parentName: '', parentPhone: '', childAgeForm: '', wingChoice: '', enquiryMessage: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const find = (val = age) => {
    const n = parseInt(val, 10)
    setAge(val)
    if (!isNaN(n) && n >= 2 && n <= 17) setResult(guessClass(n))
  }

  const chooseSuggested = () => {
    setView(result.wing)
    setForm((f) => ({ ...f, wingChoice: result.wing === 'play' ? 'Litera Kids · Play Group' : 'Senior Wing · Classes I–V', childAgeForm: age }))
    document.getElementById('enquiry-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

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
      form.childAgeForm ? `Child's age: ${form.childAgeForm}` : '',
      form.enquiryMessage.trim() ? `Message: ${form.enquiryMessage.trim()}` : '',
    ].filter(Boolean)
    window.open(`https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section className="admissions-section" id="admissions">
      <div className="container">
        <motion.div className="section-intro section-intro--center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }}>
          <span className="kicker">ADMISSIONS · ENQUIRIES OPEN</span>
          <h2>Let's find your child's <em>place.</em></h2>
          <p>A simple three-step journey — and a smart helper to point you to the right class.</p>
        </motion.div>

        <div className="steps-grid">
          {[['01', 'Enquire', 'Send a quick WhatsApp enquiry, call us, or use the form.'], ['02', 'Visit & Meet', 'See the campus, meet our teachers and feel the routine.'], ['03', 'Get Admitted', 'Submit documents and complete admission with the office.']].map(([n, t, d], i) => (
            <motion.div key={n} className="step-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}>
              <span>{n}</span><h3>{t}</h3><p>{d}</p>
            </motion.div>
          ))}
        </div>

        <div className="admissions-grid">
          <motion.div className="panel panel--finder" id="classFinder" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, ease }}>
            <span className="panel-badge"><Sparkles size={13} /> SMART TOOL</span>
            <h3>Find the right class</h3>
            <p>Enter your child's age for a suggested class, wing and document checklist.</p>
            <label htmlFor="ageInput">Child's age (years)</label>
            <div className="age-input-row">
              <input id="ageInput" type="number" min="2" max="17" value={age} onChange={(e) => find(e.target.value)} />
              <button className="btn btn--primary" onClick={() => find()}>Find class</button>
            </div>
            <motion.div className="finder-result" key={result.className} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {age && parseInt(age, 10) >= 2 && parseInt(age, 10) <= 17 ? (
                <>
                  <span className="finder-result__wing">{result.wing === 'play' ? '✿ LITERA KIDS' : '◆ SENIOR WING · CBSE'}</span>
                  <strong>{result.className}</strong>
                  <p>{result.note}</p>
                  <button className="text-link" onClick={chooseSuggested}>Enquire for this class →</button>
                </>
              ) : <p>Enter an age between 2 and 17 years.</p>}
            </motion.div>
            <div className="doc-list">
              <h4>Documents usually required</h4>
              <ul>{DATA.admissionDocs.map((d) => <li key={d}><CheckCircle2 size={14} /> {d}</li>)}</ul>
              <small>Final eligibility and documents are confirmed by the school office.</small>
            </div>
          </motion.div>

          <motion.div className="panel panel--form" id="enquiry-panel" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, ease }}>
            <span className="panel-badge"><Send size={13} /> QUICK ENQUIRY</span>
            <h3>Send an admission enquiry</h3>
            <p>We'll prepare your message and open WhatsApp so it goes straight to the school office — no forms lost in inbox.</p>
            <form onSubmit={submit} noValidate>
              <div className="form-row">
                <div className="field"><label>Parent / Guardian name *</label><input value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="Your name" /></div>
                <div className="field"><label>Mobile number *</label><input value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} placeholder="10-digit number" inputMode="tel" /></div>
              </div>
              <div className="form-row">
                <div className="field"><label>Child's age</label><input type="number" min="2" max="17" value={form.childAgeForm} onChange={(e) => setForm({ ...form, childAgeForm: e.target.value })} placeholder="e.g. 4" /></div>
                <div className="field"><label>Wing / Class *</label>
                  <select value={form.wingChoice} onChange={(e) => setForm({ ...form, wingChoice: e.target.value })}>
                    <option value="">Choose…</option>
                    {['Litera Kids · Play Group', 'Litera Kids · Nursery', 'Litera Kids · Prep / KG', 'Senior Wing · Classes I–V', 'Senior Wing · Classes VI–VIII', 'Senior Wing · Classes IX–X'].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>
              <div className="field"><label>Anything you'd like to ask?</label><textarea rows="3" value={form.enquiryMessage} onChange={(e) => setForm({ ...form, enquiryMessage: e.target.value })} placeholder="Timings, fee structure, campus visit…" /></div>
              {error && <p className="form-error" role="alert">{error}</p>}
              {sent && <p className="form-ok" role="status">Your message is ready in WhatsApp — just tap Send. Or call {SCHOOL.phone}.</p>}
              <button className="btn btn--primary btn--full" type="submit">Send enquiry via WhatsApp <ArrowRight size={17} /></button>
              <p className="form-foot">Prefer to call? <a href={SCHOOL.phoneHref}>{SCHOOL.phone}</a> · <a href={`mailto:${SCHOOL.email}`}>{SCHOOL.email}</a></p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
