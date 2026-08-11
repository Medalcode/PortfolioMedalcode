import { test, expect } from "@playwright/test";

test.describe("PortfolioMedalcode E2E & Visual Regression Suite", () => {
  test("Homepage loads successfully with title and telemetry components", async ({ page }) => {
    await page.goto("/es/");
    await expect(page).toHaveTitle(/Jonatthan Medalla/i);

    // Verify Telemetry Dashboard
    const telemetry = page.locator("[data-ai-chat-root]");
    await expect(telemetry).toBeVisible();
  });

  test("API Endpoints return 200 OK and valid JSON data", async ({ request }) => {
    const profileRes = await request.get("/api/v1/profile.json");
    expect(profileRes.status()).toBe(200);

    const profileJson = await profileRes.json();
    expect(profileJson.data.name).toBe("Jonatthan Medalla");

    const graphRes = await request.get("/api/v1/graph.json");
    expect(graphRes.status()).toBe(200);

    const graphJson = await graphRes.json();
    expect(graphJson.status).toBe("success");
    expect(Array.isArray(graphJson.nodes)).toBe(true);
  });
});
