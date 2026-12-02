"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECT_CASE_STUDIES,
  type ProjectStatusLabel,
} from "@/data/projects";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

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

export default function ProjectIndexPage() {
  const leadProjects = PROJECT_CASE_STUDIES.slice(0, 2);
  const directoryProjects = PROJECT_CASE_STUDIES.slice(2);

  return (
    <PageTransition>
      <main>
        {/* Header */}
        <section className="pt-28 pb-14 md:pt-36 md:pb-18 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <MetadataLabel accent>
                <span>02</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">Build — Project Directory</span>
              </MetadataLabel>
              <MetadataLabel>6 Engineering Case Studies</MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <Reveal delay={0.05} className="lg:col-span-8">
                <h1 className="font-display text-[clamp(2.5rem,5.8vw,5rem)] font-bold tracking-[-0.03em] leading-[1.02] text-[#0E1330]">
                  Six projects &amp;{" "}
                  <span className="font-serif italic font-normal text-[#3B3BFF]">
                    engineering studies.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-4">
                <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
                  Concise summaries, actual operational status, primary
                  technologies, and execution environments—linking to full
                  engineering case studies.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Lead Large Project Entries (01 - 02) */}
        <section className="pb-12 bg-[#F5F6FA]">
          <div className="request-container space-y-8">
            {leadProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <article className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] hover:border-[#3B3BFF]/60 transition-colors p-6 sm:p-8 lg:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                          {project.number}
                        </span>
                        <span className="text-[#DCDFEC]">/</span>
                        <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#55597A]">
                          {project.category}
                        </span>
                        <span
                          className={`ml-auto font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border ${
                            statusBadgeStyles[project.status]
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.02em] text-[#0E1330]">
                        {project.title}
                      </h2>
                      <p className="font-serif italic text-lg md:text-xl text-[#3A3F60]">
                        {project.subtitle}
                      </p>
                      <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed max-w-[58ch]">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-[#55597A]">
                        <span>Environment: {project.hostingEnvironment}</span>
                        <span>Role: {project.role}</span>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#F5F6FA] border border-[#DCDFEC] text-[#3A3F60]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-5 py-2.5 text-sm font-medium"
                        >
                          <span>Open Case Study</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {/* Workflow Preview */}
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5">
                        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#DCDFEC]">
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A]">
                            {project.architectureOverview.isConceptual
                              ? "Conceptual Workflow"
                              : "System Workflow"}
                          </span>
                          <span className="font-mono text-[10px] text-[#3B3BFF]">
                            Not a Screenshot
                          </span>
                        </div>
                        <ol className="space-y-2.5">
                          {project.workflowSteps
                            .slice(0, 5)
                            .map((step, sIdx) => (
                              <li
                                key={step.label}
                                className="flex items-start gap-2.5 rounded-xl bg-[#FFFFFF] border border-[#DCDFEC] p-3"
                              >
                                <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-[#3B3BFF]/10 text-[#3B3BFF] shrink-0">
                                  {String(sIdx + 1).padStart(2, "0")}
                                </span>
                                <div>
                                  <div className="text-xs font-semibold text-[#0E1330]">
                                    {step.label}
                                  </div>
                                  <div className="text-[11px] text-[#55597A] leading-snug">
                                    {step.detail}
                                  </div>
                                </div>
                              </li>
                            ))}
                        </ol>
                        {project.workflowSteps.length > 5 && (
                          <p className="mt-3 font-mono text-[10px] text-[#55597A] text-right">
                            + {project.workflowSteps.length - 5} more stages in
                            case study
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Directory Entries 03 - 06 */}
        <section className="py-12 md:py-16 bg-[#F5F6FA]">
          <div className="request-container">
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] divide-y divide-[#DCDFEC]">
              {directoryProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.2)}>
                  <article className="p-6 sm:p-8 hover:bg-[#F5F6FA]/70 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-3 flex lg:flex-col justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm font-semibold text-[#3B3BFF]">
                            {project.number}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#55597A]">
                            {project.category}
                          </span>
                        </div>
                        <span
                          className={`inline-flex w-fit font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border ${
                            statusBadgeStyles[project.status]
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <div className="lg:col-span-6 space-y-2">
                        <h2 className="font-display text-2xl font-bold text-[#0E1330]">
                          {project.title}
                        </h2>
                        <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[#55597A]">
                          <span>Environment: {project.hostingEnvironment}</span>
                          <span>Role: {project.role}</span>
                        </div>
                      </div>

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
                          <span>View Case Study</span>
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
      </main>
    </PageTransition>
  );
}
