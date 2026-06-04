import { projects } from "@/lib/data/projects";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <h2 className="font-[family-name:var(--font-clash)] text-4xl sm:text-5xl font-semibold mb-10 aurora-text">
        Projects
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
