"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CASE_STUDIES,
  type ProjectCaseStudy,
  type ProjectStatusLabel,
} from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import {
  BentoReveal,
  LimeHighlight,
} from "@/components/curiosity/CuriosityNarrative";

const STATUS_BADGE_STYLES: Record<ProjectStatusLabel, string> = {
  Live: "bg-[#12A064]/12 text-[#0B7A4B] border-[#12A064]/35",
  Completed: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  Operational: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  Deployed: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  "Local Desktop Application":
    "bg-[#F5F6FA] text-[#0E1330] border-[#0E1330]/25",
  Prototype: "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
  "In Development": "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
};

const CARD_GRID_PLACEMENTS: Record<string, string> = {
  openbot: "md:col-span-1 lg:col-span-6",
  "job-portal": "md:col-span-1 lg:col-span-6",
  "gsm-mohan-store": "md:col-span-2 lg:col-span-4",
  "billing-software": "md:col-span-1 lg:col-span-4",
  "linkedin-automation": "md:col-span-1 lg:col-span-4",
};

function StatusBadge({ status }: { status: ProjectStatusLabel }) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[10px] uppercase tracking-[0.11em] px-2.5 py-0.5 rounded-full border shrink-0 ${STATUS_BADGE_STYLES[status]}`}
    >
      {status}
    </span>
  );
}

function FeaturedProjectCard({ project }: { project: ProjectCaseStudy }) {
  return (
    <BentoReveal delay={0.04} className="md:col-span-2 lg:col-span-12 flex">
      <article className="w-full rounded-2xl bg-[#FFFFFF] border border-[#0E1330]/15 p-6 sm:p-7 lg:p-9 shadow-[0_4px_20px_rgba(14,19,48,0.04)] hover:border-[#3B3BFF]/45 hover:shadow-[0_14px_34px_rgba(14,19,48,0.08)] transition-[border-color,box-shadow] duration-300 ease-out">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Left: Featured Project Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div
                aria-hidden="true"
                className="w-10 h-[3px] bg-[#D6F25B] mb-4"
              />

              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                    {project.number}
                  </span>
                  <span className="text-[#DCDFEC]" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
                    {project.category}
                  </span>
                </div>
                <StatusBadge status={project.status} />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#0E1330]">
                {project.title}
              </h3>

              <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#3A3F60] leading-snug">
                {project.subtitle}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#3A3F60] leading-[1.68] max-w-[58ch]">
                {project.summary}
              </p>
            </div>

            <div className="space-y-4">
              <div className="pt-4 border-t border-[#DCDFEC] font-mono text-[11px] text-[#55597A] leading-relaxed">
                Environment: {project.hostingEnvironment}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {project.tech.slice(0, 6).map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#3A3F60]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0E1330] text-[#FFFFFF] hover:bg-[#3B3BFF] transition-colors px-5 py-2.5 text-sm font-medium min-h-[42px]"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>

                {project.link?.startsWith("http") ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFEC] bg-[#FFFFFF] text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors px-4 py-2.5 text-sm font-medium min-h-[42px]"
                  >
                    <span>Live site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCDFEC] bg-[#FFFFFF] text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors px-4 py-2.5 text-sm font-medium min-h-[42px]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right: Editorial System Workflow Overview */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#DCDFEC]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#55597A]">
                    System Architecture Flow
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#3B3BFF]">
                    {project.workflowSteps.length} Stages
                  </span>
                </div>

                <ol className="divide-y divide-[#DCDFEC]">
                  {project.workflowSteps.slice(0, 5).map((step, sIdx) => (
                    <li
                      key={step.label}
                      className="py-3 first:pt-3.5 last:pb-2 flex items-baseline gap-3"
                    >
                      <span className="font-mono text-[10px] font-semibold text-[#3B3BFF] shrink-0">
                        {String(sIdx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0E1330]">
                          {step.label.replace(/^\d+\.\s*/, "")}
                        </div>
                        <p className="text-xs text-[#55597A] leading-relaxed mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {project.workflowSteps.length > 5 && (
                <div className="mt-4 pt-3 border-t border-[#DCDFEC] flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.11em] text-[#55597A]">
                  <span>
                    +{project.workflowSteps.length - 5} additional stages
                  </span>
                  <span className="text-[#3B3BFF]">Full flow in study</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </BentoReveal>
  );
}

function SupportingProjectCard({
  project,
  index,
}: {
  project: ProjectCaseStudy;
  index: number;
}) {
  const gridPlacement =
    CARD_GRID_PLACEMENTS[project.slug] ?? "md:col-span-1 lg:col-span-4";

  return (
    <BentoReveal
      delay={Math.min(0.06 + index * 0.04, 0.24)}
      className={`flex ${gridPlacement}`}
    >
      <article className="w-full h-full rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 flex flex-col justify-between shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 transition-[border-color,box-shadow,transform] duration-300 ease-out">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                {project.number}
              </span>
              <span className="text-[#DCDFEC]" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#55597A]">
                {project.category}
              </span>
            </div>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="font-display text-xl sm:text-[1.35rem] font-bold tracking-[-0.02em] leading-[1.15] text-[#0E1330]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm sm:text-[0.9375rem] text-[#3A3F60] leading-[1.64]">
            {project.summary}
          </p>

          <div className="mt-4 rounded-xl bg-[#F5F6FA] border border-[#DCDFEC] px-3.5 py-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.11em] text-[#55597A]">
              {project.architectureOverview.isConceptual
                ? "Conceptual Flow"
                : "Architecture Flow"}
            </div>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-[#0E1330]">
              {project.architectureOverview.dataFlow}
            </p>
            <div className="mt-2 pt-2 border-t border-[#DCDFEC] font-mono text-[10px] text-[#55597A] leading-snug">
              Env: {project.hostingEnvironment}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((item) => (
              <span
                key={item}
                className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="pt-3.5 border-t border-[#DCDFEC]">
            <Link
              href={`/projects/${project.slug}`}
              className="group flex items-center justify-between gap-2 text-sm font-medium text-[#3B3BFF] hover:text-[#0E1330] transition-colors min-h-[36px]"
            >
              <span>View case study</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
            {project.link?.startsWith("http") ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-2 text-sm font-medium text-[#0E1330] hover:text-[#3B3BFF] transition-colors min-h-[36px]"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </BentoReveal>
  );
}

export function BuildChapter() {
  const [featuredProject, ...supportingProjects] = PROJECT_CASE_STUDIES;

  return (
    <section
      id="build"
      className="scroll-mt-24 py-20 md:py-24 bg-[#F5F6FA] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              02
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              My Works — Six Projects
            </span>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open project index</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Intro */}
        <div className="pt-10 pb-10 md:pt-12 md:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.35rem)] font-bold tracking-[-0.028em] leading-[1.08] text-[#0E1330]">
              Six ideas turned into{" "}
              <LimeHighlight delay={0.12}>structured</LimeHighlight>{" "}
              <span className="font-serif italic font-normal text-[#3B3BFF]">
                systems.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed max-w-[46ch] lg:ml-auto">
              Each entry documents what the project does, its actual status,
              execution environment, and verified engineering architecture.
            </p>
          </Reveal>
        </div>

        {/* Structured Tiered Project Showcase (1 Featured + 5 Balanced Supporting Cards) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch"
          aria-label="Selected project case studies"
        >
          {featuredProject ? (
            <FeaturedProjectCard project={featuredProject} />
          ) : null}

          {supportingProjects.map((project, idx) => (
            <SupportingProjectCard
              key={project.slug}
              project={project}
              index={idx}
            />
          ))}
        </div>

        {/* Clean Route Link to Chapter 02 Page */}
        <Reveal delay={0.1} className="pt-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open Chapter 02 (/projects)</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
            {PROJECT_CASE_STUDIES.length} documented projects
          </span>
        </Reveal>
      </div>
    </section>
  );
}
