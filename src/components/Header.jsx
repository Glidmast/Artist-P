import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Artists', path: '/artists' },
  { label: 'About', path: '/about' },
  { label: 'Partners', path: '/partners' },
  { label: 'Contact', path: '/contact' },
]

export default function Header() {
  return (
    <header
      style={{
        padding: '1rem 2rem',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(14,13,12,0.78)',
        position: 'sticky',
        top: 0,
        backdropFilter: 'blur(14px)',
        zIndex: 20,
      }}
    >
      <div
        style={{
          width: 'min(1120px, calc(100% - 2rem))',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <span
            style={{
              color: '#e2c998',
              fontWeight: 700,
              letterSpacing: '0.04em',
              fontSize: '1.35rem',
            }}
          >
            Artanumis
          </span>
          <span
            style={{
              color: '#c8bfae',
              fontSize: '0.78rem',
            }}
          >
            where culture meets curation
          </span>
        </Link>

        <nav aria-label="Main navigation" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                color: isActive ? '#f5f1e8' : '#c8bfae',
                textDecoration: 'none',
                fontSize: '0.95rem',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
