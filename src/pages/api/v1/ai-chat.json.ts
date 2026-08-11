import { PROFILE_DATA } from "@shared/utils/profile";

export async function POST({ request }: { request: Request }) {
  try {
    const body = await request.json();
    const prompt = (body.prompt || "").toString().trim().toLowerCase();

    if (!prompt) {
      return new Response(
        JSON.stringify({
          status: "error",
          message: "Prompt prompt body field is required.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    let answer = "";

    if (prompt.includes("python") || prompt.includes("sql") || prompt.includes("datos") || prompt.includes("data")) {
      answer = `Jonatthan Medalla cuenta con sólida experiencia en **Python, SQL y Análisis de Datos**. Posee conocimientos avanzados en desarrollo full stack y visualización en Power BI. Durante su práctica profesional en Soprole lideró la migración de 22 reportes críticos en Excel hacia Power BI, reduciendo significativamente la deuda técnica del área de Consistencia de Datos.`;
    } else if (prompt.includes("soprole") || prompt.includes("practica") || prompt.includes("práctica") || prompt.includes("internship")) {
      answer = `En **Soprole**, Jonatthan desempeñó su práctica profesional donde automatizó y migró exitosamente **22 reportes operativos de Excel a tableros dinámicos en Power BI**, mejorando la consistencia de datos y la toma de decisiones gerenciales.`;
    } else if (prompt.includes("estudios") || prompt.includes("inacap") || prompt.includes("educacion") || prompt.includes("educación")) {
      answer = `Jonatthan se encuentra cursando el último año de **Ingeniería en Informática en INACAP** (2023 - Presente), ostenta el título de **Analista Programador** (INACAP, 2024) y **Técnico en Telecomunicaciones** (2002). Posee certificaciones en AWS (Cloud Quest & Generative AI), Google Cloud y Excel Avanzado.`;
    } else if (prompt.includes("astro") || prompt.includes("frontend") || prompt.includes("react") || prompt.includes("tailwind")) {
      answer = `Jonatthan es experto en **Astro 5, React, Preact, Tailwind CSS v4 y TypeScript**. Ha construido esta plataforma con arquitectura de islas, endpoints API OpenAPI 3.0, animaciones nativas y 40+ pruebas unitarias automatizadas.`;
    } else {
      answer = `Jonatthan Medalla (${PROFILE_DATA.alias}) es **Analista Programador & Desarrollador Full Stack / Analista de Datos** con más de 22 años de experiencia en TI. Domina Python, SQL, Power BI, Astro, React, Django y AWS. ¿Te gustaría saber más sobre sus proyectos o su experiencia en Soprole?`;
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
