import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>Artist P is a studio preview site. Content and legal text are draft placeholders.</p>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/partners">Partners</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/smart-chalk">Smart Chalk</Link>
        </nav>
      </div>
    </footer>
  )
}
