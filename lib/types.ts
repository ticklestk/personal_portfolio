export type SectionKey =
  | "hero"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "contact";

export interface EducationEntry {
  school: string;
  degree: string;
  period: string;
  grade?: string;
  highlights: string[];
  tags: string[];
  logoSrc: string;
  logoAlt: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  tag?: string;
  logoSrc?: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}
