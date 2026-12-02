"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LAB_ENTRIES } from "@/data/lab";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";
import { LimeHighlight } from "@/components/curiosity/CuriosityNarrative";
import { LabBentoGrid } from "@/components/lab/LabBentoGrid";

/** Standalone Lab experimentation workspace shared across /lab and /experiments. */
export function LabWorkspacePage() {
  return (
    <PageTransition>
      <main>
        {/* Dedicated Lab Hero */}
        <section
          className="pt-28 pb-12 md:pt-36 md:pb-16 bg-[#FFFFFF] border-b border-[#DCDFEC]"
          style={{
            backgroundImage:
              "radial-gradient(#DCDFEC 1.25px, transparent 1.25px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-[#FFFFFF]/95 px-4 py-2 rounded-full border border-[#DCDFEC]">
              <MetadataLabel accent>
                <span>03</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">
                  Lab — Experimentation Workspace
                </span>
              </MetadataLabel>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
                {LAB_ENTRIES.length} Active Tracks
              </span>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-12" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <Reveal
                delay={0.05}
                className="lg:col-span-7 rounded-2xl bg-[#FFFFFF]/95 border border-[#DCDFEC] p-6 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div>
                  <h1 className="font-display text-[clamp(2.5rem,5.6vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.02] text-[#0E1330]">
                    THE{" "}
                    <LimeHighlight delay={0.14}>LAB</LimeHighlight>
                  </h1>
                  <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#3A3F60] leading-snug">
                    Ideas explored. Systems tested. Technologies in motion.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#DCDFEC]">
                  <Link
                    href="/#lab"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back to Homepage Lab Preview</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal
                delay={0.1}
                className="lg:col-span-5 rounded-2xl bg-[#F5F6FA]/95 border border-[#DCDFEC] p-6 sm:p-8 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.13em] text-[#3B3BFF] mb-2">
                    Workshop Philosophy
                  </div>
                  <p className="text-base sm:text-lg font-medium text-[#0E1330] leading-relaxed">
                    Not everything starts as a project. Some things start as
                    experiments.
                  </p>
                  <p className="mt-2.5 text-sm text-[#3A3F60] leading-relaxed">
                    A playground for ideas, experiments and technologies I&apos;m
                    exploring. Some become projects. Some become lessons. All of
                    them move me forward.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#DCDFEC] font-mono text-[10px] uppercase tracking-[0.12em] text-[#55597A]">
                  Honest scope · Prototypes separated from completed builds
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Asymmetric 5-Experiment Bento Workspace */}
        <section className="py-14 md:py-20 bg-[#F5F6FA]">
          <div className="request-container">
            <LabBentoGrid />

            <Reveal
              delay={0.12}
              className="mt-10 pt-8 border-t border-[#DCDFEC] flex flex-wrap items-center justify-between gap-4"
            >
              <Link
                href="/#lab"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#55597A] hover:text-[#0E1330] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Homepage Lab Section</span>
              </Link>

              <Link
                href="/stack"
                className="group inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-6 py-3 text-sm font-medium"
              >
                <span>Next: 04 Stack</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
