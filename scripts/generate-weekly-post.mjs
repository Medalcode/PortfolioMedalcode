import fs from "node:fs";
import path from "node:path";

const QUEUE_PATH = path.resolve("content/editorial-queue.json");
const ES_DIR = path.resolve("src/content/blog/es");
const EN_DIR = path.resolve("src/content/blog/en");
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("Missing GEMINI_API_KEY environment variable.");
  process.exit(1);
}

const queue = JSON.parse(fs.readFileSync(QUEUE_PATH, "utf8"));
const item = queue.find((t) => t.status === "pending");

if (!item) {
  console.log("No pending topics left in content/editorial-queue.json.");
  process.exit(0);
}

const today = new Date().toISOString().slice(0, 10);

async function generateMarkdown(lang) {
  const isEs = lang === "es";
  const title = isEs ? item.titleEs : item.titleEn;
  const prompt = isEs
    ? `Escribe un artículo técnico en español para un blog de ingeniería en Astro (solo el cuerpo Markdown, sin frontmatter, sin envolver en bloques \`\`\`markdown).
Título: "${title}"
Pilar: ${item.pillar}
Enfoque: ${item.focus}
Reglas estrictas:
- No inventes cifras, métricas, porcentajes ni experiencia laboral que no sea general.
- Usa tono práctico, claro y profesional.
- Incluye entre 3 y 5 secciones con encabezados ## y al menos un ejemplo de código o pseudocódigo útil.
- Extensión aproximada: 500 a 800 palabras.
- Cierra con una breve conclusión.`
    : `Write a technical blog post in English for an Astro engineering blog (Markdown body only, no frontmatter, do not wrap in \`\`\`markdown fences).
Title: "${title}"
Pillar: ${item.pillar}
Focus: ${item.focus}
Strict rules:
- Do not fabricate metrics, percentages, or specific employment claims.
- Keep a practical, clear, professional tone.
- Include 3 to 5 sections with ## headings and at least one useful code or pseudocode example.
- Target length: 500 to 800 words.
- Close with a short conclusion.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5 },
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini API error (${res.status}): ${await res.text()}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error(`Empty Gemini response for ${lang}`);
  return text.replace(/^```(?:markdown|md)?\s*/i, "").replace(/\s*```$/, "");
}

function buildFileContent({ title, description, tags, body }) {
  const safeTitle = title.replace(/"/g, '\\"');
  const safeDesc = description.replace(/"/g, '\\"');
  const tagsYaml = tags.map((t) => `  - "${t}"`).join("\n");
  return `---
title: "${safeTitle}"
author: "Jonatthan Medalla"
description: "${safeDesc}"
image:
  url: "/images/blogimage.webp"
  alt: "${safeTitle}"
pubDate: ${today}
tags:
${tagsYaml}
---

${body}
`;
}

const [bodyEs, bodyEn] = await Promise.all([
  generateMarkdown("es"),
  generateMarkdown("en"),
]);

fs.mkdirSync(ES_DIR, { recursive: true });
fs.mkdirSync(EN_DIR, { recursive: true });

fs.writeFileSync(
  path.join(ES_DIR, `${item.slug}.md`),
  buildFileContent({
    title: item.titleEs,
    description: item.focus,
    tags: item.tags,
    body: bodyEs,
  }),
  "utf8"
);

fs.writeFileSync(
  path.join(EN_DIR, `${item.slug}.md`),
  buildFileContent({
    title: item.titleEn,
    description: item.focus,
    tags: item.tags,
    body: bodyEn,
  }),
  "utf8"
);

item.status = "drafted";
item.draftedAt = today;
fs.writeFileSync(QUEUE_PATH, JSON.stringify(queue, null, 2) + "\n", "utf8");

console.log(`Generated weekly blog draft: ${item.slug} (ES & EN)`);
