import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { FiLock, FiZap, FiUserX } from 'react-icons/fi'

const tools = [
  { path: '/compress-image',  title: 'Compress Image'   },
  { path: '/merge-images',    title: 'Merge Images'     },
  { path: '/jpg-to-pdf',      title: 'JPG to PDF'       },
  { path: '/qr-generator',    title: 'QR Generator'     },
  { path: '/word-counter',    title: 'Word Counter'     },
  { path: '/compress-video',  title: 'Compress Video'   },
  { path: '/transcribe-audio',title: 'Transcribe Audio' },
]

const pages = [
  { to: '/',               label: 'Home'        },
  { to: '/about',          label: 'About'       },
  { to: '/compress-image', label: 'Image Tools' },
  { to: '/jpg-to-pdf',     label: 'PDF Tools'   },
  { to: '/qr-generator',   label: 'QR Tools'    },
]

const whyUs = [
  '✔ No file uploads',
  '✔ Works offline',
  '✔ No watermarks',
  '✔ Unlimited use',
  '✔ All devices',
]

export default function Footer() {
  const [isMobile, setMobile] = useState(window.innerWidth < 768)
  const [isTablet, setTablet] = useState(window.innerWidth < 1024)

  useEffect(() => {
    const fn = () => {
      setMobile(window.innerWidth < 768)
      setTablet(window.innerWidth < 1024)
    }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  const gridCols = isMobile ? '1fr' : isTablet ? '1fr 1fr' : '2fr 1fr 1fr 1fr'

  return (
    <>
      {/* AD SLOT */}
      <div style={S.adWrapper}>
        <p style={S.adLabel}>Advertisement</p>
        {/*
          <ins className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-XXXXXXXX"
            data-ad-slot="XXXXXXXXX"
            data-ad-format="auto"
            data-full-width-responsive="true" />
        */}
        <div style={S.adPlaceholder}>Ad Space (728×90)</div>
      </div>

      <footer style={S.footer}>
        <div style={S.footerInner}>

          {/* TOP GRID */}
          <div style={{ ...S.footerTop, gridTemplateColumns: gridCols }}>

            {/* Brand */}
            <div style={S.brandCol}>
              <div style={S.footerLogo}>
                <span style={{ color: '#2563eb' }}>PDF</span>
                <span style={{ color: '#60a5fa' }}>Tools</span>
                <span style={{ color: '#f0f0ff' }}>Free</span>
              </div>
              <p style={S.footerTagline}>
                Free browser-based tools.<br />
                No server. No database. No nonsense.
              </p>
              <div style={S.trustBadges}>
                <span style={S.badge}>
                  <FiLock size={11} style={{ marginRight: 5, verticalAlign: 'middle' }} />
                  Private
                </span>
                <span style={S.badge}>
                  <FiZap size={11} style={{ marginRight: 5, verticalAlign: 'middle' }} />
                  Free
                </span>
                <span style={S.badge}>
                  <FiUserX size={11} style={{ marginRight: 5, verticalAlign: 'middle' }} />
                  No Signup
                </span>
              </div>
            </div>

            {/* Tools */}
            <div style={S.footerLinks}>
              <p style={S.footerLinkHead}>Tools</p>
              {tools.map(t => (
                <Link
                  key={t.path}
                  to={t.path}
                  style={S.footerLink}
                  onMouseEnter={e => e.target.style.color = '#60a5fa'}
                  onMouseLeave={e => e.target.style.color = '#475569'}
                >
                  {t.title}
                </Link>
              ))}
            </div>

            {/* Pages */}
            <div style={S.footerLinks}>
              <p style={S.footerLinkHead}>Pages</p>
              {pages.map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  style={S.footerLink}
                  onMouseEnter={e => e.target.style.color = '#60a5fa'}
                  onMouseLeave={e => e.target.style.color = '#475569'}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Why Us */}
            <div style={S.footerLinks}>
              <p style={S.footerLinkHead}>Why Us</p>
              {whyUs.map(item => (
                <span key={item} style={S.whyItem}>{item}</span>
              ))}
            </div>

          </div>

          {/* DIVIDER */}
          <div style={S.divider} />

          {/* BOTTOM */}
          <div style={{
            ...S.footerBottom,
            flexDirection: isMobile ? 'column' : 'row',
            textAlign: isMobile ? 'center' : 'left',
          }}>
            <p style={S.footerCopy}>
              © {new Date().getFullYear()} PDFToolsFree — All tools free forever.
            </p>
            <div style={S.bottomLinks}>
              <Link to="/about" style={S.bottomLink}>About</Link>
              <span style={S.dot}>·</span>
              <Link to="/" style={S.bottomLink}>Home</Link>
              <span style={S.dot}>·</span>
              <span style={S.bottomLink}>Privacy Friendly</span>
            </div>
          </div>

        </div>
      </footer>
    </>
  )
}

const S = {
  adWrapper: {
    background: '#f1f5f9',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
    padding: '12px 24px',
    textAlign: 'center',
  },
  adLabel: {
    color: '#cbd5e1',
    fontSize: '0.65rem',
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: 'uppercase',
    margin: '0 0 8px 0',
  },
  adPlaceholder: {
    background: '#e2e8f0',
    color: '#94a3b8',
    fontSize: '0.78rem',
    fontWeight: 600,
    borderRadius: 8,
    padding: '18px',
    maxWidth: 728,
    margin: '0 auto',
  },
  footer: {
    background: '#0f172a',
    padding: '52px 24px 28px',
    borderTop: '1px solid #1e293b',
    fontFamily: "'Inter', 'DM Sans', sans-serif",
  },
  footerInner: {
    maxWidth: 1100,
    margin: '0 auto',
  },
  footerTop: {
    display: 'grid',
    gap: 32,
    marginBottom: 40,
  },
  brandCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  footerLogo: {
    fontSize: '1.5rem',
    fontWeight: 800,
    letterSpacing: '-0.3px',
    marginBottom: 12,
  },
  footerTagline: {
    color: '#475569',
    fontSize: '0.83rem',
    lineHeight: 1.65,
    marginBottom: 18,
  },
  trustBadges: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  badge: {
    background: '#1e293b',
    color: '#64748b',
    border: '1px solid #334155',
    borderRadius: 6,
    padding: '4px 10px',
    fontSize: '0.72rem',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
  },
  footerLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  footerLinkHead: {
    color: '#f8fafc',
    fontWeight: 700,
    fontSize: '0.78rem',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    margin: '0 0 4px 0',
  },
  footerLink: {
    color: '#475569',
    textDecoration: 'none',
    fontSize: '0.83rem',
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  whyItem: {
    color: '#475569',
    fontSize: '0.83rem',
    fontWeight: 500,
  },
  divider: {
    borderTop: '1px solid #1e293b',
    marginBottom: 24,
  },
  footerBottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  footerCopy: {
    color: '#334155',
    fontSize: '0.78rem',
    margin: 0,
  },
  bottomLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  bottomLink: {
    color: '#334155',
    textDecoration: 'none',
    fontSize: '0.75rem',
    fontWeight: 500,
  },
  dot: {
    color: '#1e293b',
    fontSize: '0.75rem',
  },
}