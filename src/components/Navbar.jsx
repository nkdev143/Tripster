import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

const linkPaths = ['/', '/destinations', '/packages', '/hotels', '/flights', '/gallery', '/blog', '/contact']
const langLabels = { en: 'EN', es: 'ES', ur: 'UR' }

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const { items } = useWishlist()
  const { lang, setLang, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const navKeys = ['home', 'destinations', 'packages', 'hotels', 'flights', 'gallery', 'blog', 'contact']
  const links = linkPaths.map((to, i) => ({ to, label: t.nav[navKeys[i]] }))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo size={36} light={!scrolled && !open} />
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Choose language"
            title="Choose language"
          >
            {Object.entries(langLabels).map(([code, label]) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark / light mode">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist" title="Wishlist">
            ♥ {items.length > 0 && <span className="badge">{items.length}</span>}
          </Link>
          <Link to="/dashboard" className="btn btn-sm btn-outline nav-dashboard">
            {user ? user.name : 'Login'}
          </Link>
          <button className="hamburger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 18px 0;
          transition: all .3s ease;
          background: transparent;
        }
        .navbar.scrolled {
          background: var(--surface);
          padding: 12px 0;
          box-shadow: 0 4px 20px rgba(14,59,54,0.08);
        }
        .navbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .nav-links { display: flex; align-items: center; gap: 26px; }
        .nav-link {
          font-size: 14.5px; font-weight: 600;
          color: ${'inherit'};
          color: var(--nav-text, #fff);
          opacity: .88;
          position: relative;
          padding: 4px 0;
        }
        .navbar.scrolled .nav-link { color: var(--text); }
        .navbar:not(.scrolled) .nav-link { color: #fff; }
        .nav-link.active { opacity: 1; }
        .nav-link.active::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: -6px; height: 2px;
          background: var(--coral-500); border-radius: 2px;
        }
        .navbar-actions { display: flex; align-items: center; gap: 10px; }
        .icon-btn {
          position: relative;
          width: 38px; height: 38px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.25);
          color: #fff; font-size: 15px;
        }
        .navbar.scrolled .icon-btn { background: var(--bg-alt); border-color: var(--line); color: var(--text); }
        .lang-select {
          height: 38px; padding: 0 10px; border-radius: 999px;
          background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25);
          color: #fff; font-size: 12.5px; font-weight: 700; cursor: pointer;
        }
        .navbar.scrolled .lang-select { background: var(--bg-alt); border-color: var(--line); color: var(--text); }
        .badge {
          position: absolute; top: -4px; right: -4px;
          background: var(--coral-500); color: #fff;
          font-size: 10px; font-weight: 700;
          width: 16px; height: 16px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .nav-dashboard { border-color: rgba(255,255,255,0.4); color: #fff; }
        .navbar.scrolled .nav-dashboard { border-color: var(--line); color: var(--text); }
        .hamburger { display: none; flex-direction: column; gap: 4px; background: none; border: none; padding: 6px; }
        .hamburger span { width: 22px; height: 2px; background: currentColor; color: var(--text); }
        .navbar:not(.scrolled) .hamburger span { background: #fff; }

        @media (max-width: 980px) {
          .nav-links {
            position: fixed; top: 68px; left: 0; right: 0; bottom: 0;
            background: var(--surface);
            flex-direction: column; align-items: flex-start; gap: 4px;
            padding: 20px 24px; transform: translateX(100%);
            transition: transform .3s ease;
          }
          .nav-links.open { transform: translateX(0); }
          .nav-links .nav-link { color: var(--text) !important; width: 100%; padding: 12px 0; border-bottom: 1px solid var(--line); }
          .hamburger { display: flex; }
          .nav-dashboard { display: none; }
        }
      `}</style>
    </header>
  )
}
