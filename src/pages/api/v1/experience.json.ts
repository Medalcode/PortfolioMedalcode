import { getCollection } from "astro:content";

export async function GET() {
  const experiences = await getCollection("experience");
  const sortedExperiences = experiences
    .sort((a, b) => a.data.order - b.data.order)
    .map((exp) => ({
      id: exp.id,
      title: exp.data.title,
      company: exp.data.company,
      date: exp.data.date,
      description: exp.data.description,
      order: exp.data.order,
    }));

  const education = [
    {
      degree: "Ingeniería en Informática",
      institution: "Instituto Profesional INACAP",
      period: "2023 – Presente",
    },
    {
      degree: "Analista Programador",
      institution: "Instituto Profesional INACAP",
      period: "Mar 2023 – Dic 2024",
    },
    {
      degree: "Técnico en Telecomunicaciones",
      institution: "Liceo Industrial Hardware",
      period: "Mar 1999 – Dic 2002",
    },
  ];

  return new Response(
    JSON.stringify({
      status: "success",
      experienceCount: sortedExperiences.length,
      experience: sortedExperiences,
      education,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
