import { describe, it, expect } from "vitest";

const slugifyHeading = (text: string) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

describe("Table of Contents Heading Utilities", () => {
  it("should slugify standard heading text", () => {
    expect(slugifyHeading("Getting Started with Astro")).toBe("getting-started-with-astro");
  });

  it("should handle special characters and punctuation", () => {
    expect(slugifyHeading("What's New in v5.0?")).toBe("whats-new-in-v50");
  });

  it("should handle Spanish accented characters and spaces", () => {
    expect(slugifyHeading("Introducción a la Arquitectura")).toBe("introduccin-a-la-arquitectura");
  });

  it("should handle empty or whitespace-only inputs", () => {
    expect(slugifyHeading("")).toBe("");
    expect(slugifyHeading("   ")).toBe("");
  });
});
