import { NavLink } from 'react-router-dom'

// The studio's bar: the mark and name, then Games, Blog, Support. The developer's own
// pages (about, projects, contact) sit behind the footer's quiet link (castle-games
// STUDIO_BACKLOG: the site becomes Tinkerer Games').
const navStyle = {
  borderBottom: '2px solid var(--border)',
  background: 'rgba(26, 18, 20, 0.92)',
  backdropFilter: 'blur(6px)',
  position: 'sticky',
  top: 0,
  zIndex: 10,
}

const innerStyle = {
  maxWidth: 880,
  margin: '0 auto',
  padding: '0 24px',
  height: 64,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
}

const brandStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  color: 'var(--text-heading)',
  textDecoration: 'none',
  fontFamily: 'var(--display)',
  fontSize: '1.35rem',
  whiteSpace: 'nowrap',
}

const linkStyle = ({ isActive }) => ({
  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
  textDecoration: 'none',
  fontSize: '0.95rem',
  fontWeight: 500,
  transition: 'color 0.15s',
})

export default function Nav() {
  return (
    <nav style={navStyle}>
      <div style={innerStyle}>
        <NavLink to="/" style={brandStyle}>
          <img src="/tinkerer-mark.svg" alt="" width={38} height={38} />
          <span className="nav-brand-name">Tinkerer Games</span>
        </NavLink>
        <div className="nav-links" style={{ display: 'flex', gap: 20 }}>
          <NavLink to="/games" style={linkStyle}>Games</NavLink>
          <NavLink to="/blog" style={linkStyle}>Blog</NavLink>
          <NavLink to="/support" style={linkStyle}>Support</NavLink>
        </div>
      </div>
    </nav>
  )
}
