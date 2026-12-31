// src/shared/utils/profile.ts
/**
 * Centralized Single Source of Truth for Jonatthan Medalla (Medalcode) Profile Data
 * Positioning: Blue Team / SOC Analyst / Defensive Cybersecurity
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
    es: "Ingeniero en Informática | Blue Team & Ciberseguridad Defensiva",
    en: "Computer Engineer | Blue Team & Defensive Cybersecurity",
  },
  bio: {
    es: "Ingeniero en Informática enfocado en ciberseguridad defensiva, análisis de incidentes, seguridad de redes y automatización de controles de seguridad. Combinó más de 13 años de experiencia en telecomunicaciones y análisis técnico con desarrollo de software.",
    en: "Computer Engineer focused on defensive cybersecurity, incident analysis, network security and security automation. Combines over 13 years of telecommunications and technical troubleshooting experience with software development.",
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
    "FastAPI",
    "TypeScript",
    "React",
    "SQL",
    "Git",
    "REST APIs",
    "Power BI",
    "Power Automate",
    "Linux",
    "Docker",
    "TCP/IP",
    "DNS",
    "Network Analysis",
    "Security Controls",
    "Log Analysis",
    "Incident Response",
    "Security Automation",
    "Machine Learning",
  ],
};