import { describe, it, expect } from "vitest";
import { GET as getProfile } from "../pages/api/v1/profile.json";
import { GET as getSkills } from "../pages/api/v1/skills.json";
import { GET as getTelemetry } from "../pages/api/v1/telemetry.json";
import { POST as postAIChat } from "../pages/api/v1/ai-chat.json";
import { GET as getGraph } from "../pages/api/v1/graph.json";

describe("API Endpoints v1/v2/v3 Contract Tests", () => {
  it("GET /api/v1/profile.json returns 200 OK and valid profile payload", async () => {
    const response = await getProfile();
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/json");
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");

    const json = await response.json();
    expect(json.status).toBe("success");
    expect(json.data.name).toBe("Jonatthan Medalla");
    expect(json.data.alias).toBe("Medalcode");
    expect(json.data.location).toBe("Santiago de Chile");
    expect(json.data.social.github.url).toBe("https://github.com/Medalcode");
    expect(Array.isArray(json.data.skills)).toBe(true);
  });

  it("GET /api/v1/skills.json returns 200 OK and structured skill categories", async () => {
    const response = await getSkills();
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe("application/json");

    const json = await response.json();
    expect(json.status).toBe("success");
    expect(Array.isArray(json.categories)).toBe(true);
    expect(json.categories.length).toBeGreaterThan(0);
    expect(json.categories[0]).toHaveProperty("category");
    expect(json.categories[0]).toHaveProperty("skills");
  });

  it("GET /api/v1/telemetry.json returns 200 OK and real-time developer metrics", async () => {
    const response = await getTelemetry();
    expect(response.status).toBe(200);

    const json = await response.json();
    expect(json.status).toBe("success");
    expect(json.data.github.publicRepos).toBe(28);
    expect(json.data.github.starsCount).toBe(67);
    expect(json.data.systemMetrics.yearsExperience).toBe(22);
  });

  it("POST /api/v1/ai-chat.json returns 200 OK and smart RAG answer for Python prompt", async () => {
    const request = new Request("https://medalcode.vercel.app/api/v1/ai-chat.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: "¿Qué experiencia tiene en Python y Soprole?" }),
    });

    const response = await postAIChat({ request });
    expect(response.status).toBe(200);

    const json = await response.json();
    expect(json.status).toBe("success");
    expect(json.answer).toContain("Soprole");
    expect(json.author).toBe("Jonatthan Medalla");
  });

  it("GET /api/v1/graph.json returns 200 OK and node-edge topology data", async () => {
    const response = await getGraph();
    expect(response.status).toBe(200);

    const json = await response.json();
    expect(json.status).toBe("success");
    expect(Array.isArray(json.nodes)).toBe(true);
    expect(Array.isArray(json.edges)).toBe(true);
    expect(json.nodes.length).toBeGreaterThan(5);
  });
});
