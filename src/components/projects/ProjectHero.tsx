import { ArrowUpRight } from "lucide-react";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { ProjectCaseStudy, ProjectStatusLabel } from "@/data/projects";

const statusBadgeStyles: Record<ProjectStatusLabel, string> = {
  Live: "bg-[#12A064]/12 text-[#0B7A4B] border-[#12A064]/35",
  Completed: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  Operational: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  Deployed: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  "Local Desktop Application":
    "bg-[#D6F25B]/60 text-[#0E1330] border-[#0E1330]/20",
  Prototype: "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
  "In Development": "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
};

interface ProjectHeroProps {
  project: ProjectCaseStudy;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-[#F5F6FA]">
      <div className="request-container">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "02 My Works", href: "/projects" },
            { label: project.title },
          ]}
        />

        <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <MetadataLabel accent>
            <span>Case Study {project.number}</span>
            <span className="text-[#DCDFEC]">/</span>
            <span className="text-[#55597A]">{project.category}</span>
          </MetadataLabel>
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1 rounded-full border ${
              statusBadgeStyles[project.status]
            }`}
          >
            {project.status}
          </span>
        </Reveal>

        <EditorialRule className="mb-10 md:mb-14" />

        <Reveal delay={0.05}>
          <h1 className="font-display text-[clamp(2.25rem,5.2vw,4.5rem)] font-bold tracking-[-0.03em] leading-[1.03] text-[#0E1330] max-w-4xl">
            {project.title}
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-4 font-serif italic text-xl md:text-2xl text-[#3A3F60] leading-snug max-w-3xl">
            {project.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-6 space-y-3 max-w-[64ch]">
            <p className="text-base md:text-lg text-[#3A3F60] leading-relaxed">
              {project.overview}
            </p>
            <p className="text-sm text-[#55597A] leading-relaxed">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0E1330] mr-2">
                Motivation:
              </span>
              {project.motivation}
            </p>
          </div>
        </Reveal>

        {(project.link || project.github) && (
          <Reveal delay={0.18} className="mt-8 flex flex-wrap items-center gap-3">
            {project.link && project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Live App — ${project.title} (opens in a new tab)`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-5 py-2.5 text-sm font-medium min-h-[44px]"
              >
                <span>Open Live App</span>
                <ArrowUpRight
                  className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View Source on GitHub — ${project.title} (opens in a new tab)`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#0E1330]/20 text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors px-5 py-2.5 text-sm font-medium min-h-[44px]"
              >
                <span>View Source on GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            )}
            {project.link && project.link !== "#" && (
              <span className="font-mono text-[11px] text-[#55597A]">
                Live app may require account signup or login.
              </span>
            )}
          </Reveal>
        )}
      </div>
    </section>
  );
}
