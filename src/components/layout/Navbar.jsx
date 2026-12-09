import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { FiFileText } from 'react-icons/fi'

const navLinks = [
  { to: '/',        label: 'Tools'   },
  { to: '/about',   label: 'About'   },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [isMobile, setMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const fn = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  return (
    <header style={S.header}>
      <div style={S.inner}>

        {/* LOGO */}
        <Link to="/" style={S.logoLink}>
          <div style={S.logoIcon}>
            <FiFileText size={18} color="#fff" />
          </div>
          <span style={S.logoText}>
            <span style={{ color: '#3b82f6' }}>PDF</span>
            <span style={{ color: '#60a5fa' }}>Tools</span>
            <span style={{ color: '#f1f5f9' }}>Free</span>
          </span>
        </Link>

        {/* DESKTOP NAV */}
        {!isMobile && (
          <nav style={S.desktopNav}>
            {navLinks.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                style={({ isActive }) => ({
                  ...S.navLink,
                  color:      isActive ? '#f1f5f9' : '#64748b',
                  background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                })}
              >
                {l.label}
              </NavLink>
            ))}
            <span style={S.divider} />
            <Link to="/" style={S.ctaBtn}>Try Free →</Link>
          </nav>
        )}

        {/* HAMBURGER */}
        {isMobile && (
          <button style={S.hamburger} onClick={() => setOpen(!open)}>
            {open
              ? <HiX size={22} color="#94a3b8" />
              : <HiMenu size={22} color="#94a3b8" />
            }
          </button>
        )}
      </div>

      {/* MOBILE MENU */}
      {isMobile && open && (
        <nav style={S.mobileMenu}>
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                ...S.mobileLink,
                color:      isActive ? '#f1f5f9' : '#64748b',
                background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
              })}
            >
              {l.label}
            </NavLink>
          ))}
          <div style={S.mobileDivider} />
          <Link to="/" onClick={() => setOpen(false)} style={S.mobileCtaBtn}>
            Try Free →
          </Link>
        </nav>
      )}
    </header>
  )
}

const S = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: '#0f172a',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    boxShadow: '0 1px 24px rgba(0,0,0,0.35)',
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 24px',
    height: 62,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
    flexShrink: 0,
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 10px rgba(37,99,235,0.35)',
    flexShrink: 0,
  },
  logoText: {
    fontSize: '1.05rem',
    fontWeight: 700,
    letterSpacing: '-0.3px',
    fontFamily: "'Inter', sans-serif",
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },
  navLink: {
    padding: '7px 14px',
    borderRadius: 8,
    fontSize: '0.875rem',
    fontWeight: 500,
    textDecoration: 'none',
    transition: 'background 0.15s, color 0.15s',
    whiteSpace: 'nowrap',
  },
  divider: {
    width: 1,
    height: 20,
    background: 'rgba(255,255,255,0.1)',
    margin: '0 10px',
    display: 'inline-block',
    flexShrink: 0,
  },
  ctaBtn: {
    background: '#2563eb',
    color: '#fff',
    borderRadius: 8,
    padding: '8px 18px',
    fontSize: '0.85rem',
    fontWeight: 700,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxShadow: '0 2px 10px rgba(37,99,235,0.3)',
  },
  hamburger: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 6,
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileMenu: {
    background: '#0f172a',
    borderTop: '1px solid rgba(255,255,255,0.07)',
    padding: '10px 16px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  mobileLink: {
    padding: '10px 14px',
    borderRadius: 8,
    fontSize: '0.9rem',
    fontWeight: 500,
    textDecoration: 'none',
  },
  mobileDivider: {
    height: 1,
    background: 'rgba(255,255,255,0.07)',
    margin: '8px 0',
  },
  mobileCtaBtn: {
    background: '#2563eb',
    color: '#fff',
    borderRadius: 8,
    padding: '11px 16px',
    fontSize: '0.88rem',
    fontWeight: 700,
    textDecoration: 'none',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(37,99,235,0.3)',
  },
}