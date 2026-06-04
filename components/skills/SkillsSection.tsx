"use client";

import { motion } from "framer-motion";
import { Code2, Boxes, Wrench, type LucideIcon } from "lucide-react";
import { skills } from "@/lib/data/skills";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const categoryIcons: Record<string, LucideIcon> = {
  Languages: Code2,
  "Libraries & Frameworks": Boxes,
  "Tools & Platforms": Wrench,
};

export function SkillsSection() {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id="skills">
      <h2 className="font-[family-name:var(--font-clash)] text-4xl sm:text-5xl font-semibold mb-10 aurora-text">
        Skills
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skills.map((cat, i) => {
          const Icon = categoryIcons[cat.name] ?? Code2;
          return (
            <motion.div
              key={cat.name}
              className={`glass-hover rounded-2xl p-6 flex flex-col gap-5 ${
                cat.skills.length > 12 ? "sm:col-span-2" : ""
              }`}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-aurora-violet/10 border border-aurora-violet/20">
                  <Icon className="w-5 h-5 text-aurora-violet" />
                </span>
                <h3 className="font-[family-name:var(--font-clash)] text-xl font-semibold text-foreground">
                  {cat.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="text-sm font-mono px-3 py-1.5 rounded-lg bg-aurora-violet/8 text-foreground/80 border border-aurora-violet/15 transition-colors duration-200 hover:bg-aurora-violet/15 hover:text-aurora-violet hover:border-aurora-violet/30"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
