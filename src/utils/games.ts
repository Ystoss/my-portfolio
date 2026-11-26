import { getCollection, type CollectionEntry } from "astro:content";

// The tabs of the games list, in display order (see DESIGN.md > Tabs).
// `id` is the value of `category:` in a game's frontmatter and the URL hash (#jams).
export const CATEGORIES = [
  { id: "games", label: "Games" },
  { id: "jams", label: "Game Jams" },
  { id: "prototypes", label: "Prototypes" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

/**
 * All projects, sorted by `order`.
 * Projects with `draft: true` only show up in local dev (npm run dev),
 * never on the live site.
 */
export async function getGames(): Promise<CollectionEntry<"games">[]> {
  const posts = await getCollection(
    "games",
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return posts.sort((a, b) => (a.data.order || 0) - (b.data.order || 0));
}
