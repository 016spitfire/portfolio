import GameCard from '../components/GameCard.jsx'
import { games } from '../data/games.js'

export default function Games() {
  return (
    <div>
      <h1 className="display" style={{ marginBottom: 8 }}>The games</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>Every game is free to play, with optional ads and purchases. No game ever needs them.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {games.map((g) => <GameCard key={g.id} game={g} />)}
      </div>
    </div>
  )
}
