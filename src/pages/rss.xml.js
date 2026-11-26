import rss from "@astrojs/rss";
import { getGames } from "@/utils/games";
import { SITE_TITLE, SITE_DESCRIPTION } from "@/consts";

export async function GET(context) {
  const posts = await getGames();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      ...post.data,
      link: `/games/${post.id}/`,
    })),
  });
}
