import GameScene from './art/GameScene.jsx'

// One game: a painted scene of it (made for the site), its icon, name, line, and where to get it.
export default function GameCard({ game }) {
  return (
    <div className="game-card-wrap">
      <GameScene id={game.id} />
    <div className="game-card">
      <img className="icon" src={game.icon} alt={`${game.name} icon`} />
      <div>
        <h3>{game.name}</h3>
        <p className="sub">{game.sub}</p>
        <p style={{ lineHeight: 1.6 }}>{game.tagline}</p>
        <div className="links">
          {game.ios && <a className="btn-wood" href={game.ios} target="_blank" rel="noreferrer">App Store</a>}
          {game.android && <a className="btn-wood" href={game.android} target="_blank" rel="noreferrer">Google Play</a>}
          <a className="btn-plain" href={game.support}>Help & support</a>
        </div>
        <p className="status">{game.status}</p>
      </div>
    </div>
    </div>
  )
}
