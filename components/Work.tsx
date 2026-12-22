import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function Work() {
  return (
    <section id="work">
      <h2 className="dsp">
        <span className="sp ol" data-io="">
          Selected
        </span>
        <span className="sp" data-io="" data-b="200">
          work
        </span>
      </h2>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
