import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const blog = await getCollection("blog");
  return rss({
    title: "Jonatthan Medalla (Medalcode) | Blog de Desarrollo & Datos",
    description: "Portafolio y blog personal de Jonatthan Medalla (Medalcode), compartiendo sobre desarrollo full stack, análisis de datos y tecnología.",
    site: context.site,
    items: blog.map((post) => {
      const [lang, ...slugParts] = post.slug.split("/");
      return {
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/${lang}/blog/posts/${slugParts.join("/")}`,
      };
    }),
    customData: `<language>es-es</language>`,
  });
}
