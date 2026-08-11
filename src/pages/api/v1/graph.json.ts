import { PROFILE_DATA } from "@shared/utils/profile";

export async function GET() {
  const nodes = [
    { id: "jonatthan", label: PROFILE_DATA.name, type: "person", group: "core" },
    { id: "python", label: "Python", type: "language", group: "backend" },
    { id: "sql", label: "SQL / PL-SQL", type: "language", group: "data" },
    { id: "powerbi", label: "Power BI", type: "tool", group: "data" },
    { id: "astro", label: "Astro 5", type: "framework", group: "frontend" },
    { id: "react", label: "React / Preact", type: "framework", group: "frontend" },
    { id: "django", label: "Django", type: "framework", group: "backend" },
    { id: "aws", label: "AWS Cloud", type: "cloud", group: "devops" },
    { id: "docker", label: "Docker", type: "devops", group: "devops" },
    { id: "soprole", label: "Soprole (Practica)", type: "company", group: "experience" },
    { id: "inacap", label: "INACAP (Ing. Informática)", type: "education", group: "experience" },
    { id: "portfolio-proj", label: "PortfolioMedalcode", type: "project", group: "projects" },
    { id: "matrixcalc-proj", label: "MatrixCalc Pro", type: "project", group: "projects" },
  ];

  const edges = [
    { source: "jonatthan", target: "python", label: "Experto" },
    { source: "jonatthan", target: "sql", label: "Avanzado" },
    { source: "jonatthan", target: "powerbi", label: "Especialista" },
    { source: "jonatthan", target: "astro", label: "Core Stack" },
    { source: "jonatthan", target: "soprole", label: "Práctica Profesional" },
    { source: "jonatthan", target: "inacap", label: "Último Año" },
    { source: "soprole", target: "powerbi", label: "Migración 22 Reportes" },
    { source: "soprole", target: "sql", label: "Consistencia Datos" },
    { source: "portfolio-proj", target: "astro", label: "SSG Framework" },
    { source: "portfolio-proj", target: "docker", label: "Contenerización" },
    { source: "matrixcalc-proj", target: "react", label: "UI Engine" },
    { source: "django", target: "python", label: "Backend Core" },
    { source: "aws", target: "docker", label: "Cloud Deploy" },
  ];

  return new Response(
    JSON.stringify({
      status: "success",
      nodesCount: nodes.length,
      edgesCount: edges.length,
      nodes,
      edges,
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
