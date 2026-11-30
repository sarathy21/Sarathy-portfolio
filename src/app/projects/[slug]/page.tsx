"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getProjectBySlug,
  getAdjacentProjects,
} from "@/data/projects";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageTransition } from "@/components/ui/PageTransition";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  if (!project) return null;

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <PageTransition>
      <main>
        {/* ── 01 — Project Cover ── */}
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Projects", href: "/projects" },
                { label: project.title },
              ]}
            />

            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <MetadataLabel accent>
                <span>Project {project.number}</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">{project.category}</span>
              </MetadataLabel>
              <MetadataLabel>{project.status}</MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-normal tracking-[-0.025em] leading-[1.04] text-[#141413] max-w-4xl">
                {project.title}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 font-serif italic text-xl md:text-2xl text-[#57554E] leading-snug max-w-3xl">
                {project.subtitle}
              </p>
            </Reveal>

            {/* Quick tech strip */}
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2.5 py-1 border border-[#DEDAD0] text-[#57554E] bg-[#F7F4EF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── 02 — Overview ── */}
        <CaseStudyBlock index="02" label="Overview">
          <p className="text-base md:text-lg text-[#141413]/90 leading-[1.78] max-w-[64ch]">
            {project.overview}
          </p>
        </CaseStudyBlock>

        {/* ── 03 — Problem / Motivation ── */}
        <CaseStudyBlock index="03" label="Motivation" paper>
          <p className="text-base md:text-lg text-[#141413]/90 leading-[1.78] max-w-[64ch]">
            {project.motivation}
          </p>
        </CaseStudyBlock>

        {/* ── 04 — Concept & Approach ── */}
        <CaseStudyBlock index="04" label="Approach">
          <p className="text-base md:text-lg text-[#141413]/90 leading-[1.78] max-w-[64ch]">
            {project.approach}
          </p>
        </CaseStudyBlock>

        {/* ── 05 — Workflow / Architecture ── */}
        <section className="py-14 md:py-20 bg-[#EFECE5]">
          <div className="editorial-container">
            <Reveal className="mb-10">
              <MetadataLabel accent className="mb-3 block">
                <span>05</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">
                  Workflow &amp; Architecture
                </span>
              </MetadataLabel>
            </Reveal>

            {/* Workflow Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px border border-[#DEDAD0] bg-[#DEDAD0]">
              {project.workflowSteps.map((step, idx) => (
                <Reveal
                  key={step.label}
                  delay={Math.min(idx * 0.06, 0.24)}
                  className="bg-[#F7F4EF] p-5 md:p-6"
                >
                  <MetadataLabel accent className="mb-3 block">
                    {step.label}
                  </MetadataLabel>
                  <p className="text-sm text-[#57554E] leading-relaxed">
                    {step.detail}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Architecture Diagram */}
            <Reveal delay={0.2} className="mt-10">
              <ArchitectureDiagram type={project.architectureType} />
            </Reveal>
          </div>
        </section>

        {/* ── 06 — Technology ── */}
        <CaseStudyBlock index="06" label="Technology">
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-sm md:text-base text-[#141413] border border-[#DEDAD0] px-4 py-2 bg-[#F7F4EF]"
              >
                {t}
              </span>
            ))}
          </div>
        </CaseStudyBlock>

        {/* ── 07 — Visual Showcase ── */}
        <CaseStudyBlock index="07" label="Visual Showcase" paper>
          <div className="border border-dashed border-[#DEDAD0] p-8 md:p-12 text-center">
            <MetadataLabel className="mb-3 justify-center">
              Screenshots &amp; Media
            </MetadataLabel>
            <p className="font-mono text-xs text-[#8C8980] max-w-[50ch] mx-auto leading-relaxed">
              {project.screenshotsNote}
            </p>
          </div>
        </CaseStudyBlock>

        {/* ── 08 — Challenges & Learning ── */}
        <CaseStudyBlock index="08" label="Challenges &amp; Learning">
          <p className="text-base md:text-lg text-[#141413]/90 leading-[1.78] max-w-[64ch]">
            {project.challengesAndLearning}
          </p>
        </CaseStudyBlock>

        {/* ── 09 — Future Direction ── */}
        <CaseStudyBlock index="09" label="Future Direction" paper>
          <p className="text-base md:text-lg text-[#141413]/90 leading-[1.78] max-w-[64ch]">
            {project.futureDirection}
          </p>
        </CaseStudyBlock>

        {/* ── 10 — Project Navigation ── */}
        <section className="py-14 md:py-20 bg-[#F7F4EF] border-t border-[#DEDAD0]">
          <div className="editorial-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {prev ? (
                <Link
                  href={`/projects/${prev.slug}`}
                  className="group flex items-center gap-4 p-5 border border-[#DEDAD0] hover:border-[#141413] transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-[#8C8980] group-hover:text-[#D9533F] shrink-0 transition-colors" />
                  <div>
                    <MetadataLabel className="mb-1 block">
                      Previous Project
                    </MetadataLabel>
                    <span className="font-serif text-lg text-[#141413] group-hover:text-[#D9533F] transition-colors">
                      {prev.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/projects/${next.slug}`}
                  className="group flex items-center justify-end gap-4 p-5 border border-[#DEDAD0] hover:border-[#141413] transition-colors text-right"
                >
                  <div>
                    <MetadataLabel className="mb-1 block">
                      Next Project
                    </MetadataLabel>
                    <span className="font-serif text-lg text-[#141413] group-hover:text-[#D9533F] transition-colors">
                      {next.title}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#8C8980] group-hover:text-[#D9533F] shrink-0 transition-colors" />
                </Link>
              ) : (
                <div />
              )}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
              >
                All Projects <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}

/* ── Reusable Case Study Block ── */
function CaseStudyBlock({
  index,
  label,
  paper,
  children,
}: {
  index: string;
  label: string;
  paper?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`py-14 md:py-20 ${paper ? "bg-[#EFECE5]" : "bg-[#F7F4EF]"}`}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent>
              <span>{index}</span>
              <span className="text-[#DEDAD0]">/</span>
              <span className="text-[#57554E]">{label}</span>
            </MetadataLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
