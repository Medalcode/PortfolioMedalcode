import { PROFILE_DATA } from "@shared/utils/profile";

export async function GET() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "JavaScript", "TypeScript", "SQL", "PL/SQL", "R", "HTML5", "CSS3"],
    },
    {
      category: "Frameworks & Libraries",
      skills: ["Astro", "React", "Preact", "Django", "Node.js", "TailwindCSS", "Bootstrap", "jQuery"],
    },
    {
      category: "Data Analysis & BI",
      skills: ["Power BI", "Python (Pandas/NumPy)", "Data Modeling", "ETL Pipelines", "Data Visualization"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS", "Google Cloud", "Docker", "Git", "GitHub Actions", "Nginx", "Linux"],
    },
    {
      category: "Tools & Management",
      skills: ["VS Code", "Jira", "MongoDB", "MySQL", "PostgreSQL", "Power Automate"],
    },
  ];

  return new Response(
    JSON.stringify({
      status: "success",
      count: PROFILE_DATA.skills.length,
      categories: skillCategories,
      skills: PROFILE_DATA.skills,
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
