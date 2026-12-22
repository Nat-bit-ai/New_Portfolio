import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { c1, c2, c3, accent } = project.gradient;
  const isEven = index % 2 === 1;

  return (
    <article className="grid grid-cols-1 items-center gap-7 md:grid-cols-[1.1fr_1fr] md:gap-12 lg:gap-16">
      <div
        className={`group relative flex h-[280px] items-center justify-center overflow-hidden rounded-[28px] transition-[border-radius] duration-500 hover:rounded-[72px_28px_72px_28px] sm:h-[340px] md:h-[400px] ${
          isEven ? "md:order-2" : ""
        }`}
        style={{
          background: `linear-gradient(135deg, ${c1}, ${c2} 60%, ${c3})`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[12%] -top-[18%] aspect-square w-[58%] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-white/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[16%] -right-[10%] aspect-square w-[42%] rounded-[30%_60%_70%_40%/50%_60%_30%_60%] bg-black/15"
        />

        <div
          aria-hidden="true"
          className="relative z-10 h-[230px] w-[124px] rounded-[26px] border border-white/40 bg-white/15 p-2 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.35)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1.5 sm:h-[280px] sm:w-[144px] sm:rounded-[30px]"
        >
          <div className="flex h-full flex-col gap-3 overflow-hidden rounded-[20px] bg-gradient-to-b from-white/30 to-white/10 p-3 pt-5">
            <span className="block h-2.5 w-2/3 rounded-full bg-white/45" />
            <span className="block h-14 w-full rounded-xl bg-white/30" />
            <span className="block h-10 w-full rounded-xl bg-white/25" />
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2.5 text-sm text-[var(--mut)]">
          <span
            aria-hidden="true"
            className="inline-block h-[3px] w-5 rounded-full"
            style={{ background: `linear-gradient(90deg, ${c1}, ${c3})` }}
          />
          <span>{project.meta}</span>
        </div>

        <h3 className="mb-3 font-display text-[clamp(28px,4vw,52px)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
          {project.title}
        </h3>

        <p className="mb-5 max-w-[480px] leading-relaxed text-[var(--mut)]">
          {project.description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--a)] hover:bg-[var(--a)]/10"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accent }}
              />
              {tag}
            </span>
          ))}
        </div>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-b-2 border-[var(--a)] pb-1 font-semibold text-[var(--a)] transition duration-200 hover:translate-x-1 hover:opacity-90"
          >
            View on GitHub ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}
