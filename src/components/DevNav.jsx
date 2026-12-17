import { NavLink, useLocation } from 'react-router-dom'

// The developer's own pages get a second bar (the studio's bar no longer lists them).
const DEV = ['/developer', '/about', '/projects', '/contact']

const linkStyle = ({ isActive }) => ({
  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
  textDecoration: 'none',
  fontSize: '0.88rem',
})

export default function DevNav() {
  const { pathname } = useLocation()
  if (!DEV.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null
  return (
    <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '10px 24px', display: 'flex', flexWrap: 'wrap', gap: '6px 20px', alignItems: 'center' }}>
        <NavLink to="/developer" end style={({ isActive }) => ({ ...linkStyle({ isActive }), color: isActive ? 'var(--accent)' : 'var(--text-heading)', fontWeight: 600 })}>Spencer Kittle, developer</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
        <NavLink to="/projects" style={linkStyle}>Projects</NavLink>
        <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
      </div>
    </div>
  )
}
