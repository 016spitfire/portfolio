import { Link } from 'react-router-dom'
import { STUDIO_EMAIL } from '../data/games.js'
import { TownAtNight } from './art/parts.jsx'

// The footer: the studio's contact and policies, and the quiet way to the developer's own work.
export default function Footer() {
  return (
    <footer style={{ marginTop: 24 }}>
      <div style={{ borderBottom: '2px solid var(--border)' }}><TownAtNight /></div>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '24px', display: 'flex', flexWrap: 'wrap', gap: '8px 20px', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <span>© {new Date().getFullYear()} Tinkerer Games · <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a> · <a href="/privacy/waywright.html">Privacy</a></span>
        <Link to="/developer" style={{ color: 'var(--text-muted)' }}>More work by the developer →</Link>
      </div>
    </footer>
  )
}
