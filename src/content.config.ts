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
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    // Which tab the project appears in: Games, Game Jams or Prototypes
    category: z.enum(["games", "jams", "prototypes"]).default("games"),
    // Game jams only. `award` is shown on the card, the rest under the title
    // of the game page.
    award: z.string().optional(),
    jamName: z.string().optional(),
    jamTheme: z.string().optional(),
    teamSize: z.string().optional(),
    // true = only visible in local dev (npm run dev), hidden on the live site
    draft: z.boolean().default(false),
  }),
});

export const collections = { games };
