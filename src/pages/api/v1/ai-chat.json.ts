import { PROFILE_DATA } from "@shared/utils/profile";

export async function GET() {
  return new Response(
    JSON.stringify({
      status: "success",
      service: "AI Knowledge Assistant RAG Endpoint",
      author: PROFILE_DATA.name,
      description: "Query this endpoint via POST { prompt: string } or use the interactive chatbot widget on the homepage.",
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}

export async function POST({ request }: { request: Request }) {
  try {
    const body = await request.json();
    const prompt = (body.prompt || "").toString().trim().toLowerCase();

    if (!prompt) {
      return new Response(
        JSON.stringify({
          status: "error",
          message: "Prompt body field is required.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    let answer = "";

    if (prompt.includes("python") || prompt.includes("sql") || prompt.includes("datos") || prompt.includes("data")) {
      answer = `Jonatthan Medalla cuenta con sólida experiencia en **Python, SQL y Análisis de Datos**. Posee conocimientos avanzados en desarrollo full stack, automatización y visualización en Power BI. En el área de Consistencia de Datos lideró la migración de 22 reportes críticos hacia tableros interactivos corporativos.`;
    } else if (prompt.includes("practica") || prompt.includes("práctica") || prompt.includes("empresa") || prompt.includes("internship") || prompt.includes("experiencia")) {
      answer = `En su trayectoria profesional en Consistencia de Datos, Jonatthan automatizó y migró exitosamente **22 reportes operativos de Excel a tableros dinámicos en Power BI**, mejorando sustancialmente la consistencia de datos y la toma de decisiones gerenciales.`;
    } else if (prompt.includes("estudios") || prompt.includes("inacap") || prompt.includes("educacion") || prompt.includes("educación") || prompt.includes("titulo") || prompt.includes("título")) {
      answer = `Jonatthan cursa actualmente el 7mo semestre de **Ingeniería en Informática en INACAP** (2023 - Presente), es **Analista Programador** (INACAP, 2024) y **Técnico en Telecomunicaciones** (2002). Posee certificaciones en AWS (Cloud Quest & Generative AI), Google Cloud y Excel Avanzado.`;
    } else if (prompt.includes("astro") || prompt.includes("frontend") || prompt.includes("react") || prompt.includes("tailwind")) {
      answer = `Jonatthan es experto en **Astro 5, React, Preact, Tailwind CSS v4 y TypeScript**. Ha construido esta plataforma con arquitectura de islas, endpoints API OpenAPI 3.0, animaciones nativas y 48+ pruebas unitarias automatizadas.`;
    } else if (prompt.includes("ciberseguridad") || prompt.includes("seguridad") || prompt.includes("privia") || prompt.includes("equiscan") || prompt.includes("netops")) {
      answer = `Jonatthan cuenta con proyectos y conocimientos en **Ciberseguridad y Redes**, destacando herramientas como Privia (protección de datos), NetOpsToolkit (auditoría de red) y EquiScan (escaneo de infraestructura).`;
    } else {
      answer = `Jonatthan Medalla (${PROFILE_DATA.alias}) es **Analista Programador & Desarrollador Full Stack / Analista de Datos** con más de 22 años de experiencia en TI. Domina Python, SQL, Power BI, Astro, React, Django y AWS. ¿Te gustaría saber más sobre sus proyectos o su trayectoria académica?`;
    }

    return new Response(
      JSON.stringify({
        status: "success",
        prompt: body.prompt,
        answer,
        author: PROFILE_DATA.name,
        timestamp: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({
        status: "error",
        message: "Invalid request payload.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
