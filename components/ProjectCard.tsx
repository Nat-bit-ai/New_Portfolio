import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { c1, c2, c3 } = project.gradient;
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
        <h3 className="font-display text-[clamp(28px,4vw,48px)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
          {project.title}
        </h3>
      </div>
    </article>
  );
}
