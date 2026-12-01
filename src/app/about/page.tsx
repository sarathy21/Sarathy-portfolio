"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const CHAPTER_TITLES = [
  "The Curiosity",
  "The Beginning",
  "Technology as a Workspace",
  "Where It Leads Today",
];

const PROGRESSION_STAGES = [
  {
    step: "STAGE 01",
    label: "Curiosity",
    detail: "Asking how everyday software and systems work underneath.",
  },
  {
    step: "STAGE 02",
    label: "Learning",
    detail: "Building structured computer science foundations through BCA & MCA.",
  },
  {
    step: "STAGE 03",
    label: "Building",
    detail:
      "Creating web products, serverless AWS workflows, and applied AI experiments.",
  },
];

export default function AboutPage() {
  const { aboutBio, education } = usePortfolioStore();

  const bioParagraphs = aboutBio
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const chapters = bioParagraphs.map((content, idx) => ({
    index: String(idx + 1).padStart(2, "0"),
    title: CHAPTER_TITLES[idx] ?? `Chapter ${idx + 1}`,
    content,
  }));

  return (
    <PageTransition>
      <main>
        {/* Header */}
        <section className="pt-28 pb-14 md:pt-36 md:pb-18 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <MetadataLabel accent>
                <span>01</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">Curiosity — Personal Story</span>
              </MetadataLabel>
              <MetadataLabel>Coimbatore, India</MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <Reveal delay={0.05}>
                  <h1 className="font-display text-[clamp(2.5rem,5.8vw,5rem)] font-bold tracking-[-0.03em] leading-[1.02] text-[#0E1330]">
                    Curiosity started it.
                    <span className="block font-serif italic font-normal text-[#3B3BFF] mt-2 text-[clamp(1.75rem,3.4vw,2.75rem)]">
                      Technology became the journey.
                    </span>
                  </h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="text-base md:text-lg text-[#3A3F60] leading-relaxed max-w-[54ch]">
                    The personal context behind Sarathy.me — from early
                    curiosity about how systems work to academic foundations and
                    hands-on experimentation.
                  </p>
                </Reveal>
              </div>

              {/* Portrait Arch */}
              <Reveal delay={0.14} className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[300px] sm:max-w-[320px] py-3 px-4">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-6 inset-y-5 bg-[#3B3BFF] -rotate-4 rounded-[220px_220px_28px_28px]"
                  />
                  <figure className="relative z-10 overflow-hidden border-2 border-[#0E1330] bg-[#FFFFFF] rounded-[220px_220px_28px_28px]">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src="/profile-portrait.png"
                        alt="Portrait of Sarathy S"
                        fill
                        priority
                        sizes="(max-width: 768px) 80vw, 320px"
                        className="object-cover object-bottom scale-[1.12] origin-bottom"
                      />
                    </div>
                  </figure>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Visual Progression: Curiosity -> Learning -> Building */}
        <section className="py-12 bg-[#FFFFFF] border-y border-[#DCDFEC]">
          <div className="request-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROGRESSION_STAGES.map((stage, idx) => (
                <Reveal
                  key={stage.step}
                  delay={idx * 0.08}
                  className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#3B3BFF]">
                      {stage.step}
                    </span>
                    {idx === 2 && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#D6F25B] text-[#0E1330]">
                        Ongoing
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0E1330]">
                    {stage.label}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#3A3F60] leading-relaxed">
                    {stage.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Editable Narrative Chapters */}
        <section className="py-16 md:py-24 bg-[#F5F6FA]">
          <div className="request-container space-y-6">
            {chapters.map((chapter, idx) => (
              <Reveal key={chapter.index} delay={Math.min(idx * 0.06, 0.24)}>
                <div className="rounded-3xl bg-[#FFFFFF] border border-[#DCDFEC] p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4">
                    <MetadataLabel accent className="mb-2 block">
                      Chapter {chapter.index}
                    </MetadataLabel>
                    <h2 className="font-display text-2xl font-bold text-[#0E1330]">
                      {chapter.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-base md:text-lg text-[#3A3F60] leading-[1.78] max-w-[62ch]">
                      {chapter.content}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Verified Academic Snapshot + Route to Build */}
        <section className="py-16 md:py-20 bg-[#FFFFFF] border-t border-[#DCDFEC]">
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <MetadataLabel accent className="mb-2 block">
                  Verified Academic Records
                </MetadataLabel>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1330]">
                  Education Background
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-6 py-3 text-sm font-medium"
              >
                <span>Next: 02 Build</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((edu, idx) => (
                <Reveal
                  key={edu.id}
                  delay={Math.min(idx * 0.06, 0.2)}
                  className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5"
                >
                  <div className="font-mono text-xs text-[#3B3BFF] mb-1.5">
                    {edu.year}
                  </div>
                  <div className="font-display text-lg font-bold text-[#0E1330]">
                    {edu.degree}
                  </div>
                  <div className="text-sm text-[#3A3F60] mt-0.5">
                    {edu.institution}
                  </div>
                  <div className="text-xs text-[#55597A] mt-2">
                    {edu.details}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
