"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";

const statusStyles: Record<ProjectCaseStudy["status"], string> = {
  Documented: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  "In Progress": "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
  Concept: "bg-[#D6F25B]/50 text-[#0E1330] border-[#0E1330]/20",
  Placeholder: "bg-[#F5F6FA] text-[#55597A] border-[#DCDFEC]",
};

export function BuildChapter() {
  const leadProjects = PROJECT_CASE_STUDIES.slice(0, 2);
  const editorialScenes = PROJECT_CASE_STUDIES.slice(2);

  return (
    <section
      id="build"
      className="scroll-mt-24 py-20 md:py-28 bg-[#F5F6FA] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              02
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Build — Seven Case Studies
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
        <div className="pt-12 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.06] text-[#0E1330]">
              Seven ideas turned into{" "}
              <span className="font-serif italic font-normal text-[#3B3BFF]">
                structured systems.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
              Each entry documents the problem context, conceptual workflow, and
              verified stack—without inflated claims or fabricated screenshots.
            </p>
          </Reveal>
        </div>

        {/* Lead Scenes (01 PortfolioForge, 02 OpenBot) */}
        <div className="space-y-8 mb-12">
          {leadProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <article className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] hover:border-[#3B3BFF]/60 transition-colors p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Context */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                        SCENE {project.number}
                      </span>
                      <span className="text-[#DCDFEC]">/</span>
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#55597A]">
                        {project.category}
                      </span>
                      <span
                        className={`ml-auto font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border ${
                          statusStyles[project.status]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.02em] text-[#0E1330]">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-serif italic text-lg md:text-xl text-[#3A3F60]">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4 sm:p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A] mb-1.5">
                        Problem &amp; Context
                      </div>
                      <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
                        {project.motivation}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#3A3F60]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#0E1330] text-[#FFFFFF] hover:bg-[#3B3BFF] transition-colors px-5 py-2.5 text-sm font-medium"
                      >
                        <span>Explore Case Study</span>
                        <ArrowUpRight
                          className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Right Concept Schematic (explicitly labeled as conceptual flow, not screenshot) */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#DCDFEC]">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A]">
                          Concept Flow Schematic
                        </span>
                        <span className="font-mono text-[10px] text-[#3B3BFF]">
                          {project.workflowSteps.length} Stages
                        </span>
                      </div>
                      <ol className="space-y-3">
                        {project.workflowSteps.map((step, sIdx) => (
                          <li
                            key={step.label}
                            className="flex items-start gap-3 rounded-xl bg-[#FFFFFF] border border-[#DCDFEC] p-3"
                          >
                            <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-[#3B3BFF]/10 text-[#3B3BFF] shrink-0 mt-0.5">
                              {String(sIdx + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <div className="text-xs font-semibold text-[#0E1330]">
                                {step.label}
                              </div>
                              <p className="text-xs text-[#55597A] leading-snug mt-0.5">
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Remaining Five Editorial Project Scenes (03 through 07) */}
        <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] divide-y divide-[#DCDFEC]">
          {editorialScenes.map((project, idx) => (
            <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.2)}>
              <article className="p-6 sm:p-8 transition-colors hover:bg-[#F5F6FA]/70">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  {/* Index + Status */}
                  <div className="lg:col-span-3 flex lg:flex-col justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-[#3B3BFF]">
                        {project.number}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#55597A]">
                        {project.category}
                      </span>
                    </div>
                    <div>
                      <span
                        className={`inline-flex font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border ${
                          statusStyles[project.status]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Narrative & Problem Context */}
                  <div className="lg:col-span-6 space-y-2.5">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.015em] text-[#0E1330]">
                      {project.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
                      {project.summary}
                    </p>
                    <p className="text-xs md:text-sm text-[#55597A] leading-relaxed">
                      <span className="font-mono uppercase tracking-[0.08em] text-[#0E1330] mr-1.5">
                        Context:
                      </span>
                      {project.motivation}
                    </p>
                  </div>

                  {/* Tech & Case Study Link */}
                  <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4">
                    <div className="flex flex-wrap lg:justify-end gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#55597A]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
                    >
                      <span>View case study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
