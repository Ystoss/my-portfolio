# DESIGN.md — Jules Abran portfolio

Retro terminal look: black and white only, one pixel font, square boxes with
white borders, and colors that swap on hover. Every new page or component
follows these rules. The site is written entirely in English.

## Color

There is no accent color: emphasis is always an **inversion** (white fill,
black text).

| Token | Value | Role |
|---|---|---|
| background | `#000` (`bg-black`) | Page background, secondary buttons |
| text | `#fff` (`text-white`) | All text, borders, primary buttons, active states |
| text-muted | white 80% (`text-white/80`) | Descriptions, card excerpts, tab counts |
| text-faint | white 70% (`text-white/70`) | The `❯` chevron, footer copyright line |
| line-subtle | white 20% (`border-white/20`) | Thumbnail borders |
| binary-bg | white 6% (`.hero-bg`) | Animated 0/1 background of the homepage hero only |

Contrast: white on black 21:1, white 70% on black about 9:1.

## Typography

One family: **VCR** (`public/fonts/VCRosdNEUE.ttf`, fallback `monospace`),
set on `body` in `src/styles/global.css`.

| Use | Size |
|---|---|
| Hero name `<Jules Abran />` | fluid, 32 → 96px, always on one line |
| Section title `<Title />` | 36px, 60px from 768px |
| Game page title | 36px → 48px (768) → 60px (1024) |
| Hero subtitle | 20 → 30px |
| Card title `❯ Title` | 20px |
| Body text (homepage) | 18px |
| Game page body text | 17px, 19px from 1024px, 21px from 1536px |
| Tags `[Genre] [Engine]`, meta lines | 14px, `tracking-widest` |

Section titles are written as code tags: `<My Games />`, `<Hard Skills />`.

## Spacing and layout

- Tailwind's 4px scale. Sections: `px-4 py-10`. Cards: 24px padding, 16px gap.
- Homepage cards: 1 column, 2 columns from 768px.
- Game pages: one centered column for title, text and bottom links:
  736px wide, 960px from 1024px, 1088px from 1536px (`max-w-3xl` / `5xl` /
  `6xl` minus padding). The video keeps its own narrower width (736px, 864px
  from 1536px), centered, always 16:9.
- Lines of text stay under ~90 characters.

## Shape and depth

- Buttons, footer boxes: **square**, 2px white border.
- Cards: `rounded-lg` (8px). Tabs: 8px on the top corners only.
- Skill pills: fully rounded. Videos and screenshots: `rounded-2xl` (16px),
  card thumbnails `rounded-md`.
- No shadows, no gradients on components, no blur except the navbar.

## Components

- **Primary button** (`.hero-btn`, white): white fill, black text; hover =
  black fill, white text. Min 48px high, min 13rem wide.
- **Secondary button** (`.hero-btn`, black): black fill, 2px white border;
  hover = white fill, black text.
- **Footer links**: square boxes with 2px white border; hover = white fill.
- **Navbar**: links separated by `/`; hover and current page = white block.
- **Card** (window): white top bar with three black dots `● ● ●`, 2px white
  border, `❯ Title`, tags `[Genre] [Engine]`, 2-line excerpt, `Read more >`,
  thumbnail on the right when the card itself is at least 544px wide;
  narrower cards (phone, tablet, small windows) put the thumbnail below the
  text, full width, 16:9 (CSS container query in `BlogPostCard.astro`).
- **Award badge** (game jams, on the card): white fill, black text, 14px,
  `Award: …`.
- **Tabs** (`GameTabs.astro`): `Games [n]` / `Game Jams [n]` / `Prototypes [n]`
  sitting on a 2px white line. Active = white fill, black text, merged with the
  line. Inactive = 2px white border; hover = inversion. Count in square
  brackets. Phones: the 3 tabs share the width, count under the label.
  Arrow keys move between tabs. The URL hash opens a tab (`/games#jams`).
  An empty tab shows a window card `❯ Coming soon`.
- **Tags**: square brackets, never colored pills.
- **Focus** (everything clickable): 2px white outline, 4px offset.

## Motion

- Color swaps: 150ms ease-in-out.
- Arrows nudge 2–4px on hover (`Read more >`, buttons).
- Smooth scrolling for anchor links, unless the visitor prefers reduced motion.
- The 0/1 background animates only on the homepage hero.

## Imagery

- Hero: ASCII-art drawing, inverted to white on black.
- Games: real screenshots and Mux videos (16:9, autoplay muted, loop).
- Card thumbnails: `public/thumbs/<same name as heroImage>.webp`, about 720px
  wide. Without one, the card falls back to the original image (heavier).
- **No AI-generated images.** No emoji as icons; icons are simple stroke SVGs.

## Adding a project

Create a Markdown file in `src/content/games/` with this frontmatter:

```yaml
title: "Name"
description: "One sentence, shown on the card and under the title"
gametype: "Genre"
engine: "Unity C#"
order: 1                 # position inside its tab
category: "games"        # games | jams | prototypes
heroImage: "/Name.png"   # + public/thumbs/Name.webp for the card
heroVideo: "Mux playback id"
# Game jams only
award: "…"               # shown on the card
jamName: "…"             # these three: under the title of the game page
jamTheme: "…"
teamSize: "…"
draft: true              # only visible with npm run dev; remove to publish
```
