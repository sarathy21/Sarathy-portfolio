import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { ProjectCaseStudy } from "@/data/projects";

const statusBadgeStyles: Record<ProjectCaseStudy["status"], string> = {
  Documented: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  "In Progress": "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
  Concept: "bg-[#D6F25B]/60 text-[#0E1330] border-[#0E1330]/20",
  Placeholder: "bg-[#FFFFFF] text-[#55597A] border-[#DCDFEC]",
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
            { label: "02 Build", href: "/projects" },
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
          <p className="mt-6 max-w-[62ch] text-base md:text-lg text-[#3A3F60] leading-relaxed">
            {project.overview}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
