import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";

export function Work() {
  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1090px] border-t border-[var(--line)] px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading outlineText="Selected" solidText="work" />

      <div className="space-y-16 sm:space-y-24">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
