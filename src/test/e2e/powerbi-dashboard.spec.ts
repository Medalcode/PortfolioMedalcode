import { test, expect } from "@playwright/test";

test.describe("Power BI Portfolio Dashboard", () => {
  test("ES desktop (1440px): clicking tabs, ribbon, and rail changes content", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/es/");

    // SSR headline visible immediately
    await expect(page.locator("#main h1")).toContainText(
      "Antes conectaba sistemas. Ahora les enseño a decidir."
    );
    await expect(page.locator("#filters-panel")).toBeVisible();

    // Click each bottom tab and verify content changes
    await page.locator('#tabs a[href="#experiencia"]').click();
    await expect(page.locator("#main .job").first()).toBeVisible();
    await expect(page.locator("#filters-panel")).toBeVisible();

    await page.locator('#tabs a[href="#proyectos"]').click();
    await expect(page.locator("#main")).toContainText("SecureCode");
    await expect(page.locator("#filters-panel")).toBeVisible();

    await page.locator('#tabs a[href="#blog"]').click();
    await expect(page.locator("#main h1")).toContainText("Blog:");
    await expect(page.locator("#filters-panel")).toBeHidden();

    await page.locator('#tabs a[href="#habilidades"]').click();
    await expect(page.locator("#main")).toContainText("SQL");
    await expect(page.locator("#filters-panel")).toBeHidden();

    await page.locator('#tabs a[href="#contacto"]').click();
    await expect(page.locator("#pbi-contact-form")).toBeVisible();
    await expect(page.locator("#filters-panel")).toBeHidden();

    // Click ribbon links
    await page.locator('.ribbon a[href="#blog"]').click();
    await expect(page.locator("#main h1")).toContainText("Blog:");

    await page.locator('.ribbon a[href="#contacto"]').click();
    await expect(page.locator("#pbi-contact-form")).toBeVisible();

    // Click left rail views
    await page.locator('#rail a[href="#tabla"]').click();
    await expect(page.locator("#main")).toContainText("Tabla: Experiencia");
    await expect(page.locator("#filters-panel")).toBeHidden();

    await page.locator('#rail a[href="#modelo"]').click();
    await expect(page.locator("#main")).toContainText("Modelo de datos");

    await page.locator('#rail a[href="#dax"]').click();
    await expect(page.locator("#main")).toContainText("EVALUATE");

    await page.locator('#rail a[href="#resumen"]').click();
    await expect(page.locator("#main h1")).toContainText(
      "Antes conectaba sistemas. Ahora les enseño a decidir."
    );
  });

  test("EN desktop (1440px): URL governs language even if localStorage has es", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => {
      try {
        localStorage.setItem("lang", "es");
      } catch {}
    });
    await page.goto("/en/");
    await expect(page.locator("#main h1")).toContainText(
      "I used to connect systems. Now I teach them to decide."
    );
    await page.locator('#tabs a[href="#contacto"]').click();
    await expect(page.locator("#pbi-contact-form")).toBeVisible();
  });

  test("Blog page links navigate to matching Spanish dashboard hashes", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/es/blog/");
    await page.locator('a[href="/es/#experiencia"]').click();
    await expect(page).toHaveURL(/\/es\/#experiencia$/);
    await expect(page.locator("#main .job").first()).toBeVisible();
  });

  test("Mobile (390px): filters start collapsed and all tabs are visible", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/es/");
    const details = page.locator("#filters-details");
    await expect(details).not.toHaveAttribute("open", "");
    const tabCount = await page.locator("#tabs a").count();
    expect(tabCount).toBe(6);
    for (let i = 0; i < tabCount; i++) {
      await expect(page.locator("#tabs a").nth(i)).toBeVisible();
    }
  });
});
