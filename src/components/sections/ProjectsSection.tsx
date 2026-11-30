"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectIndexRow } from "@/components/ui/ProjectIndexRow";
import { EditorialRule } from "@/components/ui/EditorialRule";

export function ProjectsSection() {
  const { projects } = usePortfolioStore();

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        <SectionHeader
          index="03"
          label="Selected Projects"
          title="Seven chapters of building & problem-solving."
          subtitle="A curated index of systems, applications, and prototypes. Placeholder slots are reserved for upcoming documented work."
        />

        <div>
          {projects.map((project, index) => (
            <ProjectIndexRow
              key={project.id}
              project={project}
              index={index}
            />
          ))}
          <EditorialRule animated={false} />
        </div>
      </div>
    </section>
  );
}
