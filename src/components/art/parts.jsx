// Shared drawing parts for the site's art, in the games' style: heavy ink, flat cel shading,
// light from the upper left.
export const INK = '#2A1A10'

export const Shadow = ({ cx, cy, rx }) => <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.14} fill="#000" opacity="0.18" />

export const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="6" cy="40" rx="30" ry="6" fill="#000" opacity="0.18" />
    <path d="M-5 40 V12 H5 V40 Z" fill="#6B4426" stroke={INK} strokeWidth="2.4" />
    <circle cx="0" cy="-6" r="28" fill="#4F7A34" stroke={INK} strokeWidth="2.8" />
    <circle cx="-9" cy="-14" r="12" fill="#6E9A47" />
    <path d="M14 -18 A22 22 0 0 1 18 10" stroke="#3A5A26" strokeWidth="6" fill="none" opacity="0.6" />
  </g>
)

// A wide ink-and-wood flourish between sections.
export const Divider = () => (
  <svg viewBox="0 0 880 40" width="100%" aria-hidden="true" style={{ display: 'block', margin: '8px 0 28px' }}>
    <path d="M40 20 H380 M500 20 H840" stroke="#4A3628" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 20 H380 M500 20 H840" stroke="#7E5130" strokeWidth="1.2" strokeLinecap="round" transform="translate(0 -2)" />
    <g transform="translate(440 20)">
      <path d="M-46 0 Q-30 -14 -14 0 Q-30 14 -46 0 Z M46 0 Q30 -14 14 0 Q30 14 46 0 Z" fill="#A8713F" stroke={INK} strokeWidth="2" />
      <circle r="12" fill="#E8B64A" stroke={INK} strokeWidth="2.4" />
      <path d="M0 -7 L2 -2 L7 -2 L3 1 L5 6 L0 3 L-5 6 L-3 1 L-7 -2 L-2 -2 Z" fill="#FFF4D6" />
    </g>
  </svg>
)

// The footer: a sleeping town against the night, a few lit windows, the moon.
export const TownAtNight = () => {
  const houses = [[0, 60, 46], [52, 44, 60], [100, 70, 40], [150, 50, 54], [196, 80, 34], [246, 56, 50], [300, 64, 44], [350, 40, 66], [404, 58, 48], [456, 72, 38], [506, 48, 58], [560, 66, 44], [612, 52, 52], [664, 76, 36], [714, 60, 48], [766, 46, 58], [818, 62, 42], [866, 54, 50]]
  return (
    <svg viewBox="0 0 920 120" width="100%" aria-hidden="true" style={{ display: 'block' }}>
      <circle cx="800" cy="30" r="14" fill="#F3E7C9" stroke="#C9BFA4" strokeWidth="1.5" />
      <circle cx="806" cy="25" r="12" fill="#1a1214" />
      {[[120, 22], [300, 12], [460, 30], [600, 16], [720, 36], [880, 20]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" fill="#F3E7C9" opacity="0.8" />)}
      {houses.map(([x, w, h], i) => (
        <path key={`far${i}`} d={`M${x + 24} 120 V${100 - h * 0.6} L${x + 24 + w / 2} ${88 - h * 0.6} L${x + 24 + w} ${100 - h * 0.6} V120 Z`} fill="#3A2C36" opacity="0.8" />
      ))}
      {houses.map(([x, w, h], i) => (
        <g key={i}>
          <path d={`M${x} 120 V${120 - h} L${x + w / 2} ${120 - h - 18} L${x + w} ${120 - h} V120 Z`} fill="#241C22" stroke="#0E0A0C" strokeWidth="2" strokeLinejoin="round" />
          {i % 3 !== 1 && <rect x={x + w / 2 - 5} y={120 - h + 12} width="10" height="11" rx="2" fill="#F2C15E" opacity="0.9" />}
        </g>
      ))}
    </svg>
  )
}
