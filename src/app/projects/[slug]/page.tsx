"use client";

import { useParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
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
  const isExpandedCaseStudy = Boolean(
    project.productVision &&
      project.coreFeatures &&
      project.aiProcessingDetails &&
      project.customizationCapabilities
  );
  const workflowGridCols =
    project.workflowSteps.length >= 6
      ? "md:grid-cols-2 lg:grid-cols-3"
      : "md:grid-cols-2 lg:grid-cols-4";

  return (
    <PageTransition>
      <main>
        {/* 01 — Project Introduction */}
        <ProjectHero project={project} />

        {/* Metadata & Project Actions */}
        <ProjectMetadata project={project} />

        {/* 02 — Problem Statement */}
        <ProjectOverview index="02" label="Problem Statement">
          <p className="text-base md:text-lg text-[#3A3F60] leading-[1.78] max-w-[64ch]">
            {project.problemStatement}
          </p>
        </ProjectOverview>

        {/* 03 — Product Vision (expanded case study) */}
        {project.productVision && (
          <ProjectOverview index="03" label="Product Vision" surface>
            <p className="font-serif italic text-xl md:text-2xl text-[#0E1330] leading-relaxed max-w-[58ch]">
              {project.productVision}
            </p>
          </ProjectOverview>
        )}

        {/* 03 / 04 — Target Users & Use Cases */}
        <ProjectOverview
          index={isExpandedCaseStudy ? "04" : "03"}
          label="Target Users & Use Cases"
          surface={!isExpandedCaseStudy}
        >
          <div className="space-y-5 max-w-[64ch]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-1.5">
                Intended Users
              </div>
              <p className="text-base text-[#0E1330] leading-relaxed">
                {project.useCases.intendedUsers}
              </p>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                Real-World Scenarios
              </div>
              <ul className="space-y-2">
                {project.useCases.scenarios.map((scenario) => (
                  <li
                    key={scenario}
                    className="flex items-start gap-2.5 text-sm md:text-base text-[#3A3F60]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3B3BFF] shrink-0"
                    />
                    <span>{scenario}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                Why It Is Useful
              </div>
              <p className="text-sm text-[#3A3F60] leading-relaxed">
                {project.useCases.valueDelivered}
              </p>
            </div>
          </div>
        </ProjectOverview>

        {/* 05 — Core Features (expanded case study) */}
        {project.coreFeatures && project.coreFeatures.length > 0 && (
          <ProjectOverview index="05" label="Core Features" surface>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[68ch]">
              {project.coreFeatures.map((feature, idx) => (
                <li
                  key={feature}
                  className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4 space-y-1.5"
                >
                  <span className="font-mono text-[10px] text-[#3B3BFF] font-semibold">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-[#0E1330] leading-relaxed">
                    {feature}
                  </p>
                </li>
              ))}
            </ul>
          </ProjectOverview>
        )}

        {/* Standard Technology Stack placement (04) for projects 02-06 */}
        {!isExpandedCaseStudy && (
          <TechnologyList index="04" techCategories={project.techCategories} />
        )}

        {/* Expanded User Workflow (06) for PortfolioForge */}
        {isExpandedCaseStudy && (
          <section className="py-14 md:py-18 bg-[#F5F6FA] border-t border-[#DCDFEC]">
            <div className="request-container">
              <Reveal className="mb-8">
                <MetadataLabel accent>
                  <span>06</span>
                  <span className="text-[#DCDFEC]">/</span>
                  <span className="text-[#55597A]">Complete User Workflow</span>
                </MetadataLabel>
              </Reveal>

              <div className={`grid grid-cols-1 ${workflowGridCols} gap-4`}>
                {project.workflowSteps.map((step, idx) => (
                  <Reveal
                    key={step.label}
                    delay={Math.min(idx * 0.04, 0.24)}
                    className="rounded-2xl border border-[#DCDFEC] bg-[#FFFFFF] p-5"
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
            </div>
          </section>
        )}

        {/* 07 — AI-Powered Resume Processing (PortfolioForge) */}
        {project.aiProcessingDetails &&
          project.aiProcessingDetails.length > 0 && (
            <ProjectOverview
              index="07"
              label="AI-Powered Resume Processing"
              surface
            >
              <div className="space-y-4 max-w-[64ch]">
                {project.aiProcessingDetails.map((stage) => (
                  <div
                    key={stage.stage}
                    className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5 space-y-1.5"
                  >
                    <h3 className="font-display text-base font-bold text-[#0E1330]">
                      {stage.stage}
                    </h3>
                    <p className="text-sm text-[#3A3F60] leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </ProjectOverview>
          )}

        {/* 05 / 08 — Architecture & System Design */}
        <section className="py-14 md:py-18 bg-[#F5F6FA] border-t border-[#DCDFEC]">
          <div className="request-container space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <Reveal className="lg:col-span-4">
                <MetadataLabel accent>
                  <span>{isExpandedCaseStudy ? "08" : "05"}</span>
                  <span className="text-[#DCDFEC]">/</span>
                  <span className="text-[#55597A]">
                    Architecture &amp; System Design
                  </span>
                </MetadataLabel>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-8 space-y-5">
                <p className="text-base text-[#3A3F60] leading-relaxed max-w-[64ch]">
                  {project.architectureOverview.summary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                      Main Components
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#3A3F60]">
                      {project.architectureOverview.components.map((comp) => (
                        <li key={comp}>· {comp}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-4 space-y-3">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                        Data Flow
                      </div>
                      <p className="font-mono text-xs text-[#0E1330]">
                        {project.architectureOverview.dataFlow}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                        Execution Environment
                      </div>
                      <p className="text-xs text-[#3A3F60]">
                        {project.architectureOverview.environment}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <ArchitectureDiagram
                type={project.architectureType}
                isConceptual={project.architectureOverview.isConceptual}
              />
            </Reveal>
          </div>
        </section>

        {/* Standard End-to-End Workflow (06) for projects 02-06 */}
        {!isExpandedCaseStudy && (
          <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#DCDFEC]">
            <div className="request-container">
              <Reveal className="mb-8">
                <MetadataLabel accent>
                  <span>06</span>
                  <span className="text-[#DCDFEC]">/</span>
                  <span className="text-[#55597A]">End-to-End Workflow</span>
                </MetadataLabel>
              </Reveal>

              <div className={`grid grid-cols-1 ${workflowGridCols} gap-4`}>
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
            </div>
          </section>
        )}

        {/* Expanded Technology Stack (09) for PortfolioForge */}
        {isExpandedCaseStudy && (
          <TechnologyList index="09" techCategories={project.techCategories} />
        )}

        {/* Authentication & Security Engineering (PortfolioForge) */}
        {project.securityEngineering && (
          <ProjectOverview
            index="10"
            label="Authentication & Security"
            surface
          >
            <div className="space-y-5 max-w-[68ch]">
              <p className="text-base text-[#3A3F60] leading-relaxed">
                {project.securityEngineering.summary}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.securityEngineering.controls.map((control) => (
                  <li
                    key={control}
                    className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4 flex items-start gap-2.5 text-sm text-[#0E1330] leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#12A064] shrink-0"
                    />
                    <span>{control}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4 font-mono text-xs text-[#55597A] leading-relaxed">
                {project.securityEngineering.scopeNote}
              </div>
            </div>
          </ProjectOverview>
        )}

        {/* 07 / 11 — Implementation Details */}
        <ProjectOverview
          index={
            project.securityEngineering
              ? "11"
              : isExpandedCaseStudy
              ? "10"
              : "07"
          }
          label="Implementation Details"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ImplementationBucket
              title="Completed Features"
              items={project.implementation.completed}
              accent="live"
            />
            <ImplementationBucket
              title="Partially Implemented"
              items={project.implementation.partial}
            />
            <ImplementationBucket
              title="Experimental"
              items={project.implementation.experimental}
              accent="primary"
            />
            <ImplementationBucket
              title="Planned"
              items={project.implementation.planned}
            />
          </div>
        </ProjectOverview>

        {/* 11 — User Customization Experience (PortfolioForge) */}
        {project.customizationCapabilities &&
          project.customizationCapabilities.length > 0 && (
            <ProjectOverview
              index="11"
              label="User Customization Experience"
              surface
            >
              <div className="space-y-4 max-w-[68ch]">
                <p className="text-base text-[#0E1330] font-medium leading-relaxed">
                  PortfolioForge never locks users into the initial AI-generated
                  output. Every structural, visual, and content layer remains
                  editable in the split-pane Visual Editor.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.customizationCapabilities.map((cap) => (
                    <div
                      key={cap.area}
                      className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4 space-y-1.5"
                    >
                      <div className="font-display text-sm font-bold text-[#0E1330]">
                        {cap.area}
                      </div>
                      <p className="text-xs sm:text-sm text-[#3A3F60] leading-relaxed">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ProjectOverview>
          )}

        {/* 08 / 12 — Challenges & Solutions */}
        <ProjectOverview
          index={isExpandedCaseStudy ? "12" : "08"}
          label="Challenges & Solutions"
          surface={!isExpandedCaseStudy}
        >
          {project.engineeringDecisions &&
          project.engineeringDecisions.length > 0 ? (
            <div className="space-y-5 max-w-[68ch]">
              {project.engineeringDecisions.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 space-y-3"
                >
                  <h3 className="font-display text-lg font-bold text-[#0E1330]">
                    {item.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#3A3F60]">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                        Problem
                      </div>
                      <p className="leading-relaxed">{item.problem}</p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                        Why It Mattered
                      </div>
                      <p className="leading-relaxed">{item.whyItMattered}</p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                        Solution Implemented
                      </div>
                      <p className="leading-relaxed">{item.solution}</p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1">
                        Engineering Decision
                      </div>
                      <p className="leading-relaxed">{item.decision}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-base text-[#3A3F60] leading-[1.75] max-w-[64ch]">
              {project.challengesAndSolutions}
            </p>
          )}
        </ProjectOverview>

        {/* 09 / 13 — My Role & Contributions */}
        <ProjectOverview
          index={isExpandedCaseStudy ? "13" : "09"}
          label="My Role & Contributions"
          surface={isExpandedCaseStudy}
        >
          <div className="space-y-4 max-w-[64ch]">
            <p className="text-base md:text-lg font-medium text-[#0E1330]">
              {project.role}
            </p>
            <ul className="space-y-2">
              {project.roleResponsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm md:text-base text-[#3A3F60]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3B3BFF] shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ProjectOverview>

        {/* 10 / 14 — Current Implementation Status */}
        <ProjectOverview
          index={isExpandedCaseStudy ? "14" : "10"}
          label="Current Implementation Status"
          surface={!isExpandedCaseStudy}
        >
          <div className="space-y-4 max-w-[64ch]">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-6 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
                    project.status === "Live" ||
                    project.status === "Completed" ||
                    project.status === "Operational" ||
                    project.status === "Deployed"
                      ? "text-[#0B7A4B]"
                      : "text-[#3B3BFF]"
                  }`}
                >
                  {project.status}
                </span>
                <span className="font-mono text-xs text-[#55597A]">
                  {project.hostingEnvironment}
                </span>
              </div>
              <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
                {project.statusNote}
              </p>
            </div>

            {project.publishingStatusNote && (
              <div className="rounded-2xl bg-[#D6F25B]/35 border border-[#0E1330]/25 p-5 space-y-1.5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0E1330]">
                  Hosted Publishing Status — Under Development
                </div>
                <p className="text-sm text-[#0E1330] leading-relaxed">
                  {project.publishingStatusNote}
                </p>
              </div>
            )}
          </div>
        </ProjectOverview>

        {/* 11 / 15 — Screenshots & Visual Evidence */}
        <ImageGallery
          index={isExpandedCaseStudy ? "15" : "11"}
          note={project.screenshotsNote}
          needed={project.screenshotsNeeded}
        />

        {/* 12 / 16 — Learnings & Future Improvements */}
        <ProjectOverview
          index={isExpandedCaseStudy ? "16" : "12"}
          label="Learnings & Future Improvements"
        >
          <div className="space-y-6 max-w-[64ch]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2">
                Key Learnings
              </div>
              <p className="text-base text-[#3A3F60] leading-[1.75]">
                {project.learnings}
              </p>
            </div>
            <div className="pt-4 border-t border-[#DCDFEC]">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-2.5">
                Planned Future Improvements (Not Yet Implemented)
              </div>
              <ul className="space-y-2">
                {project.futureImprovements.map((imp) => (
                  <li
                    key={imp}
                    className="flex items-start gap-2.5 text-sm md:text-base text-[#3A3F60]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D6F25B] border border-[#0E1330] shrink-0"
                    />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ProjectOverview>

        {/* External Project Actions (Live App / GitHub) */}
        {(project.link || project.github) && (
          <section className="py-12 bg-[#FFFFFF] border-t border-[#DCDFEC]">
            <div className="request-container">
              <Reveal className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <MetadataLabel accent>Open Live App &amp; Source</MetadataLabel>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0E1330]">
                    Explore {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#55597A]">
                    Live production deployment on Vercel; authenticated workflow
                    steps require account signup or login.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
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
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* Previous / Next Project Navigation */}
        <ProjectNavigation prev={prev} next={next} />
      </main>
    </PageTransition>
  );
}

function ImplementationBucket({
  title,
  items,
  accent,
}: {
  title: string;
  items: string[];
  accent?: "live" | "primary";
}) {
  return (
    <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 space-y-2.5">
      <div
        className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
          accent === "live"
            ? "text-[#0B7A4B]"
            : accent === "primary"
            ? "text-[#3B3BFF]"
            : "text-[#55597A]"
        }`}
      >
        {title}
      </div>
      {items.length > 0 ? (
        <ul className="space-y-1.5 text-sm text-[#3A3F60] leading-relaxed">
          {items.map((item) => (
            <li key={item}>· {item}</li>
          ))}
        </ul>
      ) : (
        <p className="font-mono text-xs text-[#55597A]">None documented.</p>
      )}
    </div>
  );
}
