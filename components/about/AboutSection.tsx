"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar, Smile, Mail, type LucideIcon } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { IconGithub, IconLinkedin } from "@/components/ui/brand-icons";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const slideInRight = (delay = 0) => ({
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

type IconComponent = React.ComponentType<{ className?: string }>;

const contacts: {
  href: string;
  label: string;
  Icon: IconComponent;
  external: boolean;
}[] = [
  { href: "https://github.com/taykai", label: "GitHub", Icon: IconGithub, external: true },
  { href: "https://www.linkedin.com/in/taykai/", label: "LinkedIn", Icon: IconLinkedin, external: true },
  { href: "mailto:tkzk2003@gmail.com", label: "Email", Icon: Mail, external: false },
];

export function AboutSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 lg:px-16 py-24 lg:py-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 max-w-6xl mx-auto w-full items-center">
        {/* LEFT — bio + contact + info cards */}
        <div className="flex flex-col gap-6">
          <motion.div {...(reduced ? {} : fadeUp(0))}>
            <h2 className="font-[family-name:var(--font-clash)] text-4xl lg:text-5xl font-semibold leading-tight text-foreground">
              Hi, I&apos;m{" "}
              <span className="aurora-text-shimmer">Tay Kai</span>.
            </h2>
          </motion.div>

          <motion.div
            {...(reduced ? {} : fadeUp(0.12))}
            className="glass rounded-2xl p-6 lg:p-7 flex flex-col gap-4"
          >
            <p className="text-base lg:text-lg text-foreground/85 leading-relaxed">
              Thanks for viewing my page! I&apos;m a{" "}
              <span className="text-foreground font-medium">
                Business Analytics student at NUS
              </span>{" "}
              specialising in Machine Learning and Financial Analytics. I enjoy
              building full-stack solutions and staying on top of the latest in
              AI. I have a vested interest in both software engineering and
              quantitative finance. When I&apos;m away from the keyboard,
              you&apos;ll find me on the basketball court or the pickleball
              court.
            </p>
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
              Always open to collaborating on interesting projects, exploring
              new opportunities, or just having a good chat. Feel free to
              reach out{" "}
              <AnimatedSmile reduced={reduced} />
            </p>
          </motion.div>

          {/* Contact — clean & brief, sits right under the bio */}
          <motion.div
            id="contact"
            {...(reduced ? {} : fadeUp(0.2))}
            className="flex flex-col gap-3"
          >
            <p className="font-mono text-xs tracking-[0.28em] uppercase text-muted-foreground">
              Contact Me
            </p>
            <div className="flex items-center gap-3">
              {contacts.map(({ href, label, Icon, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="glass-hover flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-aurora-violet"
                  whileHover={reduced ? undefined : { scale: 1.08, y: -2 }}
                  whileTap={reduced ? undefined : { scale: 0.94 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...(reduced ? {} : fadeUp(0.28))}
            className="grid grid-cols-2 gap-3"
          >
            <InfoCard icon={MapPin} label="LOCATION" value="Singapore" />
            <InfoCard
              icon={Calendar}
              label="EXPERIENCE"
              value="Student · Developer"
            />
          </motion.div>
        </div>

        {/* RIGHT — photo with offset-shadow frame */}
        <motion.div
          {...(reduced ? {} : slideInRight(0.15))}
          className="relative justify-self-center lg:justify-self-end"
        >
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-aurora-violet/25" />
          <div
            className="relative rounded-2xl overflow-hidden shadow-lg bg-card"
            style={{ border: "1px solid oklch(0.82 0.02 270)" }}
          >
            <Image
              src="/images/profile.jpg"
              alt="Tay Kai"
              width={675}
              height={900}
              className="block w-[260px] sm:w-[340px] lg:w-[400px] h-auto object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AnimatedSmile({ reduced }: { reduced: boolean }) {
  return (
    <motion.span
      className="inline-flex align-middle text-aurora-violet ml-0.5"
      animate={
        reduced
          ? {}
          : {
              rotate: [0, -14, 14, -8, 8, 0],
              scale: [1, 1.15, 1.15, 1.05, 1.05, 1],
            }
      }
      transition={{
        duration: 2.4,
        repeat: Infinity,
        repeatDelay: 1.6,
        ease: "easeInOut",
      }}
    >
      <Smile className="w-5 h-5 inline" />
    </motion.span>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="relative">
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl bg-aurora-violet/15" />
      <div className="relative glass rounded-xl p-4 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-aurora-violet">
          <Icon className="w-3.5 h-3.5" />
          <span className="font-mono text-[10px] tracking-[0.24em] uppercase">
            {label}
          </span>
        </div>
        <p className="text-sm lg:text-base font-semibold text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}
