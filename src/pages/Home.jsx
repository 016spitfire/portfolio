import { Link } from 'react-router-dom'
import GameCard from '../components/GameCard.jsx'
import HeroScene from '../components/art/HeroScene.jsx'
import { Divider } from '../components/art/parts.jsx'
import { games } from '../data/games.js'
import { loadPosts } from '../lib/parseFrontmatter.js'

// The studio's front page: who we are, the games, the latest from the blog.
const posts = loadPosts().slice(0, 3)

const labelStyle = {
  fontSize: '0.72rem',
  fontWeight: 600,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'var(--text-muted)',
  marginBottom: 16,
}

export default function Home() {
  return (
    <div>
      {/* The valley: art made for the site */}
      <div style={{ marginBottom: 28 }}><HeroScene /></div>

      {/* The studio */}
      <section style={{ display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
        <img src="/tinkerer-mark.svg" alt="Tinkerer Games" width={140} height={140} style={{ filter: 'drop-shadow(0 6px 0 rgba(0,0,0,0.35))' }} />
        <div style={{ flex: 1, minWidth: 260 }}>
          <h1 className="display" style={{ fontSize: '3rem', marginBottom: 10 }}>Tinkerer Games</h1>
          <p style={{ fontSize: '1.15rem', lineHeight: 1.7 }}>
            Hand-drawn puzzle and idle games, all set in Miranor: a world of rivers, guilds and old magic. Small games made with care, for a quiet evening or five minutes on the bus.
          </p>
        </div>
      </section>

      <Divider />

      {/* The games */}
      <section style={{ marginBottom: 48 }}>
        <p style={labelStyle}>The games</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {games.map((g) => <GameCard key={g.id} game={g} />)}
        </div>
      </section>

      <Divider />

      {/* The blog */}
      {posts.length > 0 && (
        <section>
          <p style={labelStyle}>From the blog</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {posts.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} style={{ display: 'block', padding: '16px 20px', background: 'var(--bg-card)', border: '2px solid var(--border)', borderRadius: 12, textDecoration: 'none' }}>
                <span className="display" style={{ display: 'block', color: 'var(--text-heading)', fontSize: '1.2rem' }}>{p.title}</span>
                {p.excerpt && <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>{p.excerpt}</span>}
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 16 }}><Link to="/blog">All posts →</Link></p>
        </section>
      )}
    </div>
  )
}
