// A painted scene for each game's card, drawn for the site (never a screenshot).
import { INK, Shadow, Tree } from './parts.jsx'

const Frame = ({ children, label, sky = ['#8FB7DC', '#F2DDB0'], align = 'xMidYMid' }) => (
  <svg viewBox="0 0 400 200" width="100%" preserveAspectRatio={`${align} slice`} role="img" aria-label={label} style={{ display: 'block', height: 'clamp(150px, 28vw, 230px)', borderRadius: 10, border: `3px solid ${INK}` }}>
    <defs>
      <linearGradient id={`sky-${label.length}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={sky[0]} />
        <stop offset="1" stopColor={sky[1]} />
      </linearGradient>
    </defs>
    <rect width="400" height="200" fill={`url(#sky-${label.length})`} />
    {children}
  </svg>
)

// Waywright: the hired hand turning a channel tile beside the river; a waystone glowing with Majek.
const Waywright = () => (
  <Frame label="Waywright: channel tiles on a riverbank and a glowing waystone">
    <path d="M0 96 Q110 70 220 88 Q320 100 400 80 V130 H0 Z" fill="#A9BFA2" stroke={INK} strokeWidth="1.6" opacity="0.8" />
    <path d="M0 120 Q120 90 230 110 Q320 125 400 100 V200 H0 Z" fill="#8DB25E" stroke={INK} strokeWidth="2.5" />
    <path d="M0 122 Q120 94 230 112" stroke="#B5D58A" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
    <path d="M-10 170 C80 150 120 190 210 170 C290 152 330 176 410 160" stroke={INK} strokeWidth="30" fill="none" />
    <path d="M-10 170 C80 150 120 190 210 170 C290 152 330 176 410 160" stroke="#5E95B2" strokeWidth="24" fill="none" />
    <path d="M20 164 q20 -6 40 0 M150 172 q20 -6 40 0 M300 160 q20 -6 40 0" stroke="#D7ECF4" strokeWidth="3" fill="none" strokeLinecap="round" />
    {[[96, 112, 'M-20 0 H20'], [140, 112, 'M-20 0 Q0 0 0 20'], [140, 70, 'M0 -20 V20']].map(([x, y, d], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x="-21" y="-21" width="42" height="42" rx="5" fill="#E9DDB8" stroke={INK} strokeWidth="2.6" />
        <path d={d} stroke="#4F86A3" strokeWidth="10" fill="none" strokeLinecap="round" />
      </g>
    ))}
    <g transform="translate(290 102)">
      <circle r="34" fill="#9FD7F0" opacity="0.35" />
      <path d="M-14 22 L-10 -26 L10 -30 L14 22 Z" fill="#B9AE9C" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M-3 -16 L5 -4 L-3 8 M5 -4 H-6" stroke="#7FD3F2" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
    <Tree x={360} y={70} s={0.7} />
    <Tree x={30} y={78} s={0.6} />
  </Frame>
)

// Guildhall: the hall's door under its guild banners, a sudoku-grid window lit.
const Guildhall = () => (
  <Frame label="Guildhall: the hall's doors under seven guild banners" sky={['#6E8FC0', '#F0C98A']} align="xMidYMin">
    <path d="M0 160 H400 V200 H0 Z" fill="#9A9282" stroke={INK} strokeWidth="2.5" />
    <Shadow cx={200} cy={162} rx={150} />
    <path d="M70 160 V60 H330 V160 Z" fill="#D8C7A0" stroke={INK} strokeWidth="3" />
    <path d="M280 62 H330 V160 H280 Z" fill="#000" opacity="0.14" />
    <path d="M52 62 L200 6 L348 62 Z" fill="#B4553E" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    <path d="M200 6 L348 62 L280 62 Z" fill="#000" opacity="0.16" />
    <path d="M60 58 L196 9" stroke="#E07A5E" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    {[24, 38, 52].map((y) => <path key={y} d={`M${200 - (y - 6) * 2.6} ${y} H${200 + (y - 6) * 2.6}`} stroke="#8E3A2A" strokeWidth="1.4" opacity="0.6" />)}
    <path d="M172 160 V108 Q200 84 228 108 V160 Z" fill="#6B4426" stroke={INK} strokeWidth="2.6" />
    <g transform="translate(200 34)">
      <rect x="-16" y="-14" width="32" height="28" fill="#FFD66B" stroke={INK} strokeWidth="2.4" />
      <path d="M-5.3 -14 V14 M5.3 -14 V14 M-16 -4.7 H16 M-16 4.7 H16" stroke={INK} strokeWidth="1.4" />
    </g>
    {['#56606B', '#2E5E8C', '#4F7A34', '#2B2F5C', '#8A6A2E', '#6B3A5A', '#7A2E2A'].map((c, i) => {
      const x = 96 + i * 35
      return (
        <g key={c}>
          <path d={`M${x - 14} 70 H${x + 14}`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d={`M${x - 11} 70 V100 L${x} 92 L${x + 11} 100 V70 Z`} fill={c} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d={`M${x + 4} 70 V96 L${x + 11} 100 V70 Z`} fill="#000" opacity="0.2" />
        </g>
      )
    })}
    {[100, 300].map((x) => <rect key={x} x={x - 12} y="118" width="24" height="26" rx="3" fill="#FFD66B" stroke={INK} strokeWidth="2.2" />)}
  </Frame>
)

// Busybodies: a market stall, its awning striped, coins tumbling as a little thief makes off.
const Busybodies = () => (
  <Frame label="Busybodies: a market stall and a little thief with a bag of coins" sky={['#F2B36A', '#F6E2B8']}>
    <path d="M0 150 H400 V200 H0 Z" fill="#C9AF78" stroke={INK} strokeWidth="2.5" />
    {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={20 + i * 34} cy={176 + (i % 2) * 8} rx="12" ry="5" fill="#B89A62" opacity="0.7" />)}
    <g transform="translate(70 40)">
      <Shadow cx={90} cy={112} rx={110} />
      <path d="M0 112 V20 M180 112 V20" stroke={INK} strokeWidth="4" />
      <rect x="10" y="74" width="160" height="38" fill="#A8713F" stroke={INK} strokeWidth="2.6" />
      {Array.from({ length: 8 }, (_, s) => (
        <path key={s} d={`M${-8 + s * 25} 0 h25 v34 q-12.5 12 -25 0 z`} fill={s % 2 ? '#FBF1D8' : '#B23A2E'} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      ))}
      {[[50, 66], [70, 62], [92, 66], [120, 64]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="#E8B64A" stroke={INK} strokeWidth="2" />)}
    </g>
    <g transform="translate(320 120)">
      <Shadow cx={4} cy={34} rx={26} />
      <circle cx="0" cy="0" r="20" fill="#F2D3B0" stroke={INK} strokeWidth="2.6" />
      <path d="M-22 -4 Q0 -32 22 -4 Z" fill="#4A3B6E" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="-6" cy="2" r="2.4" fill={INK} />
      <circle cx="7" cy="2" r="2.4" fill={INK} />
      <path d="M-6 11 q6 5 12 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M14 14 q22 -2 24 16 q-14 8 -24 -2 z" fill="#8A5A30" stroke={INK} strokeWidth="2.2" />
    </g>
    {[[262, 118], [282, 100], [250, 96]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill="#E8B64A" stroke={INK} strokeWidth="1.8" />)}
  </Frame>
)

const SCENES = { waywright: Waywright, guildhall: Guildhall, busybodies: Busybodies }
export default function GameScene({ id }) {
  const Scene = SCENES[id]
  return Scene ? <Scene /> : null
}
