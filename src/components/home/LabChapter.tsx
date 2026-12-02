"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LAB_ENTRIES } from "@/data/lab";
import { Reveal } from "@/components/ui/Reveal";
import { LimeHighlight } from "@/components/curiosity/CuriosityNarrative";
import { LabBentoGrid } from "@/components/lab/LabBentoGrid";

export function LabChapter() {
  return (
    <section
      id="lab"
      className="scroll-mt-24 py-20 md:py-24 bg-[#FFFFFF] border-t border-[#DCDFEC]"
      style={{
        backgroundImage:
          "radial-gradient(#DCDFEC 1.25px, transparent 1.25px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 rounded-2xl border border-[#DCDFEC] bg-[#FFFFFF]/95">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              03
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Lab — Experiments &amp; Exploration
            </span>
          </div>
          <Link
            href="/lab"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Enter full lab</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Central Idea & Intro */}
        <div className="pt-8 pb-8 md:pt-10 md:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
          <Reveal className="lg:col-span-7 bg-[#FFFFFF]/95 rounded-2xl p-6 sm:p-7 border border-[#DCDFEC] flex items-center">
            <h2 className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.1] text-[#0E1330]">
              Not everything starts as a project. Some things start as{" "}
              <LimeHighlight delay={0.14}>experiments.</LimeHighlight>
            </h2>
          </Reveal>
          <Reveal
            delay={0.08}
            className="lg:col-span-5 bg-[#FFFFFF]/95 rounded-2xl p-6 sm:p-7 border border-[#DCDFEC] flex items-center"
          >
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
              A playground for ideas, experiments and technologies I&apos;m
              exploring. Some become projects. Some become lessons. All of them
              move me forward.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric 12-Column Editorial Workshop Bento Grid */}
        <LabBentoGrid />

        {/* Clean Route Link to Standalone /lab Page */}
        <Reveal delay={0.1} className="pt-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/lab"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#3B3BFF] hover:text-[#0E1330] transition-colors bg-[#FFFFFF]/95 px-3 py-1.5 rounded-full border border-[#DCDFEC] hover:border-[#3B3BFF]/40"
          >
            <span>Open Chapter 03 (/lab)</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] bg-[#FFFFFF]/95 px-3 py-1 rounded-full">
            {LAB_ENTRIES.length} active exploration tracks
          </span>
        </Reveal>
      </div>
    </section>
  );
}
