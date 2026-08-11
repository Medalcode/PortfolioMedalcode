import { describe, it, expect } from "vitest";
import { z } from "zod";

// Import or recreate schema definitions to validate Zod contract integrity
const projectsSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.object({
    url: z.string(),
    alt: z.string(),
  }),
  website: z.string().optional(),
  github: z.string().url().optional(),
  pubDate: z.date(),
  languages: z.array(z.string()),
});

const blogSchema = z.object({
  title: z.string(),
  author: z.string(),
  description: z.string(),
  image: z.object({
    url: z.string(),
    alt: z.string(),
  }),
  pubDate: z.date(),
  tags: z.array(z.string()),
  languages: z.array(z.string()).optional(),
});

const experienceSchema = z.object({
  title: z.string(),
  company: z.string(),
  date: z.string(),
  description: z.string(),
  order: z.number(),
});

describe("Content Collections Schemas", () => {
  describe("Projects Schema", () => {
    it("should validate a valid project entry", () => {
      const validProject = {
        title: "Test Project",
        description: "A cool project description",
        image: {
          url: "/images/project.webp",
          alt: "Project screenshot",
        },
        website: "https://example.com",
        github: "https://github.com/medalcode/project",
        pubDate: new Date("2024-01-01"),
        languages: ["ts", "astro"],
      };

      const result = projectsSchema.safeParse(validProject);
      expect(result.success).toBe(true);
    });

    it("should reject an invalid project with malformed GitHub URL", () => {
      const invalidProject = {
        title: "Bad Project",
        description: "Missing valid github url",
        image: { url: "/img.png", alt: "alt" },
        github: "not-a-valid-url",
        pubDate: new Date(),
        languages: ["ts"],
      };

      const result = projectsSchema.safeParse(invalidProject);
      expect(result.success).toBe(false);
    });
  });

  describe("Blog Schema", () => {
    it("should validate a valid blog entry", () => {
      const validBlog = {
        title: "Understanding Astro 5",
        author: "Jonatthan Medalla",
        description: "Deep dive into Astro 5 Islands",
        image: {
          url: "/images/blog.webp",
          alt: "Astro logo",
        },
        pubDate: new Date("2024-05-10"),
        tags: ["astro", "webdev"],
        languages: ["javascript", "ts"],
      };

      const result = blogSchema.safeParse(validBlog);
      expect(result.success).toBe(true);
    });

    it("should reject a blog post missing title", () => {
      const invalidBlog = {
        author: "Jonatthan Medalla",
        description: "No title provided",
        image: { url: "/img.png", alt: "alt" },
        pubDate: new Date(),
        tags: ["astro"],
      };

      const result = blogSchema.safeParse(invalidBlog);
      expect(result.success).toBe(false);
    });
  });

  describe("Experience Schema", () => {
    it("should validate a valid experience entry", () => {
      const validExperience = {
        title: "Senior Full Stack Developer",
        company: "Tech Corp",
        date: "2023 - Present",
        description: "Leading frontend team",
        order: 1,
      };

      const result = experienceSchema.safeParse(validExperience);
      expect(result.success).toBe(true);
    });

    it("should reject experience when order is not a number", () => {
      const invalidExperience = {
        title: "Developer",
        company: "Company",
        date: "2022",
        description: "Dev work",
        order: "first", // Should be number
      };

      const result = experienceSchema.safeParse(invalidExperience);
      expect(result.success).toBe(false);
    });
  });
});
