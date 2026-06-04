"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ImageTrail } from "@/components/ui/image-trail";
import { trailImages } from "@/lib/data/trailImages";
import { HeroName } from "./HeroName";

export function HeroSection() {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const [trailOn, setTrailOn] = useState(true);

  useEffect(() => {
    function onScroll() {
      // Trail lives only while the hero fills the screen.
      setTrailOn(window.scrollY < window.innerHeight * 0.8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-12 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 aurora-gradient" />

      {/* Cursor image trail — only while the hero is on screen */}
      <div ref={heroRef} className="pointer-events-none absolute inset-0 z-0">
        {trailOn && !reduced && (
          <ImageTrail containerRef={heroRef}>
            {trailImages.map((url, i) => (
              <div
                key={i}
                className="relative w-[115px] h-[115px] overflow-hidden rounded-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            ))}
          </ImageTrail>
        )}
      </div>

      {/* Edge vignette sits above the trail so images fade toward the borders */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_100%)]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <HeroName />
        <motion.p
          className="mt-8 font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-muted-foreground/70"
          initial={reduced ? false : { opacity: 0 }}
          animate={reduced ? {} : { opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          move your cursor
        </motion.p>
      </div>

      {/* Scroll-down indicator (bottom-right) */}
      <motion.div
        className="absolute bottom-8 right-8 z-10 flex items-center gap-3"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        aria-hidden
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-muted-foreground">
          Scroll down
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-aurora-violet/30 bg-aurora-violet/5">
          <motion.span
            animate={reduced ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-aurora-violet" />
          </motion.span>
        </span>
      </motion.div>
    </section>
  );
}
