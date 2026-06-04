"use client";

import { useRef, useEffect } from "react";
import { useScroll } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/*
  Cinematic scroll-scrubbed room video.
  ─────────────────────────────────────
  280vh container → sticky child fills viewport, video.currentTime
  follows scrollYProgress. Pure visual moment between About and
  Experience — no overlay content.
*/
export function RoomScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (reduced) return;
    return scrollYProgress.on("change", (v) => {
      const video = videoRef.current;
      if (video?.duration) video.currentTime = v * video.duration;
    });
  }, [scrollYProgress, reduced]);

  return (
    <div ref={containerRef} style={{ height: "280vh" }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src="/assets/intro.mp4"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 40%" }}
          onLoadedMetadata={() => {
            const v = videoRef.current;
            if (v) v.currentTime = scrollYProgress.get() * v.duration;
          }}
        />

        {/* Edge fades into page bg so the video blends with surrounding sections */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              "linear-gradient(to bottom, oklch(0.97 0.012 270) 0%, oklch(0.97 0.012 270 / 0%) 14%)",
              "linear-gradient(to top,    oklch(0.97 0.012 270) 0%, oklch(0.97 0.012 270 / 0%) 18%)",
            ].join(", "),
          }}
        />
      </div>
    </div>
  );
}
