import { experience } from "@/lib/data/experience";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ExperienceCard } from "./ExperienceCard";

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <h2 className="font-[family-name:var(--font-clash)] text-4xl sm:text-5xl font-semibold mb-10 aurora-text">
        Experience
      </h2>
      <div className="flex flex-col gap-4">
        {experience.map((entry, i) => (
          <ExperienceCard
            key={entry.company + entry.role}
            entry={entry}
            index={i}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
