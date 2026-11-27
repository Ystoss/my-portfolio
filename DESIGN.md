# DESIGN.md — Jules Abran portfolio

**Retro game screen.** Black and white, a pixel display font, square pixel
frames, and one cyan accent that works like the selection of a game menu.
Every new page or component follows these rules. The site is written entirely
in English.

## The menu rule

- **White = where you are**: current tab, current page in the navbar.
- **Cyan = what the cursor targets**: hover, keyboard focus, the `❯` cursor.
- Cyan also marks awards and, on game pages, section markers and labels
  (numbers, project info labels, quest log boxes, `❯` / `▶`). Never on
  running text, never on something that looks like a link.
- Everything else stays black and white.

## Color

| Token | Value | Role |
|---|---|---|
| background | `#000` (`bg-black`) | Page background, secondary buttons |
| text | `#fff` (`text-white`) | All text, borders, primary buttons, "where you are" |
| accent | `#00E5FF` (`bg-accent`, `var(--accent)`) | Hover, keyboard focus, `❯` cursor, card shadow, award badge, text selection |
| text-muted | white 80% (`text-white/80`) | Descriptions, card excerpts, tab counts |
| text-faint | white 70% (`text-white/70`) | The `❯` cursor at rest, footer copyright line |
| line-subtle | white 20% (`border-white/20`) | Thumbnail borders |
| key-relief | `#7A7A7A` | Grey underside of the skill keys only |
| binary-bg | white 6% (`.hero-bg`) | Animated 0/1 background of the homepage hero only; fades out at the bottom (18rem, 30% on short screens), ending at the top of the game tabs |

Tokens live in `tailwind.config.mjs` (`accent`) and `src/styles/global.css`
(`--accent`). Contrast: white on black 21:1, cyan on black 13.7:1, black on
cyan 13.7:1, white 70% on black about 9:1.

## Typography

Two families:

- **VCR** (`public/fonts/VCRosdNEUE.ttf`, `font-display`), set on `body`:
  titles, navigation, tabs, tags, buttons, the homepage hero, footer.
- **JetBrains Mono** (`public/fonts/JetBrainsMono-*.woff2`, self-hosted,
  SIL OFL license in `public/fonts/JetBrainsMono-OFL.txt`, `font-reading`):
  long texts only — About Me, card excerpts, the description and body text of
  game pages. Headings inside game pages stay in VCR.

| Use | Font | Size |
|---|---|---|
| Hero name `<Jules Abran />` | VCR | fluid, 32 → 96px, always on one line |
| Section title `<Title />` | VCR | 36px, 60px from 768px |
| Game page title | VCR | 36px → 48px (768) → 60px (1024) |
| Hero subtitle | VCR | 20 → 30px |
| Card title `❯ Title` | VCR | 20px |
| Tags `[Genre] [Engine]`, meta lines | VCR | 14px, `tracking-widest` |
| About Me | JetBrains Mono | 18px |
| Card excerpt | JetBrains Mono | 14px |
| Game page body text | JetBrains Mono | 17px, 19px from 1024px, 21px from 1536px |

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

- **Square corners everywhere**: buttons, boxes, cards, tabs, thumbnails,
  videos, badges. No smooth rounded corners, no pills. The one exception is
  the skill keys, whose corners are pixel steps (still no curves).
- Borders: 2px white (frames), 1px white 20% (thumbnails).
- One shadow only: the **pixel shadow** of a targeted card,
  `3px 3px 0 cyan`, no blur.
- No gradients on components, no blur except the navbar.

## Components

- **Primary button** (`.hero-btn`, white): white fill, black text. Hover =
  cyan fill. Min 48px high, min 13rem wide.
- **Secondary button** (`.hero-btn`, black): black fill, 2px white border,
  white text. Hover = cyan fill, black text.
- **Box links** (`.btn-press`: footer, bottom of game pages): square, 2px white
  border; hover = cyan fill.
- Every button **sinks by 2px when clicked** (`.hero-btn`, `.btn-press`).
- **Navbar**: links separated by `/`; current page = white block (`Games`
  on /games and every game page; `Homepage` only at the top of the
  homepage); hover = cyan block. Phones: one row, logo left, links right.
- **Card** (window): white title bar with three black square "pixels", 2px
  white border, `❯ Title`, tags `[Genre] [Engine]`, excerpt on 2 lines
  (3 lines for every card as soon as one needs more than 2 at the current
  width; never more), `Read more >`. Thumbnail on the right when the card itself is at least 544px
  wide; narrower cards (phone, tablet, small windows) put it below the text,
  full width, 16:9 (CSS container query in `BlogPostCard.astro`).
  Targeted (hover or keyboard): the card lifts by 3px with the cyan pixel
  shadow, and the `❯` turns cyan and blinks. On desktop, the thumbnail plays
  a 4-second animated preview of the game while hovered.
- **Award badge** (game jams, on the card): cyan fill, black text, 14px,
  `Award: …`.
- **Tabs** (`GameTabs.astro`): `Games [n]` / `Game Jams [n]` / `Prototypes [n]`
  sitting on a 2px white line. Active = white fill, merged with the line.
  Inactive = 2px white border; hover = cyan. Count in square brackets.
  Phones: the 3 tabs share the width, count under the label. Arrow keys move
  between tabs. The URL hash opens a tab (`/games#jams`). An empty tab shows a
  window card `❯ Coming soon`.
- **Tags** (cards): square brackets `[Unity C#]`, white text.
- **Skills** (Hard Skills): **keyboard keys** — white, black 22.5px text, pixel
  stair-step corners (2 steps of 3px), 6px grey `#7A7A7A` relief underneath.
  Phones (under 640px): 17px keys, 12px gaps.
  Centered block, 864px max, 20px gaps. Desktop (1024px and up): fixed rows
  5 / 5 / 3 / 2 (`SKILL_ROWS` in `index.astro`); below, the keys simply wrap.
  Not clickable (no hover). Never smooth rounded pills.
- **Focus** (everything clickable): 2px cyan outline, 4px offset. Cards show
  it around the whole card.
- **Mouse cursor**: pixel art, white with a black outline (`public/cursors`,
  drawn at 2x and 4x). Arrow by default, hand on everything clickable, text
  cursor on long texts and fields. Always white: the cyan goes on what the
  cursor targets, never on the cursor itself.

## Motion

Game feel, kept discreet:

- Color swaps: 150ms. Card lift: 120ms. Button press: 80ms.
- `❯` cursor blink: 1s, hard steps (no fade), only on the targeted card.
- Arrows nudge 2–4px on hover (`Read more >`, buttons).
- Smooth scrolling for anchor links.
- The 0/1 background animates only on the homepage hero.
- Visitors who reduce motion get no blinking, no lift, no press and no
  animated previews.

## Imagery

- Hero: ASCII-art drawing, inverted to white on black.
- Games: real screenshots and Mux videos (16:9, autoplay muted, loop).
- Card thumbnails: `public/thumbs/<same name as heroImage>.webp`, about 720px
  wide. Without one, the card falls back to the original image (heavier).
- Animated previews: Mux `animated.webp`, 4 seconds from `previewStart`,
  270px high, 15 fps, downloaded only on first hover. Portrait (phone) videos
  are shown whole with black sides.
- **No AI-generated images.** No emoji as icons; icons are simple stroke SVGs.

## Game page

One template for every project (`src/layouts/BlogPost.astro`), in this order:

1. Tags, title, jam info (jams only), description, then the video.
2. **Project info** window (like a stats screen): Role / Team / Duration /
   Engine, cyan labels. Only the filled fields are shown.
3. Numbered sections, each with a title `<Name />`, a cyan outlined square
   with its number (2px border) and a grey line. Numbers follow the
   sections actually shown (no gap):
   - `<The project />`: the Markdown text, unchanged. Its bullet lists are
     shown as **quest logs**: window with a "QUEST LOG" title bar, one row
     per item, cyan checked box, dashed separators.
   - `<Features />`: one clip of the Mux video per feature, in a window with
     a caption: animated image up to 10s; for longer passages, a real
     video player limited to the passage (Mux instant clipping: muted,
     looping, with controls, 720p max, loads when visible); text and clip alternate right / left
     from 768px, clip on top on phones. Not shown when `features` is empty.
   - `<Code />`: one terminal window per entry (title bar = `file`): code
     with Shiki highlighting in JetBrains Mono, or an image such as a class
     diagram (window centered, 800px wide by default or `width`, full width
     on phones). A click enlarges it in an on-page viewer: same window,
     title bar with a pixel cross to close (cyan when targeted), dark
     background; Esc or a click outside also closes it. Not shown when `code`
     is empty.
   - `<Skills involved />`: engine keys (from `engine`) then `skills`, as
     small keyboard keys (17px).
4. Bottom links: All games / View on itch.io (only when `itch` is set) /
   Next project.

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
previewStart: 30         # second of the video where the hover preview starts
# Game jams only
award: "…"               # shown on the card
jamName: "…"             # under the title of the game page
jamTheme: "…"
# Project info window (any project, optional)
role: "…"
teamSize: "…"            # also shown in the jam info line
duration: "…"
# Game page sections (empty = not shown)
features:
  - title: "Custom physics"
    text: "One or two sentences."
    start: 400           # second of heroVideo where the clip starts
    end: 406             # optional; more than 10s = video player of the passage
    zoom: 1.5            # optional, animated clips only (1.5 max stays sharp)
    focus: "85% 50%"     # optional, where the zoom goes (x% y%)
code:
  - file: "PlayerMovement.cs"
    lang: "csharp"
    code: |
      // your code here
  - file: "Inheritance overview and classes"   # or an image
    image: "/diagrams/Name.png"
    alt: "What the image shows"
    width: "50%"                # optional, default 800px
skills: ["Game Feel", "Level Design"]
itch: "https://…itch.io/…"   # optional: "View on itch.io" button
draft: true              # only visible with npm run dev; remove to publish
```
