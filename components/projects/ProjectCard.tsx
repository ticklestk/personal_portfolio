"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ProjectEntry } from "@/lib/types";
import { ExternalLink } from "lucide-react";
import { IconGithub } from "@/components/ui/brand-icons";

interface ProjectCardProps {
  project: ProjectEntry;
  index: number;
}

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 20, delay: i * 0.045 },
  }),
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const reduced = useReducedMotion();

  const repoIsReal = project.repoUrl && project.repoUrl !== "#";
  const demoIsReal = project.demoUrl && project.demoUrl !== "#";

  return (
    <motion.div
      className="glass rounded-3xl flex flex-col gap-0 group cursor-default overflow-hidden"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={reduced ? undefined : { y: -5, scale: 1.01 }}
    >
      {/* Animated top accent stripe */}
      <div className="relative h-[3px] w-full overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-aurora-violet via-aurora-rose to-aurora-violet origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: index * 0.08 + 0.2, ease: "easeOut" }}
        />
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        {/* Project name */}
        <h3 className="font-[family-name:var(--font-clash)] font-semibold text-lg text-foreground leading-tight">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>

        {/* Stack badges */}
        <motion.div
          className="flex flex-wrap gap-1.5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {project.stack.map((tech, i) => (
            <motion.span
              key={tech}
              custom={i}
              variants={reduced ? undefined : badgeVariants}
              className="text-[11px] px-2.5 py-0.5 rounded-full bg-aurora-violet/10 text-aurora-violet border border-aurora-violet/20 hover:bg-aurora-violet/20 hover:border-aurora-violet/40 transition-colors duration-150 cursor-default font-mono"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Action row — pushed to bottom */}
        <div className="mt-auto pt-3 border-t border-white/8 flex gap-3 items-center">
          {/* Repo icon */}
          {repoIsReal ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source"
              className="text-muted-foreground hover:text-aurora-violet transition-colors duration-200"
            >
              <IconGithub className="w-4 h-4" />
            </a>
          ) : (
            <span
              className="text-muted-foreground/25 cursor-not-allowed"
              aria-label="Source unavailable"
              title="Coming soon"
            >
              <IconGithub className="w-4 h-4" />
            </span>
          )}

          {/* Demo icon — always rendered, greyed if no live demo */}
          {demoIsReal ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View demo"
              className="text-muted-foreground hover:text-aurora-rose transition-colors duration-200"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <span
              className="text-muted-foreground/25 cursor-not-allowed"
              aria-label="Demo unavailable"
              title="No live demo"
            >
              <ExternalLink className="w-4 h-4" />
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
