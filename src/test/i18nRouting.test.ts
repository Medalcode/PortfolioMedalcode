import { describe, it, expect } from "vitest";

const getPostUrl = (slug: string, currentLang: string = "es") => {
  if (!slug) return "#";
  const [_, ...slugParts] = slug.split("/");
  const cleanSlug = slugParts.join("/");
  return `/${currentLang}/blog/posts/${cleanSlug}`;
};

const resolveLanguage = (langParam?: string) => {
  const supportedLanguages = ["es", "en"];
  if (langParam && supportedLanguages.includes(langParam)) {
    return langParam;
  }
  return "es"; // Default fallback
};

describe("i18n Routing Utilities", () => {
  describe("getPostUrl", () => {
    it("should format clean blog URL for Spanish locale", () => {
      const slug = "es/my-first-post";
      const url = getPostUrl(slug, "es");
      expect(url).toBe("/es/blog/posts/my-first-post");
    });

    it("should format clean blog URL for English locale", () => {
      const slug = "en/my-first-post";
      const url = getPostUrl(slug, "en");
      expect(url).toBe("/en/blog/posts/my-first-post");
    });

    it("should handle nested slug paths", () => {
      const slug = "es/tutorials/astro/guide";
      const url = getPostUrl(slug, "es");
      expect(url).toBe("/es/blog/posts/tutorials/astro/guide");
    });

    it("should return fallback '#' for empty slug", () => {
      expect(getPostUrl("", "es")).toBe("#");
    });
  });

  describe("resolveLanguage", () => {
    it("should resolve 'es' for Spanish locale", () => {
      expect(resolveLanguage("es")).toBe("es");
    });

    it("should resolve 'en' for English locale", () => {
      expect(resolveLanguage("en")).toBe("en");
    });

    it("should fall back to 'es' for unsupported language", () => {
      expect(resolveLanguage("fr")).toBe("es");
      expect(resolveLanguage(undefined)).toBe("es");
    });
  });
});
