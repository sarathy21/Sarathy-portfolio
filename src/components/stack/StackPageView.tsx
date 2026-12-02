"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  STACK_CATEGORIES,
  STACK_DESCRIPTION,
} from "@/data/stack";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";
import {
  BentoReveal,
  LimeHighlight,
} from "@/components/curiosity/CuriosityNarrative";
import { TechLogo } from "@/components/stack/TechLogo";

/** Complete categorized technology showcase shared across /stack and /skills. */
export function StackPageView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? STACK_CATEGORIES
      : STACK_CATEGORIES.filter((c) => c.id === selectedCategory);

  const totalCount = STACK_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <PageTransition>
      <main>
        {/* Header */}
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <MetadataLabel accent>
                <span>04</span>
                <span className="text-[#DCDFEC]">/</span>
                <span className="text-[#55597A]">
                  Stack — Technology Ecosystem
                </span>
              </MetadataLabel>
              <MetadataLabel>
                {STACK_CATEGORIES.length} Categories · {totalCount} Tools
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <Reveal delay={0.05} className="lg:col-span-7">
                <h1 className="font-display text-[clamp(2.25rem,5.2vw,4.35rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[#0E1330]">
                  TECHNOLOGIES I&apos;VE{" "}
                  <LimeHighlight delay={0.14}>WORKED WITH</LimeHighlight>
                </h1>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5 space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-[#3A3F60] leading-relaxed">
                  {STACK_DESCRIPTION}
                </p>
                <Link
                  href="/#stack"
                  className="inline-flex items-center gap-2 font-mono text-xs text-[#3B3BFF] hover:text-[#0E1330] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Homepage Stack Preview</span>
                </Link>
              </Reveal>
            </div>

            {/* Category Filter Bar */}
            <Reveal delay={0.14} className="mt-10 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                aria-pressed={selectedCategory === "all"}
                className={`font-mono text-xs px-3.5 py-2 rounded-full border transition-colors ${
                  selectedCategory === "all"
                    ? "bg-[#0E1330] text-[#FFFFFF] border-[#0E1330]"
                    : "bg-[#FFFFFF] text-[#3A3F60] border-[#DCDFEC] hover:border-[#3B3BFF]/45 hover:text-[#0E1330]"
                }`}
              >
                All ({totalCount})
              </button>
              {STACK_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={active}
                    className={`font-mono text-xs px-3.5 py-2 rounded-full border transition-colors ${
                      active
                        ? "bg-[#3B3BFF] text-[#FFFFFF] border-[#3B3BFF]"
                        : "bg-[#FFFFFF] text-[#3A3F60] border-[#DCDFEC] hover:border-[#3B3BFF]/45 hover:text-[#0E1330]"
                    }`}
                  >
                    {cat.title} ({cat.items.length})
                  </button>
                );
              })}
            </Reveal>
          </div>
        </section>

        {/* Categorized Technology Panels */}
        <section className="py-14 md:py-20 bg-[#FFFFFF] border-t border-[#DCDFEC]">
          <div className="request-container space-y-10 md:space-y-12">
            {visibleCategories.map((category, catIdx) => (
              <BentoReveal
                key={category.id}
                delay={Math.min(catIdx * 0.04, 0.2)}
                className="rounded-2xl bg-[#F5F6FA]/70 border border-[#DCDFEC] p-5 sm:p-7 lg:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 mb-6 border-b border-[#DCDFEC]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                        {category.number}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0E1330]">
                        {category.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-[#55597A]">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A]">
                    {category.items.length} entries
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-xl bg-[#FFFFFF] border border-[#DCDFEC] p-3.5 sm:p-4 flex items-center gap-3.5 transition-[border-color,box-shadow,transform] duration-200 hover:border-[#3B3BFF]/45 hover:shadow-[0_10px_24px_rgba(14,19,48,0.06)] hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                    >
                      <TechLogo icon={tech.icon} size="md" />
                      <div className="min-w-0">
                        <div className="font-display text-sm sm:text-[15px] font-bold text-[#0E1330] truncate">
                          {tech.name}
                        </div>
                        {tech.context ? (
                          <div className="font-mono text-[11px] text-[#55597A] leading-snug mt-0.5">
                            {tech.context}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </BentoReveal>
            ))}

            {/* Bottom Navigation */}
            <Reveal
              delay={0.1}
              className="pt-4 border-t border-[#DCDFEC] flex flex-wrap items-center justify-between gap-4"
            >
              <Link
                href="/#stack"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#55597A] hover:text-[#0E1330] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Homepage Stack Section</span>
              </Link>

              <Link
                href="/journey"
                className="group inline-flex items-center gap-2 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-6 py-3 text-sm font-medium"
              >
                <span>Next: 05 Journey</span>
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
