// Tinkerer Games' catalogue, for the studio pages. Keep in step with castle-games'
// packages/core/src/studio.ts (the "More from Tinkerer Games" card in each game).
// A store link appears once the game is live there; until then the card says so.
// Only games already public (store page or support page) belong here.
export const games = [
  {
    id: 'waywright',
    name: 'Waywright',
    sub: 'Puzzles of Miranor',
    tagline: 'Route water, ore, and Majek across Miranor. A hand-drawn flow puzzle with a story.',
    icon: '/games/waywright.png',
    ios: 'https://apps.apple.com/app/id6842059725',
    android: null,
    status: 'On the App Store. Coming to Google Play.',
    support: '/support/waywright.html',
  },
  {
    id: 'guildhall',
    name: 'Guildhall',
    sub: 'Puzzles of Miranor',
    tagline: 'Five guilds of logic puzzles in one Miranor town: sudoku, bridges, tents, lamps, and kakuro.',
    icon: '/games/guildhall.png',
    ios: null,
    android: null,
    status: 'Coming soon to iPhone, iPad and Android.',
    support: '/support/guildhall.html',
  },
  {
    id: 'busybodies',
    name: 'Busybodies',
    sub: 'Idle Miranor',
    tagline: 'A cosy idle game: hire a crew of thieves and turn them loose on the market. Stalls empty, gold piles up, even while you sleep.',
    icon: '/games/busybodies.png',
    ios: null,
    android: null,
    status: 'Coming soon to iPhone, iPad and Android.',
    support: '/support/busybodies.html',
  },
]

export const STUDIO_EMAIL = 'tinkerergamesstudio@gmail.com'
