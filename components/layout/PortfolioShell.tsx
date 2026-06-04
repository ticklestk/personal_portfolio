"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/about/AboutSection";
import { RoomScrollSection } from "@/components/ui/RoomScrollSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { EducationSection } from "@/components/education/EducationSection";
import { TopNav } from "./TopNav";

function RoomCaption() {
  const reduced = useReducedMotion();
  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 py-16 px-6">
      <motion.p
        className="font-[family-name:var(--font-clash)] text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-muted-foreground italic"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        Here&apos;s a room that&apos;s everything about me.
      </motion.p>
      <motion.div
        className="text-muted-foreground/60"
        animate={reduced ? {} : { y: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </div>
  );
}

export function PortfolioShell() {
  return (
    <main className="min-h-screen bg-background">
      <TopNav />
      <section id="hero">
        <HeroSection />
      </section>
      <AboutSection />
      <RoomCaption />
      <RoomScrollSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
    </main>
  );
}
