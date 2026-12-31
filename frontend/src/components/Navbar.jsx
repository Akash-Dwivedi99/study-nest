import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Rooms', to: '/rooms' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Login', to: '/login' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>StudyNest</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {navigationLinks.map((navigationLink) => (
            <NavLink
              key={navigationLink.to}
              to={navigationLink.to}
              end={navigationLink.to === '/'}
              className={({ isActive }) => isActive ? 'nav-link nav-link-active' : 'nav-link'}
              onClick={() => setMenuOpen(false)}
            >
              {navigationLink.label}
            </NavLink>
          ))}
        </div>
        <Link className="profile-button" to="/login" aria-label="Open your profile">
          <span aria-hidden="true">☺</span>
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
