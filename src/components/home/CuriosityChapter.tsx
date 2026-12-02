"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  CuriosityBentoGrid,
  CuriosityStatement,
} from "@/components/curiosity/CuriosityNarrative";

export function CuriosityChapter() {
  return (
    <section
      id="curiosity"
      className="scroll-mt-24 py-20 md:py-24 bg-[#FFFFFF] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              01
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Curiosity — Origin
            </span>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Read full story</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Oversized Editorial Highlighter Statement */}
        <CuriosityStatement />

        {/* Asymmetric Editorial Bento Narrative Grid */}
        <CuriosityBentoGrid />

        {/* Clean Route Link to Chapter 01 Page */}
        <Reveal delay={0.1} className="pt-10 flex items-center justify-between">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open Chapter 01 (/about)</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
