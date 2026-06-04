"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSubtitle() {
  const reduced = useReducedMotion();

  return (
    <motion.p
      className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl text-center leading-relaxed"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring" as const, stiffness: 90, damping: 20, delay: 0.35 }}
    >
      NUS Business Analytics · GovTech Data Engineer · Incoming GIC Quant Strategy
    </motion.p>
  );
}
