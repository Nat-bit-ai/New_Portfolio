import { aboutContent, heroContent, siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { journeyItems } from "@/data/journey";
import { educationItems } from "@/data/education";
import { toolboxCategories } from "@/data/toolbox";
import { contactContent } from "@/data/contact";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-4xl mx-auto flex flex-col gap-10">
      <header className="border-b border-[var(--line)] pb-8">
        <p className="text-sm text-[var(--a)] font-medium mb-3">
          {heroContent.badge}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight">
          {siteConfig.name}
        </h1>
        <p className="mt-4 text-lg text-[var(--mut)] max-w-xl">
          {heroContent.lead}
        </p>
      </header>

      <section className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
          <h2 className="font-display text-xl font-bold mb-2">
            {aboutContent.heading}
          </h2>
          <p className="text-sm text-[var(--mut)]">
            {aboutContent.paragraphs[0]}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold mb-2">
              Day 1 Content Loaded
            </h2>
            <ul className="text-sm text-[var(--mut)] space-y-1">
              <li>Projects: {projects.length}</li>
              <li>Journey milestones: {journeyItems.length}</li>
              <li>Education &amp; certificates: {educationItems.length}</li>
              <li>Toolbox categories: {toolboxCategories.length}</li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href={contactContent.cvHref}
              download={siteConfig.cvFileName}
              className="rounded-full bg-[var(--a)] text-[#04101a] font-semibold px-4 py-2"
            >
              Download CV
            </a>
            <a
              href={`mailto:${contactContent.email}`}
              className="rounded-full border border-[var(--line)] px-4 py-2 text-[var(--ink)]"
            >
              {contactContent.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
