import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiImage, FiGitMerge, FiFileText, FiType, FiVideo, FiMic,
  FiLock, FiZap, FiSmartphone, FiDownload, FiWifi, FiSlash,
  FiArrowRight, FiStar
} from 'react-icons/fi';
import { MdQrCode2 } from 'react-icons/md';

const features = [
  { icon: <FiImage size={22} />, title: 'Compress Image', desc: 'Reduce image file size by up to 80% using Canvas API. JPG, PNG, WebP supported. Nothing uploaded to any server.', color: '#fff', bg: '#2563eb', path: '/compress-image' },
  { icon: <FiGitMerge size={22} />, title: 'Merge Images', desc: 'Combine multiple images into one file — vertically or horizontally. Download as PNG instantly.', color: '#fff', bg: '#059669', path: '/merge-images' },
  { icon: <FiFileText size={22} />, title: 'JPG / PNG to PDF', desc: 'Convert one or multiple images into a professional PDF. Choose A4, A3, or Letter size with jsPDF.', color: '#fff', bg: '#7c3aed', path: '/jpg-to-pdf' },
  { icon: <MdQrCode2 size={22} />, title: 'QR Code Generator', desc: 'Generate QR codes for any URL or text. Customize size and colors. Download as PNG for free.', color: '#fff', bg: '#ea580c', path: '/qr-generator' },
  { icon: <FiType size={22} />, title: 'Word Counter', desc: 'Count words, characters, sentences, paragraphs and read time. Includes text transformation tools.', color: '#fff', bg: '#0891b2', path: '/word-counter' },
  { icon: <FiVideo size={22} />, title: 'Compress Video', desc: 'Re-encode and reduce video file size in your browser using MediaRecorder API. No upload needed.', color: '#fff', bg: '#be185d', path: '/compress-video' },
  { icon: <FiMic size={22} />, title: 'Transcribe Audio', desc: 'Convert speech to text in real time using Web Speech API. Supports Urdu, Hindi, English and more.', color: '#fff', bg: '#d97706', path: '/transcribe-audio' },
];

const whyCards = [
  { icon: <FiLock size={20} />, title: 'Your Files Stay Private', desc: 'Every tool runs entirely in your browser. Your files are never uploaded, stored, or shared with anyone.', color: '#3b82f6' },
  { icon: <FiZap size={20} />, title: 'Instant & Always Free', desc: 'No account. No subscription. No waiting. Open any tool and get your work done — completely free.', color: '#059669' },
  { icon: <FiSmartphone size={20} />, title: 'Works on Any Device', desc: 'Phone, tablet, laptop, or desktop — PDFToolsFree works seamlessly on every screen and browser.', color: '#7c3aed' },
  { icon: <FiDownload size={20} />, title: 'No Installation Needed', desc: 'Forget downloading software. Open your browser, visit the tool, get it done. Always up to date.', color: '#ea580c' },
  { icon: <FiWifi size={20} />, title: 'Works Offline Too', desc: 'Word Counter, Image Compressor and QR Generator work even without internet after first load.', color: '#0891b2' },
  { icon: <FiSlash size={20} />, title: 'No Limits, No Watermarks', desc: 'Process as many files as you want. No watermarks added, no quality reduced, no usage cap. Ever.', color: '#be185d' },
];

const steps = [
  { num: '01', title: 'Pick Your Tool', desc: 'Choose from our growing list of free browser-based tools from the home page or navbar.' },
  { num: '02', title: 'Upload or Type', desc: 'Drop your file or type your text. Everything stays on your device — never leaves your browser.' },
  { num: '03', title: 'Process Instantly', desc: 'Tools process your file in seconds directly in your browser. No server. No wait.' },
  { num: '04', title: 'Download & Done', desc: 'Download your result instantly. No sign up, no email, no strings attached.' },
];

const reviews = [
  { name: 'Sara K.', text: 'The image compressor is amazing! Reduced my photo from 3MB to 400KB without losing quality.' },
  { name: 'Ahmed R.', text: 'QR Generator worked perfectly for my business cards. Fast, clean and completely free.' },
  { name: 'Priya M.', text: 'Word counter is my daily tool now. Text transformation features are super handy for writing.' },
  { name: 'James T.', text: 'Everything runs in the browser — no uploads. This is exactly what I was looking for.' },
  { name: 'Fatima Z.', text: 'Urdu transcription feature blew my mind. Speech to text in Urdu works beautifully!' },
  { name: 'David L.', text: 'JPG to PDF is clean and simple. No interruptions, no account required. Perfect tool.' },
];

export default function About() {
  const [isMobile, setMobile] = useState(window.innerWidth < 768);
  const [isTablet, setTablet] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const fn = () => {
      setMobile(window.innerWidth < 768);
      setTablet(window.innerWidth < 1024);
    };
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);

  return (
    <div style={S.page}>

      {/* ===== HERO ===== */}
      <section style={S.hero}>
        <div style={S.heroInner}>
          <span style={S.badge}>Free · Private · No Sign Up Required</span>
          <h1 style={S.heroTitle}>
            Everything You Need.<br />
            <span style={{ color: '#60a5fa' }}>Nothing You Don't.</span>
          </h1>
          <p style={S.heroSub}>
            PDFToolsFree is a collection of powerful, free, browser-based tools built for everyone.
            No servers. No databases. No accounts. Just open and use.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 32 }}>
            <Link to="/" style={S.btnPrimary}>Explore All Tools</Link>
            <a href="#how-it-works" style={S.btnOutline}>How It Works →</a>
          </div>

          {/* Stats */}
          <div style={{ ...S.statsRow, gap: isMobile ? 24 : 48 }}>
            {[
              { val: '7+', label: 'Free Tools' },
              { val: '0%', label: 'Data Uploaded' },
              { val: '100%', label: 'Browser Based' },
              { val: '∞', label: 'No Usage Limit' },
            ].map(s => (
              <div key={s.label} style={S.statItem}>
                <div style={S.statVal}>{s.val}</div>
                <div style={S.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AD SLOT ===== */}
      <div style={S.adSlot}>
        <p style={S.adLabel}>Advertisement</p>
        {/* <ins className="adsbygoogle" style={{display:'block'}} data-ad-client="ca-pub-XXXXXXXX" data-ad-slot="XXXXXXXXX" data-ad-format="auto" data-full-width-responsive="true" /> */}
        <div style={S.adBox}>Ad Space (728×90)</div>
      </div>

      {/* ===== HOW IT WORKS ===== */}
      <section style={S.section} id="how-it-works">
        <div style={S.sectionInner}>
          <span style={S.sectionTag}>Simple Process</span>
          <h2 style={S.sectionTitle}>Get Your Work Done in 4 Steps</h2>
          <p style={S.sectionSub}>No learning curve. No complexity. Just results.</p>

          <div style={{
            ...S.stepsGrid,
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(4, 1fr)',
          }}>
            {steps.map(step => (
              <div key={step.num} style={S.stepCard}>
                <div style={S.stepNum}>{step.num}</div>
                <h3 style={S.stepTitle}>{step.title}</h3>
                <p style={S.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ALL TOOLS ===== */}
      <section style={{ ...S.section, background: '#0f172a' }}>
        <div style={S.sectionInner}>
          <span style={S.sectionTag}>Our Toolkit</span>
          <h2 style={S.sectionTitle}>All Tools — 100% Free</h2>
          <p style={S.sectionSub}>Every tool runs in your browser. No file is ever sent to a server.</p>

          <div style={{
            ...S.toolsGrid,
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(2, 1fr)',
          }}>
            {features.map(tool => (
              <Link key={tool.path} to={tool.path} style={{ textDecoration: 'none' }}>
                <div style={S.toolCard}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#3b82f6';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(37,99,235,0.15)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ ...S.toolIconBox, background: tool.bg }}>
                    {tool.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={S.toolTitle}>{tool.title}</h3>
                    <p style={S.toolDesc}>{tool.desc}</p>
                  </div>
                  <FiArrowRight size={16} color="#475569" style={{ flexShrink: 0, alignSelf: 'center' }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AD SLOT ===== */}
      <div style={S.adSlot}>
        <p style={S.adLabel}>Advertisement</p>
        <div style={S.adBox}>Ad Space (728×90)</div>
      </div>

      {/* ===== WHY US ===== */}
      <section style={S.section}>
        <div style={S.sectionInner}>
          <span style={S.sectionTag}>Why PDFToolsFree</span>
          <h2 style={S.sectionTitle}>Built Different. Built For You.</h2>
          <p style={S.sectionSub}>We believe powerful tools should be free, private, and simple.</p>

          <div style={{
            ...S.whyGrid,
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(3, 1fr)',
          }}>
            {whyCards.map(card => (
              <div key={card.title} style={S.whyCard}>
                <div style={{ ...S.whyIconBox, color: card.color, background: card.color + '18', border: `1px solid ${card.color}30` }}>
                  {card.icon}
                </div>
                <h3 style={S.whyTitle}>{card.title}</h3>
                <p style={S.whyDesc}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section style={{ ...S.section, background: '#0f172a' }}>
        <div style={S.sectionInner}>
          <span style={S.sectionTag}>User Reviews</span>
          <h2 style={S.sectionTitle}>What People Are Saying</h2>
          <p style={S.sectionSub}>Real feedback from real users around the world.</p>

          <div style={{
            ...S.reviewGrid,
            gridTemplateColumns: isMobile ? '1fr' : isTablet ? '1fr 1fr' : 'repeat(3, 1fr)',
          }}>
            {reviews.map(r => (
              <div key={r.name} style={S.reviewCard}>
                <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p style={S.reviewText}>"{r.text}"</p>
                <div style={S.reviewName}>— {r.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AD SLOT ===== */}
      <div style={S.adSlot}>
        <p style={S.adLabel}>Advertisement</p>
        <div style={S.adBox}>Ad Space (728×90)</div>
      </div>

      {/* ===== CTA ===== */}
      <section style={S.cta}>
        <div style={{ maxWidth: 580, margin: '0 auto' }}>
          <h2 style={S.ctaTitle}>Ready to get started?</h2>
          <p style={S.ctaSub}>Pick any tool — no sign up, no payment, no limit. Ever.</p>
          <Link to="/" style={S.btnPrimary}>Open PDFToolsFree</Link>
        </div>
      </section>

    </div>
  );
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
    padding: '80px 24px 60px',
    textAlign: 'center',
  },
  heroInner: { maxWidth: 700, margin: '0 auto' },
  badge: {
    display: 'inline-block',
    background: 'rgba(37,99,235,0.15)',
    color: '#93c5fd',
    border: '1px solid rgba(37,99,235,0.3)',
    borderRadius: 100,
    padding: '6px 20px',
    fontSize: '0.72rem',
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
    fontWeight: 800,
    lineHeight: 1.15,
    color: '#f1f5f9',
    marginBottom: 20,
    letterSpacing: '-0.5px',
  },
  heroSub: {
    color: '#64748b',
    fontSize: '1rem',
    maxWidth: 520,
    margin: '0 auto',
    lineHeight: 1.7,
  },
  btnPrimary: {
    background: '#2563eb',
    color: '#fff',
    padding: '13px 30px',
    borderRadius: 9,
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '0.9rem',
    display: 'inline-block',
    boxShadow: '0 2px 12px rgba(37,99,235,0.35)',
  },
  btnOutline: {
    background: 'transparent',
    color: '#94a3b8',
    padding: '13px 28px',
    borderRadius: 9,
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.9rem',
    border: '1px solid rgba(255,255,255,0.1)',
    display: 'inline-block',
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    borderTop: '1px solid rgba(255,255,255,0.07)',
    marginTop: 52,
    paddingTop: 40,
  },
  statItem: { textAlign: 'center' },
  statVal: {
    fontSize: '2.2rem',
    fontWeight: 800,
    color: '#3b82f6',
    lineHeight: 1,
    marginBottom: 6,
  },
  statLabel: {
    color: '#475569',
    fontSize: '0.72rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  /* Ad Slot */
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

  /* Section */
  section: {
    background: '#1e293b',
    padding: '72px 24px',
  },
  sectionInner: {
    maxWidth: 1100,
    margin: '0 auto',
    textAlign: 'center',
  },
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
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
    fontWeight: 800,
    color: '#f1f5f9',
    marginBottom: 12,
    letterSpacing: '-0.3px',
  },
  sectionSub: {
    color: '#475569',
    fontSize: '0.92rem',
    maxWidth: 460,
    margin: '0 auto 44px',
    lineHeight: 1.65,
  },

  /* Steps */
  stepsGrid: {
    display: 'grid',
    gap: 16,
    textAlign: 'left',
  },
  stepCard: {
    background: '#0f172a',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 14,
    padding: '28px 24px',
  },
  stepNum: {
    fontSize: '2.4rem',
    fontWeight: 800,
    color: 'rgba(59,130,246,0.2)',
    lineHeight: 1,
    marginBottom: 14,
    fontFamily: 'Georgia, serif',
  },
  stepTitle: {
    fontSize: '0.97rem',
    fontWeight: 700,
    color: '#f1f5f9',
    marginBottom: 8,
  },
  stepDesc: {
    color: '#475569',
    fontSize: '0.85rem',
    lineHeight: 1.6,
  },

  /* Tools */
  toolsGrid: {
    display: 'grid',
    gap: 14,
    textAlign: 'left',
  },
  toolCard: {
    background: '#1e293b',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 14,
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
  },
  toolIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    flexShrink: 0,
  },
  toolTitle: {
    fontSize: '0.93rem',
    fontWeight: 700,
    color: '#f1f5f9',
    marginBottom: 4,
  },
  toolDesc: {
    color: '#475569',
    fontSize: '0.8rem',
    lineHeight: 1.55,
  },

  /* Why */
  whyGrid: {
    display: 'grid',
    gap: 16,
    textAlign: 'left',
  },
  whyCard: {
    background: '#0f172a',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 14,
    padding: '24px',
  },
  whyIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  whyTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: '#f1f5f9',
    marginBottom: 8,
  },
  whyDesc: {
    color: '#475569',
    fontSize: '0.83rem',
    lineHeight: 1.65,
  },

  /* Reviews */
  reviewGrid: {
    display: 'grid',
    gap: 14,
    textAlign: 'left',
  },
  reviewCard: {
    background: '#1e293b',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 14,
    padding: '22px',
  },
  reviewText: {
    color: '#64748b',
    fontSize: '0.85rem',
    lineHeight: 1.65,
    marginBottom: 14,
    fontStyle: 'italic',
  },
  reviewName: {
    color: '#3b82f6',
    fontWeight: 700,
    fontSize: '0.8rem',
  },

  /* CTA */
  cta: {
    background: 'linear-gradient(135deg, #1e3a8a, #1e40af)',
    padding: '72px 24px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
    fontWeight: 800,
    color: '#f1f5f9',
    marginBottom: 14,
  },
  ctaSub: {
    color: '#93c5fd',
    fontSize: '0.95rem',
    marginBottom: 32,
  },
};