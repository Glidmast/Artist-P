import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <p className="footer-brand">Artanumis</p>
          <p className="footer-note">Where culture meets curation · Gainesville, Florida</p>
          <a className="footer-email" href="mailto:reachartanumis@outlook.com">
            reachartanumis@outlook.com
          </a>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/gallery">Gallery</Link>
          <Link to="/events">Events</Link>
          <Link to="/partners">Partners</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy-policy">Privacy Notice</Link>
        </nav>
      </div>
    </footer>
  )
}
