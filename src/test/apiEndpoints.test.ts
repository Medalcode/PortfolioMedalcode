import { describe, it, expect } from "vitest";
import { GET as getProfile } from "../pages/api/v1/profile.json";
import { GET as getSkills } from "../pages/api/v1/skills.json";

describe("API Endpoints v1 Contract Tests", () => {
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
});
