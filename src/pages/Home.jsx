import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiFileText, FiImage, FiGitMerge, FiCode,
  FiMic, FiVideo, FiType, FiArrowRight
} from 'react-icons/fi';
import { MdQrCode2 } from 'react-icons/md';

const tools = [
  {
    icon: <FiImage size={28} color="#fff" />,
    bg: '#2563eb',
    title: 'Compress Image',
    desc: 'Reduce image file size by up to 80% — free, instant, no upload.',
    path: '/compress-image',
  },
   {
    icon: <FiImage size={28} color="#fff" />,
    bg: '#2563eb',
    title: 'Edit pdf',
    desc: 'Reduce image file size by up to 80% — free, instant, no upload.',
    path: '/Pdf-Editer',
  },
  {
    icon: <FiGitMerge size={28} color="#fff" />,
    bg: '#059669',
    title: 'Merge Pdf',
    desc: 'Combine multiple images into one file vertically or horizontally.',
    path: '/pdf-merge',
  },
  {
    icon: <FiFileText size={28} color="#fff" />,
    bg: '#7c3aed',
    title: 'JPG / PNG to PDF',
    desc: 'Turn one or more images into a professional PDF document instantly.',
    path: '/jpg-to-pdf',
  },
  {
    icon: <MdQrCode2 size={28} color="#fff" />,
    bg: '#ea580c',
    title: 'QR Code Generator',
    desc: 'Generate a QR code for any URL or text. Download as PNG for free.',
    path: '/Qr-code',
  },
  {
    icon: <FiType size={28} color="#fff" />,
    bg: '#0891b2',
    title: 'Word Counter',
    desc: 'Count words, characters, sentences and reading time in seconds.',
    path: '/word-counter',
  },
  {
    icon: <FiVideo size={28} color="#fff" />,
    bg: '#be185d',
    title: 'Compress Video',
    desc: 'Re-encode and reduce video size right in your browser. No upload.',
    path: '/compress-video',
  },
  {
    icon: <FiMic size={28} color="#fff" />,
    bg: '#d97706',
    title: 'Transcribe Audio',
    desc: 'Convert speech to text in real time. Supports Urdu, Hindi, English & more.',
    path: '/Transcribe',
  },
   {
    icon: <FiMic size={28} color="#fff" />,
    bg: '#d97706',
    title: 'Pdf Compress',
    desc: 'covert large pdf to short',
    path: '/pdf-compress',
  },
    {
    icon: <FiMic size={28} color="#fff" />,
    bg: '#d97706',
    title: 'Pdf-to-word',
    desc: 'you can convert pdf to word',
    path: '/pdf-to-word',
  },
];

const stats = [
  { val: '7+', label: 'Free Tools' },
  { val: '0%', label: 'Data Uploaded' },
  { val: '100%', label: 'Browser Based' },
  { val: '∞', label: 'No Limits' },
];

export default function Home() {
  return (
    <div style={S.page}>

      {/* ===== HERO ===== */}
      <section style={S.hero}>
        <div style={S.heroInner}>
          <span style={S.badge}>100% Free · No Sign Up · No Server</span>
          <h1 style={S.heroTitle}>
            All the PDF & File Tools<br />
            <span style={S.heroAccent}>you'll ever need</span>
          </h1>
          <p style={S.heroSub}>
            Convert, compress, merge and more — entirely in your browser.
            Your files never touch our servers.
          </p>
          <div style={S.heroBtns}>
            <a href="#tools" style={S.btnPrimary}>Explore Tools</a>
            <Link to="/about" style={S.btnOutline}>Learn More →</Link>
          </div>

          {/* Stats */}
          <div style={S.statsRow}>
            {stats.map(s => (
              <div key={s.label} style={S.statBox}>
                <div style={S.statVal}>{s.val}</div>
                <div style={S.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AD SLOT ===== */}
      <div style={S.adSlot}>
        {/* <ins className="adsbygoogle" style={{display:'block'}}
          data-ad-client="ca-pub-XXXXXXXX"
          data-ad-slot="XXXXXXXXX"
          data-ad-format="auto" /> */}
        <span style={S.adText}>Advertisement</span>
      </div>

      {/* ===== TOOLS GRID ===== */}
      <section style={S.toolsSection} id="tools">
        <div style={S.sectionInner}>
          <span style={S.sectionTag}>Our Toolkit</span>
          <h2 style={S.sectionTitle}>Free Online Tools</h2>
          <p style={S.sectionSub}>
            Every tool runs entirely in your browser. No file is ever sent to a server.
          </p>

          <div style={S.grid}>
            {tools.map(tool => (
              <Link key={tool.path} to={tool.path} style={{ textDecoration: 'none' }}>
                <div style={S.card} className="tool-card">
                  <div style={{ ...S.iconBox, background: tool.bg }}>
                    {tool.icon}
                  </div>
                  <h3 style={S.cardTitle}>{tool.title}</h3>
                  <p style={S.cardDesc}>{tool.desc}</p>
                  <span style={S.useToolLink}>
                    Use Tool <FiArrowRight size={13} style={{ marginLeft: 4, verticalAlign: 'middle' }} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AD SLOT ===== */}
      <div style={S.adSlot}>
        <span style={S.adText}>Advertisement</span>
      </div>

      {/* ===== HOW IT WORKS ===== */}
      <section style={S.howSection}>
        <div style={S.sectionInner}>
          <span style={S.sectionTag}>Simple Process</span>
          <h2 style={S.sectionTitle}>How It Works</h2>
          <p style={S.sectionSub}>Three steps. No friction. No account needed.</p>

          <div style={S.stepsRow}>
            {[
              { num: '1', title: 'Pick a Tool', desc: 'Choose any tool from our collection above.' },
              { num: '2', title: 'Upload or Type', desc: 'Drop your file or paste your text — stays on your device.' },
              { num: '3', title: 'Download', desc: 'Get your result instantly. Free, always.' },
            ].map((step, i) => (
              <div key={i} style={S.stepCard}>
                <div style={S.stepNum}>{step.num}</div>
                <h3 style={S.stepTitle}>{step.title}</h3>
                <p style={S.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRIVACY BANNER ===== */}
      <section style={S.privacyBanner}>
        <div style={S.privacyInner}>
          <h2 style={S.privacyTitle}>Your privacy is our priority</h2>
          <p style={S.privacySub}>
            PDFToolsFree processes everything locally in your browser.
            We do not store, transmit, or access your files at any point.
          </p>
          <Link to="/about" style={S.btnPrimary}>Learn More About Us</Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      

      <style>{`
        .tool-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 28px 24px;
          height: 100%;
          box-sizing: border-box;
          transition: box-shadow 0.2s, transform 0.2s;
          cursor: pointer;
        }
        .tool-card:hover {
          box-shadow: 0 8px 32px rgba(37,99,235,0.13);
          transform: translateY(-3px);
          border-color: #bfdbfe;
        }
        @media (max-width: 768px) {
          .tool-card { padding: 20px 18px; }
        }
      `}</style>
    </div>
  );
}

const S = {
  page: {
    minHeight: '100vh',
    background: '#f8fafc',
    fontFamily: "'Inter', 'DM Sans', sans-serif",
    color: '#0f172a',
  },

  /* Hero */
  hero: {
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f172a 100%)',
    padding: '90px 24px 70px',
    textAlign: 'center',
  },
  heroInner: { maxWidth: 720, margin: '0 auto' },
  badge: {
    display: 'inline-block',
    background: 'rgba(37,99,235,0.2)',
    color: '#93c5fd',
    border: '1px solid rgba(37,99,235,0.35)',
    borderRadius: 100,
    padding: '5px 18px',
    fontSize: '0.72rem',
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.4rem)',
    fontWeight: 800,
    color: '#f8fafc',
    lineHeight: 1.15,
    marginBottom: 20,
    letterSpacing: '-0.5px',
  },
  heroAccent: { color: '#60a5fa' },
  heroSub: {
    color: '#94a3b8',
    fontSize: '1.05rem',
    lineHeight: 1.7,
    maxWidth: 520,
    margin: '0 auto 36px',
  },
  heroBtns: {
    display: 'flex',
    gap: 14,
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: 56,
  },
  btnPrimary: {
    background: '#2563eb',
    color: '#fff',
    padding: '13px 30px',
    borderRadius: 10,
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '0.93rem',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-block',
  },
  btnOutline: {
    background: 'transparent',
    color: '#94a3b8',
    padding: '13px 28px',
    borderRadius: 10,
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.93rem',
    border: '1px solid rgba(255,255,255,0.12)',
  },

  /* Stats */
  statsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: 40,
    flexWrap: 'wrap',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    paddingTop: 40,
  },
  statBox: { textAlign: 'center' },
  statVal: {
    fontSize: '2rem',
    fontWeight: 800,
    color: '#60a5fa',
    lineHeight: 1,
    marginBottom: 6,
  },
  statLabel: {
    color: '#64748b',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  /* Ad */
  adSlot: {
    background: '#f1f5f9',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
    minHeight: 90,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adText: {
    color: '#cbd5e1',
    fontSize: '0.7rem',
    fontWeight: 600,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  /* Tools Section */
  toolsSection: {
    background: '#f8fafc',
    padding: '72px 24px',
  },
  sectionInner: {
    maxWidth: 1100,
    margin: '0 auto',
    textAlign: 'center',
  },
  sectionTag: {
    display: 'inline-block',
    background: '#eff6ff',
    color: '#2563eb',
    border: '1px solid #bfdbfe',
    borderRadius: 100,
    padding: '4px 14px',
    fontSize: '0.72rem',
    fontWeight: 700,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
    fontWeight: 800,
    color: '#0f172a',
    marginBottom: 12,
    letterSpacing: '-0.3px',
  },
  sectionSub: {
    color: '#64748b',
    fontSize: '0.95rem',
    maxWidth: 460,
    margin: '0 auto 48px',
    lineHeight: 1.65,
  },

  /* Grid */
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: 20,
    textAlign: 'left',
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  cardTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: '0.85rem',
    color: '#64748b',
    lineHeight: 1.6,
    marginBottom: 18,
  },
  useToolLink: {
    color: '#2563eb',
    fontWeight: 700,
    fontSize: '0.85rem',
    display: 'inline-flex',
    alignItems: 'center',
  },

  /* How It Works */
  howSection: {
    background: '#fff',
    padding: '72px 24px',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
  },
  stepsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 24,
    marginTop: 8,
    textAlign: 'left',
  },
  stepCard: {
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 14,
    padding: '28px 24px',
  },
  stepNum: {
    fontSize: '2.4rem',
    fontWeight: 800,
    color: '#bfdbfe',
    lineHeight: 1,
    marginBottom: 14,
    fontFamily: 'Georgia, serif',
  },
  stepTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#0f172a',
    marginBottom: 8,
  },
  stepDesc: {
    fontSize: '0.85rem',
    color: '#64748b',
    lineHeight: 1.6,
  },

  /* Privacy Banner */
  privacyBanner: {
    background: 'linear-gradient(135deg, #1e3a8a, #1e40af)',
    padding: '72px 24px',
    textAlign: 'center',
  },
  privacyInner: { maxWidth: 600, margin: '0 auto' },
  privacyTitle: {
    fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
    fontWeight: 800,
    color: '#f8fafc',
    marginBottom: 14,
  },
  privacySub: {
    color: '#bfdbfe',
    fontSize: '0.95rem',
    lineHeight: 1.7,
    marginBottom: 32,
  },

};