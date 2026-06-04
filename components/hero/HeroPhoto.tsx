"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroPhoto() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mb-8"
      initial={reduced ? false : { opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring" as const, stiffness: 120, damping: 18, delay: 0.1 }}
    >
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-aurora-violet/30 to-aurora-rose/30 blur-xl scale-110" />
      {/* Photo */}
      <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-aurora-violet/50">
        <Image
          src="/images/profile.jpg"
          alt="Kai"
          fill
          className="object-cover"
          priority
        />
      </div>
    </motion.div>
  );
}
