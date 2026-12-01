"use client";

import { useParams } from "next/navigation";
import { getProjectBySlug, getAdjacentProjects } from "@/data/projects";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectMetadata } from "@/components/projects/ProjectMetadata";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { TechnologyList } from "@/components/projects/TechnologyList";
import { ImageGallery } from "@/components/projects/ImageGallery";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  if (!project) return null;

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <PageTransition>
      <main>
        {/* 01 — Project Introduction */}
        <ProjectHero project={project} />

        {/* Metadata Strip (includes Role & Status) */}
        <ProjectMetadata project={project} />

        {/* 02 — Problem or Context */}
        <ProjectOverview index="02" label="Problem & Context">
          <p className="text-base md:text-lg text-[#3A3F60] leading-[1.78] max-w-[64ch]">
            {project.motivation}
          </p>
        </ProjectOverview>

        {/* 03 — Objective */}
        <ProjectOverview index="03" label="Objective" surface>
          <p className="text-base md:text-lg text-[#0E1330] leading-[1.78] max-w-[64ch]">
            {project.objective}
          </p>
        </ProjectOverview>

        {/* 04 — My Role */}
        <ProjectOverview index="04" label="My Role">
          <div className="space-y-3 max-w-[64ch]">
            <p className="text-base md:text-lg font-medium text-[#0E1330]">
              {project.role}
            </p>
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
              {project.approach}
            </p>
          </div>
        </ProjectOverview>

        {/* 05 — Technology Stack */}
        <TechnologyList index="05" tech={project.tech} />

        {/* 06 — Architecture or Workflow */}
        <section className="py-14 md:py-20 bg-[#FFFFFF] border-t border-[#DCDFEC]">
          <div className="request-container">
            <Reveal className="mb-8">
              <MetadataLabel accent className="mb-2 block">
                <span>06</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">
                  Architecture &amp; Workflow
                </span>
              </MetadataLabel>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {project.workflowSteps.map((step, idx) => (
                <Reveal
                  key={step.label}
                  delay={Math.min(idx * 0.06, 0.24)}
                  className="rounded-2xl border border-[#DCDFEC] bg-[#F5F6FA] p-5"
                >
                  <MetadataLabel accent className="mb-2.5 block">
                    {step.label}
                  </MetadataLabel>
                  <p className="text-sm text-[#3A3F60] leading-relaxed">
                    {step.detail}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.16}>
              <ArchitectureDiagram type={project.architectureType} />
            </Reveal>
          </div>
        </section>

        {/* 07 — Implementation Details & Current Status */}
        <ProjectOverview index="07" label="Implementation & Status">
          <div className="space-y-6 max-w-[64ch]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                Implementation Details
              </div>
              <p className="text-base text-[#3A3F60] leading-[1.75]">
                {project.implementationDetails}
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
                  Current Status
                </span>
                <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                  {project.status}
                </span>
              </div>
              <p className="text-sm text-[#3A3F60] leading-relaxed">
                {project.statusNote}
              </p>
            </div>
          </div>
        </ProjectOverview>

        {/* 08 — Visual Showcase (Honest placeholder) */}
        <ImageGallery index="08" note={project.screenshotsNote} />

        {/* 09 — Next Steps & Learnings */}
        <ProjectOverview index="09" label="Learnings & Next Steps">
          <div className="space-y-6 max-w-[64ch]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                Challenges &amp; Learning
              </div>
              <p className="text-base text-[#3A3F60] leading-[1.75]">
                {project.challengesAndLearning}
              </p>
            </div>
            <div className="pt-4 border-t border-[#DCDFEC]">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                Next Steps
              </div>
              <p className="text-base text-[#0E1330] leading-[1.75]">
                {project.futureDirection}
              </p>
            </div>
          </div>
        </ProjectOverview>

        {/* 10 — Previous / Next Project Navigation */}
        <ProjectNavigation prev={prev} next={next} />
      </main>
    </PageTransition>
  );
}
