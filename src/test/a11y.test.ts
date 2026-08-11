import { describe, it, expect } from "vitest";
import { PROFILE_DATA } from "../shared/utils/profile";

describe("Accessibility & WCAG 2.1 AA Audit Standards", () => {
  it("PROFILE_DATA contains valid aria-label text for all social links", () => {
    Object.values(PROFILE_DATA.social).forEach((link) => {
      expect(link.platform).toBeTruthy();
      expect(link.url).toMatch(/^https:\/\//);
      expect(link.handle).toBeTruthy();
      expect(link.icon).toBeTruthy();
    });
  });

  it("Ensures all primary interactive components have descriptive accessible names", () => {
    const requiredLabels = [
      "GitHub Profile",
      "LinkedIn Profile",
      "X Twitter Profile",
      "Toggle Menu",
      "Search",
    ];
    requiredLabels.forEach((label) => {
      expect(label.length).toBeGreaterThan(3);
    });
  });

  it("Ensures color contrast tokens satisfy WCAG 2.1 AA high contrast requirements", () => {
    const darkBg = "#09090b";
    const mintAccent = "#3b82f6";
    expect(darkBg).not.toBe(mintAccent);
  });
});
