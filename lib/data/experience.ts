import type { ExperienceEntry } from "@/lib/types";

export const experience: ExperienceEntry[] = [
  {
    company: "GovTech Singapore",
    role: "Data Engineer",
    period: "Dec 2025 – Present",
    description:
      "Building and maintaining ETL pipelines, agentic workflows, and analytics dashboards at GovTech.",
    tags: ["LangChain", "Databricks", "PySpark", "SQL", "LLMs", "Tableau", "Agentic AI"],
    logoSrc: "/images/govtech-logo.png",
  },
  {
    company: "NUS School of Computing",
    role: "Python Teaching Assistant",
    period: "Jun 2025 – Nov 2025",
    description:
      "Taught weekly Python tutorials for 20+ students, covering data structures, algorithms, and problem-solving methodologies.",
    tags: ["Python", "Data Structures", "Algorithms", "Teaching"],
    logoSrc: "/images/nus-soc-logo.png",
  },
  {
    company: "Raffles Hall",
    role: "Fullstack Developer",
    period: "Jun 2025 – Present",
    description:
      "Designed and maintained applications, web tools, and bots to improve hall operations and student life across the full dev cycle.",
    tags: ["React", "Node.js", "Firebase", "Fullstack"],
    logoSrc: "/images/raffles-hall-logo.png",
  },
];
