import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="brand footer-brand" to="/">
          <img src={logo} alt="" className="brand-logo" />
            <span>StudyNest</span>
        </Link>

        <p>Your cozy space to study, focus, and grow together.</p>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/rooms">Study Rooms</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </nav>

        <div className="social-links" aria-label="Social links">
          <a href="https://instagram.com" aria-label="Instagram">IG</a>
          <a href="https://discord.com" aria-label="Discord">DC</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2025 StudyNest. Buddy. Focus. Flourish.</span>
      </div>
    </footer>
  )
}

export default Footer