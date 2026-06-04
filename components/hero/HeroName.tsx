"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const charVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)", rotateX: -30 },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    rotateX: 0,
    transition: { type: "spring" as const, stiffness: 120, damping: 18 },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.1 },
  },
};

export function HeroName() {
  const reduced = useReducedMotion();

  const tayChars = Array.from("Tay");
  const kaiChars = Array.from("Kai.");

  return (
    <motion.h1
      className="font-[family-name:var(--font-clash)] font-semibold leading-none tracking-tight"
      style={{ perspective: 800 }}
      variants={reduced ? undefined : containerVariants}
      initial={reduced ? false : "hidden"}
      animate="visible"
    >
      {/* "Tay" — same aurora shimmer as "Kai." */}
      <span className="inline-block">
        {tayChars.map((char, i) => (
          <motion.span
            key={i}
            className="inline-block text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] aurora-text-shimmer"
            variants={reduced ? undefined : charVariants}
            whileHover={reduced ? undefined : { y: -8, scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 20 } }}
          >
            {char}
          </motion.span>
        ))}
      </span>

      <span className="inline-block mx-[0.2em]" />

      {/* "Kai." — animated aurora gradient, per-character */}
      <span className="inline-block">
        {kaiChars.map((char, i) => (
          <motion.span
            key={i}
            className="inline-block text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] aurora-text-shimmer"
            variants={reduced ? undefined : charVariants}
            whileHover={reduced ? undefined : { y: -8, scale: 1.08, transition: { type: "spring", stiffness: 400, damping: 20 } }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </motion.h1>
  );
}
