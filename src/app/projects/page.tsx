"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CASE_STUDIES } from "@/data/projects";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

export default function ProjectIndexPage() {
  const featured = PROJECT_CASE_STUDIES.filter((p) => p.featured);
  const rest = PROJECT_CASE_STUDIES.filter((p) => !p.featured);

  return (
    <PageTransition>
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Reveal className="mb-6">
              <MetadataLabel accent>
                <span>Index</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">All Projects</span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.025em] leading-[1.02] text-[#141413] max-w-4xl">
                Seven chapters of{" "}
                <span className="italic text-[#57554E]">
                  building &amp; problem-solving.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[56ch] text-base md:text-lg text-[#57554E] leading-relaxed">
                A curated index of systems, applications, and prototypes —
                each telling a story of curiosity, technical exploration, and
                practical outcomes.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Featured Projects — large editorial cards */}
        <section className="py-12 md:py-16 bg-[#EFECE5]">
          <div className="editorial-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {featured.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.08}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block border border-[#DEDAD0] bg-[#F7F4EF] p-6 md:p-8 hover:border-[#141413] transition-colors h-full"
                  >
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <MetadataLabel accent>{project.number}</MetadataLabel>
                      <MetadataLabel>{project.category}</MetadataLabel>
                    </div>
                    <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#141413] leading-snug group-hover:text-[#D9533F] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm md:text-base text-[#57554E] leading-relaxed max-w-[52ch]">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2.5 py-1 border border-[#DEDAD0] text-[#57554E]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] group-hover:text-[#D9533F] transition-colors">
                      View Case Study{" "}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Remaining Projects — editorial rows */}
        <section className="py-12 md:py-16 bg-[#F7F4EF]">
          <div className="editorial-container">
            <div className="border-t border-[#DEDAD0]">
              {rest.map((project, idx) => (
                <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.25)}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 md:py-9 border-b border-[#DEDAD0] items-baseline hover:bg-[#EFECE5]/40 px-2 -mx-2 transition-colors"
                  >
                    <div className="md:col-span-1">
                      <span className="font-mono text-xs text-[#D9533F] tracking-[0.14em]">
                        {project.number}
                      </span>
                    </div>
                    <div className="md:col-span-5">
                      <h2 className="font-serif text-xl md:text-2xl font-normal text-[#141413] group-hover:text-[#D9533F] transition-colors leading-snug">
                        {project.title}
                      </h2>
                    </div>
                    <div className="md:col-span-4">
                      <p className="text-sm text-[#57554E] leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="md:col-span-2 md:text-right flex items-center md:justify-end gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                        {project.status}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8C8980] group-hover:text-[#D9533F] transition-colors" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
