"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  STACK_CATEGORIES,
  STACK_DESCRIPTION,
} from "@/data/stack";
import { Reveal } from "@/components/ui/Reveal";
import {
  BentoReveal,
  LimeHighlight,
} from "@/components/curiosity/CuriosityNarrative";
import { TechLogo } from "@/components/stack/TechLogo";

export function StackChapter() {
  const totalTools = STACK_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <section
      id="stack"
      className="scroll-mt-24 py-20 md:py-24 bg-[#F5F6FA] border-t border-[#DCDFEC]"
    >
      <div className="request-container">
        {/* Chapter Header */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCDFEC]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-[#3B3BFF]/10 text-[#3B3BFF]">
              04
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#55597A]">
              Stack — Technology Ecosystem
            </span>
          </div>
          <Link
            href="/stack"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open full stack</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Intro */}
        <div className="pt-10 pb-10 md:pt-12 md:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.85rem,4vw,3.1rem)] font-bold tracking-[-0.028em] leading-[1.08] text-[#0E1330]">
              TECHNOLOGIES I&apos;VE{" "}
              <LimeHighlight delay={0.12}>WORKED WITH</LimeHighlight>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#3A3F60] leading-relaxed max-w-[48ch] lg:ml-auto">
              {STACK_DESCRIPTION}
            </p>
          </Reveal>
        </div>

        {/* 6-Category Curated Preview Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-stretch"
          aria-label="Technology categories"
        >
          {STACK_CATEGORIES.map((category, idx) => (
            <BentoReveal
              key={category.id}
              delay={Math.min(idx * 0.04, 0.2)}
              className="flex"
            >
              <article className="w-full h-full rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] p-5 sm:p-6 flex flex-col justify-between shadow-[0_2px_10px_rgba(14,19,48,0.03)] hover:border-[#3B3BFF]/40 hover:shadow-[0_10px_28px_rgba(14,19,48,0.06)] transition-[border-color,box-shadow] duration-300 ease-out">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#DCDFEC]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs font-semibold text-[#3B3BFF] shrink-0">
                        {category.number}
                      </span>
                      <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-[#0E1330] truncate">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-[#55597A] shrink-0">
                      {category.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#F5F6FA] border border-[#DCDFEC] px-2.5 py-1.5 transition-colors hover:border-[#3B3BFF]/45 hover:bg-[#FFFFFF]"
                      >
                        <TechLogo icon={tech.icon} size="sm" />
                        <span className="font-mono text-xs text-[#0E1330]">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </BentoReveal>
          ))}
        </div>

        {/* Clean Route Link to Standalone /stack Page */}
        <Reveal delay={0.1} className="pt-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/stack"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
          >
            <span>Open Chapter 04 (/stack)</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
            {totalTools} technologies across {STACK_CATEGORIES.length} categories
          </span>
        </Reveal>
      </div>
    </section>
  );
}
