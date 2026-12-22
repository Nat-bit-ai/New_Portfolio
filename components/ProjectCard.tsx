import type { CSSProperties } from "react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { c1, c2, c3, accent } = project.gradient;

  return (
    <div
      className="proj"
      data-io=""
      style={
        {
          "--c1": c1,
          "--c2": c2,
          "--c3": c3,
          "--p": accent,
        } as CSSProperties
      }
    >
      <div className={project.imageFit === "contain" ? "vis is-phone" : "vis"}>
        {project.imageFit === "contain" ? (
          <div className="phone-bg" aria-hidden="true" />
        ) : (
          <>
            <i className="blob" />
            <i className="blob b2" />
          </>
        )}
        {project.image ? (
          <div
            className={
              project.imageFit === "contain"
                ? "proj-shot is-contain"
                : "proj-shot"
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.imageAlt || `${project.title} preview`}
            />
          </div>
        ) : (
          <div className="phone">
            <i>
              <b />
              <b />
              <b />
            </i>
          </div>
        )}
      </div>
      <div className="rv">
        <div className="meta">{project.meta}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {project.liveUrl || project.githubUrl ? (
          <div className="proj-links">
            {project.githubUrl ? (
              <a
                className="lnk"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub ↗
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                className="lnk"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Link ↗
              </a>
            ) : null}
            {project.extraLinks?.map((extra) => (
              <a
                key={extra.url}
                className="lnk"
                href={extra.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {extra.label} ↗
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
