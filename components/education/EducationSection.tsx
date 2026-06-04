import { education } from "@/lib/data/education";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EducationCard } from "./EducationCard";

export function EducationSection() {
  return (
    <SectionWrapper id="education">
      <h2 className="font-[family-name:var(--font-clash)] text-4xl sm:text-5xl font-semibold mb-10 aurora-text">
        Education
      </h2>
      <div className="flex flex-col gap-4">
        {education.map((entry, i) => (
          <EducationCard key={entry.school} entry={entry} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
