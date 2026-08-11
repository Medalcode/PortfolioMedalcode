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
    es: "Analista Programador & Desarrollador Full Stack / Analista de Datos",
    en: "Programmer Analyst & Full Stack Developer / Data Analyst",
  },
  bio: {
    es: "Analista Programador con más de 22 años de trayectoria en TI, combinando desarrollo full stack con habilidades en SQL, Python y Power BI.",
    en: "Programmer Analyst with over 22 years of IT experience, combining full stack development with skills in SQL, Python, and Power BI.",
  },
  location: "Santiago de Chile",
  timezone: "UTC-04:00",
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
