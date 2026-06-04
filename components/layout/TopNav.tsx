"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const links: { id: string; label: string }[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

export function TopNav() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    function onScroll() {
      const hero = document.getElementById("hero");
      const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
      // Drop the nav in once you've scrolled halfway through the hero —
      // i.e. as the About section starts arriving.
      setVisible(window.scrollY > heroHeight * 0.5);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (inView[0]) setActiveId(inView[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: visible ? 0 : -80, opacity: visible ? 1 : 0 }}
      transition={
        reduced ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 30 }
      }
    >
      <div
        className="w-full backdrop-blur-xl"
        style={{
          background: "oklch(1 0 0 / 72%)",
          borderBottom: "1px solid oklch(0.85 0.018 270)",
          boxShadow: "0 4px 20px oklch(0.48 0.15 258 / 5%)",
        }}
      >
        <div className="h-14 px-6 flex items-center justify-center gap-1 flex-wrap">
          {links.map(({ id, label }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                className={`relative px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="topnav-active"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.48 0.15 258 / 14%), oklch(0.52 0.12 5 / 10%))",
                      border: "1px solid oklch(0.48 0.15 258 / 40%)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
