// src/shared/utils/profile.ts
/**
 * Centralized Single Source of Truth for Jonatthan Medalla (Medalcode) Profile Data
 */

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  icon: string;
}

export interface ProfileInfo {
  name: string;
  alias: string;
  title: {
    es: string;
    en: string;
  };
  bio: {
    es: string;
    en: string;
  };
  location: string;
  timezone: string;
  email: string;
  website: string;
  avatarUrl: string;
  social: {
    github: SocialLink;
    linkedin: SocialLink;
    twitter: SocialLink;
  };
  skills: string[];
}

export const PROFILE_DATA: ProfileInfo = {
  name: "Jonatthan Medalla",
  alias: "Medalcode",
  title: {
    es: "Ingeniero en Informática | IA Aplicada, Automatización y Datos",
    en: "Computer Engineer | Applied AI, Automation and Data",
  },
  bio: {
    es: "Ingeniero en Informática especializado en IA aplicada, automatización de procesos y datos / BI, con más de 13 años analizando sistemas y datos con SQL.",
    en: "Computer engineer specialised in applied AI, process automation and data / BI, with over 13 years analysing systems and data with SQL.",
  },
  location: "Santiago de Chile",
  timezone: "America/Santiago",
  email: "jonatthan.medalla@gmail.com",
  website: "https://medalcode.vercel.app",
  avatarUrl: "https://avatars.githubusercontent.com/u/152304407?v=4",
  social: {
    github: {
      platform: "GitHub",
      url: "https://github.com/Medalcode",
      handle: "Medalcode",
      icon: "github",
    },
    linkedin: {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/medalcode/",
      handle: "in/medalcode",
      icon: "linkedin",
    },
    twitter: {
      platform: "X / Twitter",
      url: "https://x.com/TryH4rdGame",
      handle: "@TryH4rdGame",
      icon: "x",
    },
  },
  skills: [
    "Python",
    "JavaScript",
    "TypeScript",
    "SQL",
    "PL/SQL",
    "Power BI",
    "Astro",
    "React",
    "Django",
    "Node.js",
    "AWS",
    "TailwindCSS",
    "Docker",
    "Git",
  ],
};
