"use client";

import { useRef } from "react";
import { useScroll, MotionValue } from "framer-motion";

export function useScrollProgress(): {
  ref: React.RefObject<HTMLElement | null>;
  scrollYProgress: MotionValue<number>;
} {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return { ref, scrollYProgress };
}
