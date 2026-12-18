// The home page's hero: a Miranor valley at dawn, drawn for the site (not a screenshot).
// The studio's games live in it: a winding river with millrace tiles (Waywright), the guildhall
// on the rise with its banners (Guildhall), a market's striped awnings (Busybodies), and the
// Tinkerer's own workshop in front, smoke from the chimney and the wrench-and-brush sign.
// Cel-shaded, heavy ink, light from the upper left, like the games.
import { INK, Tree, Shadow } from './parts.jsx'

const W = 1200, H = 440

export default function HeroScene() {
  const awnings = [0, 1, 2]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="A Miranor valley at dawn: a river, the guildhall, a market and the Tinkerer's workshop" style={{ display: 'block', borderRadius: 14, border: `3px solid ${INK}` }}>
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FA6CF" />
          <stop offset="0.55" stopColor="#F2C98A" />
          <stop offset="1" stopColor="#F6E3B8" />
        </linearGradient>
        <radialGradient id="heroSun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFF4C8" stopOpacity="1" />
          <stop offset="1" stopColor="#FFD27A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="heroRiver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8EC3DE" />
          <stop offset="1" stopColor="#4F86A3" />
        </linearGradient>
      </defs>
      {/* sky and sun */}
      <rect width={W} height={H} fill="url(#heroSky)" />
      <circle cx="860" cy="150" r="120" fill="url(#heroSun)" />
      <circle cx="860" cy="150" r="38" fill="#FFE9A8" stroke={INK} strokeWidth="2" />
      {[[180, 70, 1], [520, 52, 0.8], [1040, 90, 0.9]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-60 10 q4 -22 26 -18 q8 -20 32 -10 q18 -14 34 6 q22 -4 26 18 z" fill="#FFF7E6" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M-56 8 h110" stroke="#E6D7BC" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      {/* distant mountains, pale with haze */}
      <path d={`M0 210 L90 150 L150 175 L240 120 L330 168 L420 140 L520 176 L640 128 L760 170 L880 136 L980 172 L1090 132 L${W} 168 V240 H0 Z`} fill="#C9D3CF" stroke="#8C9A94" strokeWidth="1.5" opacity="0.8" />
      {[[240, 120], [640, 128], [1090, 132]].map(([x, y]) => <path key={x} d={`M${x - 16} ${y + 12} L${x} ${y} L${x + 14} ${y + 10} L${x + 6} ${y + 8} L${x} ${y + 14} Z`} fill="#F4F6F4" opacity="0.9" />)}
      {/* far hills, blue with distance */}
      <path d={`M0 230 Q160 160 330 205 Q500 150 700 200 Q900 160 1060 195 Q1140 180 ${W} 190 V${H} H0 Z`} fill="#A9BFA2" stroke={INK} strokeWidth="2" opacity="0.85" />
      {/* the guildhall on the rise */}
      <path d={`M380 260 Q520 175 700 245 Z`} fill="#8DB25E" />
      <path d={`M0 300 Q220 230 420 262 Q620 210 820 262 Q1000 232 ${W} 268 V${H} H0 Z`} fill="#8DB25E" stroke={INK} strokeWidth="2.5" />
      <path d={`M240 248 Q340 252 420 262 Q520 240 600 232 Q520 262 430 282 Q330 276 240 248 Z M840 260 Q960 238 ${W} 268 V292 Q1000 270 840 260 Z`} fill="#6E9A47" opacity="0.55" />
      <path d="M60 282 Q180 246 300 246" stroke="#B5D58A" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" />
      <g transform="translate(560 168)">
        <Shadow cx={10} cy={78} rx={92} />
        <path d="M-70 76 V10 H70 V76 Z" fill="#D8C7A0" stroke={INK} strokeWidth="3" />
        <path d="M30 12 H70 V76 H30 Z" fill="#000" opacity="0.15" />
        <path d="M-82 12 L0 -46 L82 12 Z" fill="#B4553E" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 -46 L82 12 L42 12 Z" fill="#000" opacity="0.18" />
        {[-30, -14, 2].map((y) => <path key={y} d={`M${-60 + (y + 30) * -0.3} ${y} L${60 - (y + 30) * -0.3} ${y}`} stroke="#8E3A2A" strokeWidth="1.6" opacity="0.7" transform={`translate(0 ${y * 0.1})`} />)}
        <path d="M-76 8 L-2 -42" stroke="#E07A5E" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <path d="M-14 76 V44 Q0 30 14 44 V76 Z" fill="#6B4426" stroke={INK} strokeWidth="2.4" />
        {[-48, 32].map((x) => <rect key={x} x={x} y="26" width="16" height="18" rx="3" fill="#FFD66B" stroke={INK} strokeWidth="2" />)}
        {/* guild banners */}
        {[['#2E5E8C', -100], ['#4F7A34', -86], ['#8A6A2E', 86], ['#7A2E2A', 100]].map(([c, x]) => (
          <g key={x}>
            <path d={`M${x} -10 V64`} stroke={INK} strokeWidth="2.4" />
            <path d={`M${x} -8 h${x < 0 ? -14 : 14} v26 l${x < 0 ? 7 : -7} -6 l${x < 0 ? 7 : -7} 6 z`} fill={c} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        ))}
        <path d="M0 -46 V-66" stroke={INK} strokeWidth="2.4" />
        <path d="M0 -66 L20 -60 L0 -54 Z" fill="#E8B64A" stroke={INK} strokeWidth="1.8" />
      </g>
      {/* the river, winding down from the hills, with millrace channel tiles */}
      <path d={`M300 262 C260 300 340 320 290 350 C240 380 150 380 120 ${H}`} stroke={INK} strokeWidth="46" fill="none" strokeLinecap="round" />
      <path d={`M300 262 C260 300 340 320 290 350 C240 380 150 380 120 ${H}`} stroke="url(#heroRiver)" strokeWidth="38" fill="none" strokeLinecap="round" />
      <path d={`M296 270 C266 300 330 318 286 346`} stroke="#D7ECF4" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />
      {[[338, 318], [372, 300]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x="-18" y="-18" width="36" height="36" rx="5" fill="#E9DDB8" stroke={INK} strokeWidth="2.4" />
          <path d={i ? 'M-18 0 H18' : 'M-18 0 Q0 0 0 18'} stroke="#4F86A3" strokeWidth="9" fill="none" />
        </g>
      ))}
      {/* a mill on the river */}
      <g transform="translate(200 330)">
        <circle cx="-20" cy="10" r="28" fill="#8A5A30" stroke={INK} strokeWidth="2.6" />
        {[0, 45, 90, 135].map((a) => <path key={a} d="M-48 10 H8" transform={`rotate(${a} -20 10)`} stroke="#5E3E22" strokeWidth="4" />)}
        <path d="M-6 -30 H54 V30 H-6 Z" fill="#D8C7A0" stroke={INK} strokeWidth="2.6" />
        <path d="M-14 -28 L24 -62 L62 -28 Z" fill="#9E4632" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="16" y="-8" width="14" height="16" rx="2" fill="#FFD66B" stroke={INK} strokeWidth="2" />
      </g>
      {/* the market: striped awnings and crates */}
      <g transform="translate(790 300)">
        {awnings.map((i) => (
          <g key={i} transform={`translate(${i * 92} ${i % 2 ? 10 : 0})`}>
            <Shadow cx={30} cy={62} rx={44} />
            <path d="M-6 62 V14 M66 62 V14" stroke={INK} strokeWidth="3" />
            <rect x="0" y="40" width="60" height="22" fill="#A8713F" stroke={INK} strokeWidth="2.4" />
            {[0, 1, 2, 3, 4].map((s) => (
              <path key={s} d={`M${-10 + s * 16} 0 h16 v20 q-8 8 -16 0 z`} fill={s % 2 ? '#FBF1D8' : ['#B23A2E', '#2E5E8C', '#4F7A34'][i]} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            ))}
            <circle cx="20" cy="38" r="6" fill="#E8B64A" stroke={INK} strokeWidth="1.6" />
            <circle cx="36" cy="36" r="5" fill="#E8B64A" stroke={INK} strokeWidth="1.6" />
          </g>
        ))}
      </g>
      {/* trees along the valley */}
      {[[60, 300, 1.1], [470, 318, 0.9], [720, 300, 1], [1150, 300, 1.1], [1080, 340, 0.8]].map(([x, y, s], i) => <Tree key={i} x={x} y={y} s={s} />)}
      {/* the near meadow and the Tinkerer's workshop */}
      <path d={`M0 ${H} V380 Q300 350 620 372 Q900 392 ${W} 360 V${H} Z`} fill="#6E9A47" stroke={INK} strokeWidth="2.5" />
      {/* the footpath from the workshop to the market */}
      <path d="M560 424 C640 404 700 410 760 396 C820 382 880 392 960 372" stroke="#C9AF78" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M560 424 C640 404 700 410 760 396 C820 382 880 392 960 372" stroke="#E4D3A6" strokeWidth="8" fill="none" strokeLinecap="round" />
      {/* grass tufts and wildflowers across the near meadow */}
      {Array.from({ length: 34 }, (_, i) => {
        const x = 20 + ((i * 97) % 1160), y = 398 + ((i * 53) % 36)
        return i % 3 ? (
          <path key={`g${i}`} d={`M${x} ${y} l-3 -9 M${x} ${y} l0 -11 M${x} ${y} l3 -9`} stroke="#4F7A34" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <g key={`f${i}`}>
            <circle cx={x} cy={y - 4} r="3.6" fill={['#FFFFFF', '#F2C94C', '#E87A6B'][i % 3]} stroke={INK} strokeWidth="1" />
            <circle cx={x} cy={y - 4} r="1.2" fill="#E8B64A" />
          </g>
        )
      })}
      {/* two villagers at the market */}
      {[[900, 384, '#2E5E8C'], [930, 380, '#B23A2E']].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="2" cy="1" rx="10" ry="3" fill="#000" opacity="0.2" />
          <path d="M-7 0 Q-8 -20 0 -22 Q8 -20 7 0 Z" fill={c} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="0" cy="-27" r="6" fill="#F2D3B0" stroke={INK} strokeWidth="2" />
          {i === 1 && <path d="M6 -14 q10 -2 10 8 l-6 2 z" fill="#8A5A30" stroke={INK} strokeWidth="1.6" />}
        </g>
      ))}
      <g transform="translate(470 352)">
        <Shadow cx={20} cy={70} rx={100} />
        <path d="M-60 70 V0 H90 V70 Z" fill="#C99A62" stroke={INK} strokeWidth="3" />
        <path d="M50 2 H90 V70 H50 Z" fill="#000" opacity="0.15" />
        {[18, 36, 54].map((y) => <path key={y} d={`M-60 ${y} H90`} stroke="#8A5A30" strokeWidth="1.6" opacity="0.7" />)}
        <path d="M-72 4 L15 -52 L102 4 Z" fill="#8E5A3A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="56" y="-62" width="18" height="34" fill="#9A9282" stroke={INK} strokeWidth="2.4" />
        <path d="M65 -66 q-14 -18 4 -32 q16 -14 2 -32" stroke="#F3EEE4" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.8" />
        <rect x="-40" y="22" width="26" height="24" rx="3" fill="#FFD66B" stroke={INK} strokeWidth="2.4" />
        <path d="M14 70 V36 H40 V70 Z" fill="#6B4426" stroke={INK} strokeWidth="2.4" />
        {/* the studio's sign: a wooden badge with a wrench and a brush */}
        <path d="M96 22 H120" stroke={INK} strokeWidth="3" />
        <g transform="translate(126 44)">
          <path d="M-6 -22 V-16 M6 -22 V-16" stroke={INK} strokeWidth="2" />
          <circle r="22" fill="#A87A17" stroke={INK} strokeWidth="2.6" />
          <circle r="18" fill="#A8713F" stroke={INK} strokeWidth="2" />
          <path d="M-10 10 L10 -10" stroke="#9AA1A8" strokeWidth="5" strokeLinecap="round" />
          <path d="M-10 -10 L10 10" stroke="#B23A2E" strokeWidth="4" strokeLinecap="round" />
          <circle r="3" fill="#E8B64A" stroke={INK} strokeWidth="1.2" />
        </g>
      </g>
      {/* birds over the valley */}
      {[[640, 110], [670, 98], [700, 118]].map(([x, y], i) => <path key={i} d={`M${x - 8} ${y} q8 -7 8 0 q0 -7 8 0`} stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />)}
    </svg>
  )
}
