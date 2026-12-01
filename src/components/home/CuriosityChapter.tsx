"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { Reveal } from "@/components/ui/Reveal";

export function CuriosityChapter() {
  const { aboutBio } = usePortfolioStore();

  const paragraphs = aboutBio
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section
      id="curiosity"
      className="scroll-mt-24 py-20 md:py-28 bg-[#FFFFFF] border-t border-[#DCDFEC]"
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

        {/* Asymmetric Story Spread */}
        <div className="pt-12 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] leading-[1.06] text-[#0E1330]">
              Before school had a name for it,{" "}
              <span className="font-serif italic font-normal text-[#3B3BFF]">
                curiosity came first.
              </span>
            </h2>

            <div className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-5 space-y-3">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
                <span>Request Origin</span>
                <span className="text-[#0B7A4B]">ACTIVE</span>
              </div>
              <p className="text-sm text-[#3A3F60] leading-relaxed">
                From asking how tools work under the hood to designing web
                systems, cloud workflows, and applied AI experiences.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
            {paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={`text-base md:text-lg leading-[1.78] ${
                  idx === 0
                    ? "text-[#0E1330] font-medium"
                    : "text-[#3A3F60]"
                }`}
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCDFEC] bg-[#F5F6FA] px-5 py-2.5 text-sm font-medium text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors"
              >
                <span>Open Chapter 01 (/about)</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
