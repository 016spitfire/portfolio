# Portfolio Devnotes

## Tinkerer Games overhaul (branch `tinkerer-games-site`, 2026-12-17, not merged or pushed)

The site becomes Tinkerer Games' (castle-games STUDIO_BACKLOG: "the professional work moves behind a quiet 'More work by the developer' link; blog posts come back").
- **Home (`/`):** the studio: mark, one line, game cards (icon, line, store links once live, support), the three latest blog posts. **Games (`/games`)**, **Support (`/support`)**: each game's help page, privacy, data deletion.
- **Games listed:** only ones already public (Waywright, Guildhall, Busybodies). Catalogue in `src/data/games.js`; keep it in step with castle-games' `packages/core/src/studio.ts`. Icons in `public/games/` (256 px from each app's `assets/icon.png`).
- **The developer's pages:** the old home is `/developer` (footer link); About, Projects, Contact and every project page keep their addresses (no broken resume links). A second bar links them when you're on one.
- **Look:** the games' ink-and-wood palette in `src/styles/global.css` (variables, so every page follows); MedievalSharp hosted in `public/fonts/` (OFL, licence alongside); the mark as `public/tinkerer-mark.svg` (also the favicon).
- **To decide (Spencer):** merge and push to deploy; whether the blog becomes a "Devlog"; a Facebook link in the footer; when to add Labyrinth and Runeshatter.

## Where we left off

We agreed to build a gamification / achievement system into the portfolio site. Spencer is sold on the direction. Ready to design and implement when we return.

## The achievement system — design decisions made

- **No content locks.** Everything on the site is accessible from day one. Achievements reward exploration, not gate it.
- **Visitor is the protagonist.** Framing matters — achievements are about the visitor's journey through the site, not "look how cool Spencer is."
- **Schema-driven.** Achievements defined in a data file, not hardcoded. Treat it like a real game system.
- **Persistent state via localStorage.** The site remembers returning visitors.
- **Tiered achievements.** Bronze / silver / gold for incremental engagement (e.g. visit 1 external site, 3, all of them).
- **Secret achievements.** Some not listed anywhere — reward visitors who poke around, try things, come back.
- **Flavor text.** Each achievement description reveals something about Spencer, not just "you did a thing."
- **Dedicated achievements page.** Visible log of earned vs still-hidden achievements.

## Next sessions — content work

- **Project pages + blog posts in the same sitting.** Pick a project, build the page, write the post. That's the unit of work.
- **Projects still needing pages (built/active):** Miranor, Interactive Stories, Gaia Plant Care
- **Concept/design-stage projects also deserve pages** — not filler, they show how Spencer thinks as a designer, not just what he's shipped. These are worth writing.
- **Concept project pages to build:**
  - Prism Authoring Tool (GUI companion to the Prism library — see memory for scope)
  - Temporal Bridge (game concept, Spencer + Steph — keep mechanics abstract until ready to reveal)
  - Perspective Shift (narrative game powered by Prism)
  - Cauldron (medieval cooking puzzle game with Tom — on hold)
  - Card Slinger (combat archetype concept)
  - Castle Defense (cooperative board game using playing cards, Rummikub tiles, Risk pieces — rules complete)
  - Seasonal Idle Game (idle game with seasonal prestige, Diablo-inspired season journey)
  - Mini-Puzzles (monorepo of skinnable puzzle components)
  - Afrikaans Learning App (flashcard app — future)
  - Quest Home Companion (dice roller first, then full companion)
- **Blog ideas file:** `content/blog-ideas.md` — add to this regularly so there's always something to pick from rather than inventing topics on the fly
- **Articles list:** needs to be created. Articles are deeper and more evergreen than blog posts — "Software is a living thing, not a shipped product" is the first candidate. Create `content/article-ideas.md` next session.

## Revisit when content grows

- **Blog search** — add when there are 10+ posts. Not worth building for two. Revisit in a week or two.

## Still to design before building

- Full achievement list (what behaviors matter, what tiers make sense)
- How many live external sites exist to link to (Rolling Home confirmed, Interactive Stories confirmed — any others?)
- What the achievements page looks like (grid of locked/unlocked cards? trophy case?)
- Notification UX — how does an unlock feel in the moment? Toast? Subtle banner?
- Whether there's a visible progress indicator somewhere site-wide (nav badge, footer counter, etc.)

## Current site structure

- React + Vite, deployed at https://spencerkittle.vercel.app
- GitHub: https://github.com/016spitfire/portfolio
- Pages: Home, Projects, Blog (markdown-driven), Contact (Formspree: xnjkoppk)
- Blog posts live in /content/posts/*.md with frontmatter (title, date, excerpt)
- Projects data lives in src/data/projects.js

## Project pages (next build after achievements)

Each project card on the Projects page should link to a dedicated project page with full description + links to live site and GitHub repo. This is separate from the achievement system — independent build.
