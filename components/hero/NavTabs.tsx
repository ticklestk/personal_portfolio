"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GraduationCap, Briefcase, Kanban, Mail, type LucideIcon } from "lucide-react";
import type { SectionKey } from "@/lib/types";

const tabs: { key: SectionKey; label: string; icon: LucideIcon }[] = [
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "projects", label: "Projects", icon: Kanban },
  { key: "contact", label: "Contact", icon: Mail },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.55 } },
};

const tabVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 220, damping: 22 },
  },
};

interface NavTabsProps {
  activeSection: SectionKey | null;
  onSelect: (key: SectionKey) => void;
}

export function NavTabs({ activeSection, onSelect }: NavTabsProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="mt-8 flex gap-2 flex-wrap justify-center"
      variants={reduced ? undefined : containerVariants}
      initial={reduced ? false : "hidden"}
      animate="visible"
    >
      {tabs.map(({ key, label, icon: Icon }) => {
        const isActive = activeSection === key;

        return (
          <motion.button
            key={key}
            onClick={() => onSelect(key)}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium overflow-hidden cursor-pointer"
            style={{
              background: "oklch(1 0 0 / 75%)",
              backdropFilter: "blur(16px)",
              border: "1px solid oklch(0.82 0.02 270)",
            }}
            variants={reduced ? undefined : tabVariants}
            whileHover={reduced ? undefined : { scale: 1.06, y: -2 }}
            whileTap={reduced ? undefined : { scale: 0.95 }}
            transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}
          >
            {/* Sliding active pill — shared layoutId so it glides between tabs */}
            {isActive && (
              <motion.div
                layoutId="nav-active-pill"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.48 0.15 258 / 14%), oklch(0.52 0.12 5 / 10%))",
                  border: "1px solid oklch(0.48 0.15 258 / 40%)",
                  boxShadow: "0 0 14px oklch(0.48 0.15 258 / 12%)",
                }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}

            <Icon
              className={`w-3.5 h-3.5 relative z-10 transition-colors duration-200 ${
                isActive ? "text-aurora-violet" : "text-muted-foreground"
              }`}
            />
            <span
              className={`relative z-10 transition-colors duration-200 ${
                isActive ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {label}
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}
