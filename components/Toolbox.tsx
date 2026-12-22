import { toolboxCategories } from "@/data/toolbox";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolboxCanvas } from "@/components/ToolboxCanvas";

export function Toolbox() {
  return (
    <section
      id="toolbox"
      className="lined-section mx-auto w-full max-w-[1090px] px-5 py-16 sm:px-8 md:py-24"
    >
      <SectionHeading outlineText="Toolbox" />

      <ToolboxCanvas />

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {toolboxCategories.map((group) => (
          <div
            key={group.category}
            className="rounded-3xl border border-[var(--line)] bg-[var(--card)]/70 p-6"
          >
            <h3 className="mb-4 font-display text-xl font-bold tracking-tight text-[var(--a)]">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[var(--line)] bg-[#0f1626]/80 px-4 py-1.5 text-sm font-medium text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[var(--a)] hover:text-[var(--a)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
