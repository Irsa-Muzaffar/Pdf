import { useState } from 'react'
import { FiMail, FiUser, FiMessageSquare, FiSend, FiCheckCircle, FiMapPin, FiClock, FiShield } from 'react-icons/fi'

export default function Contact() {
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1400)
  }

  const infoCards = [
    { icon: <FiMail size={18} />,    title: 'Email Us',         val: 'hello@pdftoolsfree.com', color: '#2563eb' },
    { icon: <FiClock size={18} />,   title: 'Response Time',    val: 'Within 24–48 hours',     color: '#059669' },
    { icon: <FiShield size={18} />,  title: 'Privacy',          val: 'We never share your data',color: '#7c3aed' },
    { icon: <FiMapPin size={18} />,  title: 'Availability',     val: 'Mon – Sat, 9am – 6pm',   color: '#ea580c' },
  ]

  return (
    <div style={S.page}>

      {/* ===== HERO ===== */}
      <section style={S.hero}>
        <div style={S.heroInner}>
          <span style={S.badge}>Support & Feedback</span>
          <h1 style={S.heroTitle}>
            Get in <span style={{ color: '#60a5fa' }}>Touch</span>
          </h1>
          <p style={S.heroSub}>
            Have a question, suggestion, or found a bug?
            We read every message and respond personally.
          </p>
        </div>
      </section>

      {/* ===== AD SLOT TOP ===== */}
      <div style={S.adSlot}>
        <p style={S.adLabel}>Advertisement</p>
        {/* <ins className="adsbygoogle" style={{display:'block'}} data-ad-client="ca-pub-XXXXXXXX" data-ad-slot="XXXXXXXXX" data-ad-format="auto" data-full-width-responsive="true" /> */}
        <div style={S.adBox}>Ad Space (728×90)</div>
      </div>

      {/* ===== MAIN ===== */}
      <section style={S.main}>
        <div style={S.mainInner}>

          {/* LEFT — Info */}
          <div style={S.leftCol}>
            <h2 style={S.leftTitle}>We'd love to hear from you</h2>
            <p style={S.leftSub}>
              PDFToolsFree is built by a small team that cares deeply about making
              free, private, and reliable tools for everyone. Your feedback directly
              shapes what we build next.
            </p>

            <div style={S.infoGrid}>
              {infoCards.map(c => (
                <div key={c.title} style={S.infoCard}>
                  <div style={{ ...S.infoIcon, color: c.color, background: c.color + '18' }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={S.infoTitle}>{c.title}</div>
                    <div style={S.infoVal}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={S.privacyNote}>
              <FiShield size={14} color="#3b82f6" style={{ flexShrink: 0, marginTop: 2 }} />
              <p style={S.privacyText}>
                Your message is private. We never sell or share your contact
                information with any third party.
              </p>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div style={S.rightCol}>
            {sent ? (
              <div style={S.successBox}>
                <FiCheckCircle size={48} color="#22c55e" style={{ marginBottom: 16 }} />
                <h3 style={S.successTitle}>Message Sent!</h3>
                <p style={S.successSub}>
                  Thanks for reaching out, <strong>{form.name}</strong>.<br />
                  We'll get back to you at <strong>{form.email}</strong> within 24–48 hours.
                </p>
                <button onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }) }} style={S.resetBtn}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={S.form}>
                <div style={S.formHeader}>
                  <h3 style={S.formTitle}>Send us a message</h3>
                  <p style={S.formSub}>We typically reply within 24 hours.</p>
                </div>

                {/* Name + Email */}
                <div style={S.row}>
                  <div style={S.fieldWrap}>
                    <label style={S.label}>
                      <FiUser size={12} style={{ marginRight: 5 }} />
                      Your Name
                    </label>
                    <input
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Muhammad Ali"
                      style={S.input}
                      onFocus={e => e.target.style.borderColor = '#3b82f6'}
                      onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </div>
                  <div style={S.fieldWrap}>
                    <label style={S.label}>
                      <FiMail size={12} style={{ marginRight: 5 }} />
                      Email Address
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      style={S.input}
                      onFocus={e => e.target.style.borderColor = '#3b82f6'}
                      onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div style={S.fieldWrap}>
                  <label style={S.label}>Subject</label>
                  <select
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    style={S.select}
                  >
                    <option value="">Select a topic...</option>
                    <option value="bug">🐛 Bug Report</option>
                    <option value="feature">💡 Feature Request</option>
                    <option value="general">💬 General Question</option>
                    <option value="feedback">⭐ Feedback</option>
                    <option value="other">📌 Other</option>
                  </select>
                </div>

                {/* Message */}
                <div style={S.fieldWrap}>
                  <label style={S.label}>
                    <FiMessageSquare size={12} style={{ marginRight: 5 }} />
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your question or feedback in detail..."
                    style={{ ...S.input, resize: 'vertical', minHeight: 120 }}
                    onFocus={e => e.target.style.borderColor = '#3b82f6'}
                    onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>

                <button type="submit" disabled={loading} style={S.submitBtn}>
                  {loading
                    ? <span style={{ opacity: 0.8 }}>Sending...</span>
                    : <><FiSend size={15} style={{ marginRight: 8 }} />Send Message</>
                  }
                </button>

                <p style={S.formNote}>
                  By submitting, you agree that we may use your email to respond to your inquiry.
                </p>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* ===== AD SLOT BOTTOM ===== */}
      <div style={S.adSlot}>
        <p style={S.adLabel}>Advertisement</p>
        <div style={S.adBox}>Ad Space (728×90)</div>
      </div>

      {/* ===== FAQ ===== */}
      <section style={S.faqSection}>
        <div style={S.faqInner}>
          <span style={S.sectionTag}>FAQ</span>
          <h2 style={S.sectionTitle}>Common Questions</h2>

          <div style={S.faqGrid}>
            {[
              { q: 'Are all tools really free?', a: 'Yes — every tool on PDFToolsFree is 100% free with no hidden costs, no subscriptions, and no usage limits.' },
              { q: 'Do you store my files?', a: 'Never. All tools process files entirely in your browser. No file is ever sent to our servers.' },
              { q: 'Which browsers are supported?', a: 'All modern browsers — Chrome, Firefox, Edge, Safari. For best results, use Google Chrome.' },
              { q: 'Can I use these tools on mobile?', a: 'Yes! PDFToolsFree is fully responsive and works on phones, tablets, and desktops.' },
            ].map(item => (
              <div key={item.q} style={S.faqCard}>
                <h4 style={S.faqQ}>{item.q}</h4>
                <p style={S.faqA}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

const S = {
  page: {
    minHeight: '100vh',
    background: '#1e293b',
    fontFamily: "'Inter', 'DM Sans', sans-serif",
    color: '#f1f5f9',
  },

  /* Hero */
  hero: {
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    padding: '64px 24px 52px',
    textAlign: 'center',
  },
  heroInner: { maxWidth: 560, margin: '0 auto' },
  badge: {
    display: 'inline-block',
    background: 'rgba(37,99,235,0.15)',
    color: '#93c5fd',
    border: '1px solid rgba(37,99,235,0.3)',
    borderRadius: 100,
    padding: '5px 18px',
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
    fontWeight: 800,
    color: '#f1f5f9',
    marginBottom: 14,
    letterSpacing: '-0.5px',
  },
  heroSub: {
    color: '#64748b',
    fontSize: '0.97rem',
    lineHeight: 1.7,
    margin: 0,
  },

  /* Ad */
  adSlot: {
    background: '#f1f5f9',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
    padding: '12px 24px',
    textAlign: 'center',
  },
  adLabel: {
    color: '#cbd5e1',
    fontSize: '0.62rem',
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: 'uppercase',
    margin: '0 0 8px 0',
  },
  adBox: {
    background: '#e2e8f0',
    color: '#94a3b8',
    fontSize: '0.75rem',
    fontWeight: 600,
    borderRadius: 8,
    padding: '16px',
    maxWidth: 728,
    margin: '0 auto',
  },

  /* Main */
  main: { padding: '64px 24px' },
  mainInner: {
    maxWidth: 1060,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)',
    gap: 48,
    alignItems: 'start',
  },

  /* Left */
  leftCol: {},
  leftTitle: {
    fontSize: '1.3rem',
    fontWeight: 800,
    color: '#f1f5f9',
    marginBottom: 12,
    letterSpacing: '-0.3px',
  },
  leftSub: {
    color: '#64748b',
    fontSize: '0.88rem',
    lineHeight: 1.7,
    marginBottom: 28,
  },
  infoGrid: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 },
  infoCard: {
    background: '#0f172a',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 12,
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 9,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  infoTitle: { fontSize: '0.72rem', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  infoVal:   { fontSize: '0.88rem', fontWeight: 600, color: '#f1f5f9' },
  privacyNote: {
    display: 'flex',
    gap: 10,
    background: 'rgba(37,99,235,0.08)',
    border: '1px solid rgba(37,99,235,0.18)',
    borderRadius: 10,
    padding: '12px 14px',
  },
  privacyText: { color: '#64748b', fontSize: '0.8rem', lineHeight: 1.55, margin: 0 },

  /* Form Card */
  rightCol: {},
  form: {
    background: '#0f172a',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16,
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  formHeader: { marginBottom: 4 },
  formTitle: { fontSize: '1.1rem', fontWeight: 800, color: '#f1f5f9', marginBottom: 4 },
  formSub:   { color: '#475569', fontSize: '0.82rem', margin: 0 },

  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
  fieldWrap: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.78rem',
    fontWeight: 600,
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    background: '#1e293b',
    border: '1.5px solid rgba(255,255,255,0.08)',
    borderRadius: 9,
    padding: '11px 14px',
    fontSize: '0.9rem',
    color: '#f1f5f9',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s',
    width: '100%',
    boxSizing: 'border-box',
  },
  select: {
    background: '#1e293b',
    border: '1.5px solid rgba(255,255,255,0.08)',
    borderRadius: 9,
    padding: '11px 14px',
    fontSize: '0.9rem',
    color: '#f1f5f9',
    fontFamily: 'inherit',
    outline: 'none',
    width: '100%',
    cursor: 'pointer',
  },
  submitBtn: {
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    padding: '14px',
    fontSize: '0.93rem',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 12px rgba(37,99,235,0.35)',
    fontFamily: 'inherit',
    transition: 'opacity 0.2s',
  },
  formNote: { color: '#334155', fontSize: '0.72rem', textAlign: 'center', margin: 0 },

  /* Success */
  successBox: {
    background: '#0f172a',
    border: '1px solid rgba(34,197,94,0.2)',
    borderRadius: 16,
    padding: '52px 32px',
    textAlign: 'center',
  },
  successTitle: { fontSize: '1.3rem', fontWeight: 800, color: '#f1f5f9', marginBottom: 10 },
  successSub:   { color: '#64748b', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 24 },
  resetBtn: {
    background: 'transparent',
    border: '1.5px solid rgba(255,255,255,0.12)',
    color: '#94a3b8',
    borderRadius: 9,
    padding: '10px 22px',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },

  /* FAQ */
  faqSection: {
    background: '#0f172a',
    padding: '64px 24px',
    borderTop: '1px solid rgba(255,255,255,0.07)',
  },
  faqInner: { maxWidth: 860, margin: '0 auto', textAlign: 'center' },
  sectionTag: {
    display: 'inline-block',
    background: 'rgba(37,99,235,0.12)',
    color: '#60a5fa',
    border: '1px solid rgba(37,99,235,0.25)',
    borderRadius: 100,
    padding: '4px 16px',
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 'clamp(1.4rem, 3vw, 2rem)',
    fontWeight: 800,
    color: '#f1f5f9',
    marginBottom: 36,
    letterSpacing: '-0.3px',
  },
  faqGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
    gap: 14,
    textAlign: 'left',
  },
  faqCard: {
    background: '#1e293b',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 12,
    padding: '20px 22px',
  },
  faqQ: { fontSize: '0.92rem', fontWeight: 700, color: '#f1f5f9', marginBottom: 8 },
  faqA: { fontSize: '0.83rem', color: '#475569', lineHeight: 1.6, margin: 0 },
}