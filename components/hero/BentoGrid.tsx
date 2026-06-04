"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GraduationCap, Briefcase, Kanban, Mail } from "lucide-react";
import type { MouseEvent } from "react";

const tiles = [
  {
    label: "Education",
    href: "#education",
    icon: GraduationCap,
    description: "NUS · Hwa Chong",
    span: "col-span-1",
    accentFrom: "from-aurora-violet/30",
    accentTo: "to-aurora-rose/10",
    iconGlow: "group-hover:shadow-[0_0_16px_var(--aurora-violet)]",
  },
  {
    label: "Experience",
    href: "#experience",
    icon: Briefcase,
    description: "GovTech · GIC",
    span: "col-span-1",
    accentFrom: "from-aurora-rose/30",
    accentTo: "to-aurora-violet/10",
    iconGlow: "group-hover:shadow-[0_0_16px_var(--aurora-rose)]",
  },
  {
    label: "Projects",
    href: "#projects",
    icon: Kanban,
    description: "5 projects",
    span: "col-span-2 sm:col-span-1",
    accentFrom: "from-aurora-violet/25",
    accentTo: "to-aurora-rose/15",
    iconGlow: "group-hover:shadow-[0_0_16px_var(--aurora-violet)]",
  },
  {
    label: "Contact",
    href: "#contact",
    icon: Mail,
    description: "Get in touch",
    span: "col-span-2 sm:col-span-1",
    accentFrom: "from-aurora-rose/25",
    accentTo: "to-aurora-violet/10",
    iconGlow: "group-hover:shadow-[0_0_16px_var(--aurora-rose)]",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.5 } },
};

const tileVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 200, damping: 22 },
  },
};

function BentoTile({
  label,
  href,
  icon: Icon,
  description,
  span,
  accentFrom,
  accentTo,
  iconGlow,
  reduced,
}: (typeof tiles)[number] & { reduced: boolean }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightBackground = useMotionTemplate`radial-gradient(140px circle at ${mouseX}px ${mouseY}px, oklch(0.52 0.26 287 / 12%), transparent 80%)`;

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.a
      key={label}
      href={href}
      className={`${span} relative overflow-hidden rounded-2xl cursor-pointer group`}
      style={{ background: "oklch(1 0 0 / 6%)", backdropFilter: "blur(12px)", border: "1px solid oklch(0.52 0.26 287 / 25%)" }}
      variants={reduced ? undefined : tileVariants}
      whileHover={reduced ? undefined : { y: -4, scale: 1.02, borderColor: "oklch(0.52 0.26 287 / 55%)" }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring" as const, stiffness: 400, damping: 25 }}
      onMouseMove={reduced ? undefined : handleMouseMove}
    >
      {/* Spotlight follow effect */}
      {!reduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          style={{ background: spotlightBackground }}
        />
      )}

      {/* Static gradient accent */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accentFrom} ${accentTo} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />

      <div className="relative z-10 p-5 flex flex-col gap-3">
        <div
          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accentFrom} ${accentTo} flex items-center justify-center ring-1 ring-white/10 transition-all duration-300 ${iconGlow}`}
        >
          <Icon className="w-4 h-4 text-foreground/80 group-hover:text-foreground transition-colors duration-200" />
        </div>
        <div>
          <p className="font-[family-name:var(--font-clash)] font-semibold text-sm text-foreground">
            {label}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
    </motion.a>
  );
}

export function BentoGrid() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl"
      variants={reduced ? undefined : containerVariants}
      initial={reduced ? false : "hidden"}
      animate="visible"
    >
      {tiles.map((tile) => (
        <BentoTile key={tile.label} {...tile} reduced={reduced} />
      ))}
    </motion.div>
  );
}
