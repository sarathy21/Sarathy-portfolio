"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

export default function JourneyPage() {
  const { education } = usePortfolioStore();

  return (
    <PageTransition>
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Reveal className="mb-6">
              <MetadataLabel accent>
                <span>Journey</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">Education &amp; Timeline</span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.025em] leading-[1.02] text-[#141413] max-w-4xl">
                Academic foundations{" "}
                <span className="italic text-[#57554E]">&amp; progression.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[56ch] text-base md:text-lg text-[#57554E] leading-relaxed">
                A chronological record of education, academic milestones, and the
                trajectory from school to postgraduate specialization.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24 bg-[#F7F4EF]">
          <div className="editorial-container">
            <div className="relative">
              {/* Vertical line */}
              <div
                className="absolute left-4 md:left-[calc(25%-1px)] top-0 bottom-0 w-px bg-[#DEDAD0]"
                aria-hidden="true"
              />

              {education.map((edu, idx) => {
                const isCurrent = edu.details
                  .toLowerCase()
                  .includes("currently");
                return (
                  <Reveal
                    key={edu.id}
                    delay={Math.min(idx * 0.08, 0.32)}
                  >
                    <div className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 md:py-14">
                      {/* Timeline dot */}
                      <div
                        className="absolute left-4 md:left-[25%] -translate-x-1/2 top-12 md:top-16 z-10"
                        aria-hidden="true"
                      >
                        <span
                          className={`block w-3 h-3 rounded-full border-2 ${
                            isCurrent
                              ? "bg-[#D9533F] border-[#D9533F]"
                              : "bg-[#F7F4EF] border-[#DEDAD0]"
                          }`}
                        />
                      </div>

                      <div className="md:col-span-3 pl-10 md:pl-0 md:pr-8 md:text-right">
                        <MetadataLabel accent={isCurrent}>
                          {edu.year}
                        </MetadataLabel>
                        {isCurrent && (
                          <span className="block mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D9533F]">
                            In Progress
                          </span>
                        )}
                      </div>

                      <div className="md:col-span-9 pl-10 md:pl-12 border-b border-[#DEDAD0] pb-10 md:pb-14">
                        <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#141413] leading-snug">
                          {edu.degree}
                        </h2>
                        <p className="mt-2 text-base text-[#57554E]">
                          {edu.institution}
                        </p>
                        <p className="mt-3 text-sm text-[#8C8980] leading-relaxed">
                          {edu.details}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              {/* Professional Experience Placeholder */}
              <Reveal delay={0.3}>
                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 md:py-14">
                  <div
                    className="absolute left-4 md:left-[25%] -translate-x-1/2 top-12 md:top-16 z-10"
                    aria-hidden="true"
                  >
                    <span className="block w-3 h-3 rounded-full border-2 border-dashed border-[#DEDAD0] bg-[#F7F4EF]" />
                  </div>

                  <div className="md:col-span-3 pl-10 md:pl-0 md:pr-8 md:text-right">
                    <MetadataLabel>Experience</MetadataLabel>
                  </div>
                  <div className="md:col-span-9 pl-10 md:pl-12">
                    <p className="font-mono text-xs text-[#8C8980] leading-relaxed max-w-[52ch]">
                      [Placeholder: Professional experience, internships, and key
                      milestones will be documented here when confirmed.]
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
