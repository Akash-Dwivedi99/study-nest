import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark" aria-hidden="true">✳</span><span>StudyNest</span>
        </Link>
        <p>A softer place to get things done.</p>
        <div className="social-links" aria-label="Social links">
          <a href="https://www.instagram.com/dwivedi_sahab_/" aria-label="Instagram">ig</a>
          <a href="https://tiktok.com" aria-label="TikTok">tk</a>
          <a href="https://discord.com" aria-label="Discord">dc</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 StudyNest. Made for the in-between hours.</span>
        <div className="footer-links"><Link to="/rooms">Find a room</Link><Link to="/dashboard">Your space</Link><Link to="/login">Say hello</Link></div>
      </div>
    </footer>
  )
}

export default Footer
