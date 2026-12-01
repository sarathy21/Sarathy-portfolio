"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { StackArchitectureView } from "@/components/stack/StackArchitectureView";

export function StackChapter() {
  return (
    <section
      id="stack"
      className="scroll-mt-24 py-20 md:py-28 bg-[#F5F6FA] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              04
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Stack — Connected Architecture
            </span>
          </div>
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>View capability index</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Intro */}
        <div className="pt-12 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.06] text-[#0E1330]">
              How the pieces{" "}
              <span className="font-serif italic font-normal text-[#3B3BFF]">
                connect together.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed">
              Select or focus any technology node to trace how frontend,
              backend, cloud, and AI components connect across verified projects.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <StackArchitectureView />
        </Reveal>
      </div>
    </section>
  );
}
