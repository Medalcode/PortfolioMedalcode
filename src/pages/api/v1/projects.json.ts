import { getCollection } from "astro:content";

export async function GET() {
  const projects = await getCollection("projects");
  const data = projects.map((project) => ({
    id: project.id,
    slug: project.slug,
    title: project.data.title,
    description: project.data.description,
    category: project.data.category,
    website: project.data.website || null,
    github: project.data.github || null,
    pubDate: project.data.pubDate,
    languages: project.data.languages,
    image: project.data.image,
  }));

  return new Response(
    JSON.stringify({
      status: "success",
      count: data.length,
      data,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
