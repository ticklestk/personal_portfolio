"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { EducationEntry } from "@/lib/types";
import { LogoViewer3D } from "./LogoViewer3D";

interface EducationCardProps {
  entry: EducationEntry;
  index: number;
}

export function EducationCard({ entry, index }: EducationCardProps) {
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
      {/* 3D logo column with glow treatment */}
      <div className="shrink-0 flex flex-col items-center gap-2">
        <div className="relative">
          {/* Glow halo */}
          <div className="absolute inset-0 rounded-2xl bg-aurora-violet/20 blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* Rotating border ring */}
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-aurora-violet/50 via-transparent to-aurora-rose/30 group-hover:from-aurora-violet group-hover:to-aurora-rose transition-all duration-500">
            <div className="rounded-[13px] bg-background/80">
              <LogoViewer3D logoSrc={entry.logoSrc} altText={entry.logoAlt} />
            </div>
          </div>
        </div>
        <span className="text-[10px] text-muted-foreground/40 tracking-widest uppercase select-none">
          drag to rotate
        </span>
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          {/* Period badge */}
          <span className="inline-flex items-center text-[11px] px-2.5 py-0.5 rounded-full bg-aurora-violet/8 border border-aurora-violet/20 text-muted-foreground font-mono mb-2">
            {entry.period}
          </span>

          {/* Grade badge — clean tabular stat */}
          {entry.grade && (
            <div className="shrink-0 flex flex-col items-end gap-0.5 rounded-lg border border-aurora-violet/25 bg-aurora-violet/6 px-3.5 py-1.5">
              <span className="text-2xl sm:text-[1.65rem] font-semibold leading-none tabular-nums tracking-tight text-aurora-violet">
                {entry.grade.split(" ").slice(1).join(" ") || entry.grade}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {entry.grade.split(" ")[0]}
              </span>
            </div>
          )}
        </div>

        <h3 className="font-[family-name:var(--font-clash)] font-semibold text-xl text-foreground leading-tight">
          {entry.school}
        </h3>
        <p className="mt-1 text-sm text-aurora-violet">{entry.degree}</p>

        {entry.highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {entry.highlights.map((h, i) => (
              <li key={i} className="text-sm text-muted-foreground flex gap-2 leading-relaxed">
                <span className="text-aurora-rose mt-0.5 shrink-0 select-none">▸</span>
                {h}
              </li>
            ))}
          </ul>
        )}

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
