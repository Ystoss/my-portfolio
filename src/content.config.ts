import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const games = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/games", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    gametype: z.string(),
    order: z.number(),
    engine: z.string().optional(),
    heroVideo: z.string().optional(),
    // Video file in public/ instead of Mux (e.g. "/videos/demo.mp4"), used
    // when there is no `heroVideo`
    heroVideoFile: z.string().optional(),
    // Second of the video where the 4s animated preview of the card starts
    previewStart: z.number().optional(),
    // Length of that preview in seconds (default 4, 10 max for Mux)
    previewDuration: z.number().min(1).max(10).optional(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    // Which tab the project appears in: Games, Game Jams or Prototypes
    category: z.enum(["games", "jams", "prototypes"]).default("games"),
    // Game jams only. `award` is shown on the card, jam name and theme under
    // the title of the game page.
    award: z.string().optional(),
    jamName: z.string().optional(),
    jamTheme: z.string().optional(),
    // "Project info" window of the game page (any project): only the filled
    // fields are shown. The engine comes from `engine`.
    role: z.string().optional(),
    teamSize: z.string().optional(),
    duration: z.string().optional(),
    // "Features" section: one animated clip of the video per feature,
    // alternating right / left. Empty list = section not shown.
    // start / end: seconds in the video. Up to 10s: animated image; longer:
    // muted mini player looping start -> end. video: another Mux playback
    // id (default: heroVideo)
    features: z
      .array(
        z.object({
          title: z.string(),
          text: z.string().optional(), // optional: title only
          // Animated clips only: zoom (e.g. 1.5, 640px source so 1.5 max for
          // a sharp image) towards `focus` ("x% y%", default center)
          zoom: z.number().optional(),
          focus: z.string().optional(),
          start: z.number().default(0),
          end: z.number().optional(),
          video: z.string().optional(),
          // Video file in public/ (e.g. "/videos/clip.mp4"), already cut:
          // plays muted in a loop, start / end are not used
          file: z.string().optional(),
          // Caption under the clip (default "In-game footage")
          label: z.string().optional(),
        }),
      )
      .default([]),
    // "Code" section: one terminal window per entry, with either `code`
    // (lang: csharp, gdscript, cpp, glsl…) or `image` (a file in public/,
    // e.g. a class diagram, with its `alt` text). Empty list = not shown.
    code: z
      .array(
        z.object({
          file: z.string(),
          lang: z.string().default("csharp"),
          code: z.string().optional(),
          image: z.string().optional(),
          alt: z.string().optional(),
          // Image only: max width of the window, e.g. "50%" or "800px"
          // (default 800px; always full width on phones)
          width: z.string().optional(),
        }),
      )
      .default([]),
    // "Skills involved" section: shown after the engine keys (Unity, C#…)
    skills: z.array(z.string()).default([]),
    // itch.io page of the game: a "View on itch.io" button at the bottom of
    // the game page. Leave it out = no button.
    itch: z.string().url().optional(),
    // true = only visible in local dev (npm run dev), hidden on the live site
    draft: z.boolean().default(false),
  }),
});

export const collections = { games };
