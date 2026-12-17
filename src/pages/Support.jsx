import { games, STUDIO_EMAIL } from '../data/games.js'

// Help for players: each game's support page, the privacy policy, and how to delete your data.
export default function Support() {
  return (
    <div style={{ maxWidth: 680 }}>
      <h1 className="display" style={{ marginBottom: 12 }}>Support</h1>
      <p style={{ lineHeight: 1.8, marginBottom: 28 }}>
        Something not working, or a question about a purchase? Email <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a> with your phone model and what happened. We read everything and usually answer within a few days.
      </p>
      <h2 className="display" style={{ marginBottom: 12 }}>Each game</h2>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {games.map((g) => (
          <li key={g.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={g.icon} alt="" width={40} height={40} style={{ borderRadius: 10, border: '2px solid var(--ink)' }} />
            <a href={g.support}>{g.name}: help and questions</a>
          </li>
        ))}
      </ul>
      <h2 className="display" style={{ marginBottom: 12 }}>Privacy</h2>
      <p style={{ lineHeight: 1.8 }}>
        One <a href="/privacy/waywright.html">privacy policy</a> covers every Tinkerer Games game. To delete your data, see <a href="/privacy/waywright-delete-data.html">deleting your data</a>.
      </p>
    </div>
  )
}
