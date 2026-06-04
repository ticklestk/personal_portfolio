"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Code2, Link2, Mail, ArrowUpRight } from "lucide-react";

const links = [
  {
    label: "Email",
    href: "mailto:tkzk2003@gmail.com",
    icon: Mail,
    display: "tkzk2003@gmail.com",
    gradient: "from-aurora-violet/20 to-aurora-rose/10",
    iconBg: "bg-aurora-violet/15 group-hover:bg-aurora-violet/30",
    iconColor: "text-aurora-violet",
    ringColor: "border-aurora-violet/25 group-hover:border-aurora-violet/60",
    external: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/taykai",
    icon: Code2,
    display: "github.com/taykai",
    gradient: "from-aurora-rose/20 to-aurora-violet/10",
    iconBg: "bg-aurora-rose/15 group-hover:bg-aurora-rose/30",
    iconColor: "text-aurora-rose",
    ringColor: "border-aurora-rose/25 group-hover:border-aurora-rose/60",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/taykai",
    icon: Link2,
    display: "linkedin.com/in/taykai",
    gradient: "from-aurora-violet/15 via-aurora-rose/10 to-transparent",
    iconBg: "bg-aurora-violet/15 group-hover:bg-aurora-violet/30",
    iconColor: "text-aurora-violet",
    ringColor: "border-aurora-violet/25 group-hover:border-aurora-violet/60",
    external: true,
  },
];

export function ContactSection() {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id="contact" className="text-center flex flex-col items-center">
      <motion.h2
        className="font-[family-name:var(--font-clash)] text-4xl sm:text-5xl font-semibold mb-4 aurora-text"
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Get in Touch
      </motion.h2>
      <motion.p
        className="text-muted-foreground max-w-md mb-12"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        Open to opportunities, collaborations, or just a conversation.
      </motion.p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl">
        {links.map(({ label, href, icon: Icon, display, gradient, iconBg, iconColor, ringColor, external }, i) => (
          <motion.a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`flex-1 relative overflow-hidden rounded-2xl p-5 flex flex-col items-center gap-3 group border ${ringColor} transition-all duration-300 cursor-pointer`}
            style={{ background: "oklch(1 0 0 / 6%)", backdropFilter: "blur(12px)" }}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            whileHover={reduced ? undefined : { y: -4, scale: 1.02 }}
          >
            {/* Background gradient on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />

            {/* Icon with animated ring */}
            <div className={`relative w-11 h-11 rounded-xl ${iconBg} border ${ringColor} flex items-center justify-center transition-all duration-300`}>
              <Icon className={`w-5 h-5 ${iconColor}`} />
            </div>

            <div className="relative text-center">
              <p className="text-xs font-semibold text-foreground flex items-center justify-center gap-1">
                {label}
                {external && (
                  <motion.span
                    initial={{ opacity: 0, x: -4, y: 4 }}
                    whileHover={{ opacity: 1, x: 0, y: 0 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <ArrowUpRight className={`w-3 h-3 ${iconColor}`} />
                  </motion.span>
                )}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate max-w-[140px]">
                {display}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
}
