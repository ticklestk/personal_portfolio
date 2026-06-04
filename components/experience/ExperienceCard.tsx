"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ExperienceEntry } from "@/lib/types";

interface ExperienceCardProps {
  entry: ExperienceEntry;
  index: number;
}

export function ExperienceCard({ entry, index }: ExperienceCardProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="glass rounded-3xl p-6 flex flex-col sm:flex-row gap-6 items-start group"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={reduced ? undefined : { scale: 1.01 }}
    >
      {/* Logo column with glow + gradient border (mirrors EducationCard) */}
      {entry.logoSrc && (
        <div className="shrink-0">
          <div className="relative">
            {/* Glow halo on hover */}
            <div className="absolute inset-0 rounded-2xl bg-aurora-violet/20 blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {/* Gradient ring */}
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-aurora-violet/50 via-transparent to-aurora-rose/30 group-hover:from-aurora-violet group-hover:to-aurora-rose transition-all duration-500">
              <div className="rounded-[13px] bg-white w-[120px] h-[120px] flex items-center justify-center p-3">
                <Image
                  src={entry.logoSrc}
                  alt={`${entry.company} logo`}
                  width={120}
                  height={120}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div className="min-w-0">
            <h3 className="font-[family-name:var(--font-clash)] font-semibold text-lg text-foreground leading-tight">
              {entry.role}
            </h3>
            <p className="text-aurora-violet text-sm mt-0.5">{entry.company}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {entry.tag && (
              <span className="text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full bg-aurora-rose/15 text-aurora-rose border border-aurora-rose/30">
                {entry.tag}
              </span>
            )}
            <span className="inline-flex items-center text-[11px] px-2.5 py-0.5 rounded-full bg-aurora-violet/8 border border-aurora-violet/20 text-muted-foreground font-mono">
              {entry.period}
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {entry.description}
        </p>

        {entry.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2.5 py-0.5 rounded-full bg-aurora-violet/10 text-aurora-violet border border-aurora-violet/20 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
