"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  const { heroTagline, heroSubheadline } = usePortfolioStore();

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        {/* Top Editorial Masthead Meta */}
        <Reveal className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <MetadataLabel accent>
            <span>01</span>
            <span className="text-[#DEDAD0]">/</span>
            <span className="text-[#57554E]">Personal Monograph</span>
          </MetadataLabel>
          <MetadataLabel>
            <span>Coimbatore, India</span>
            <span className="text-[#DEDAD0]">·</span>
            <span>Cloud &amp; Fullstack</span>
          </MetadataLabel>
        </Reveal>

        <EditorialRule className="mb-12 md:mb-16" />

        {/* Asymmetric Cover Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left — Expressive Editorial Headline & Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(3.25rem,7.2vw,6.25rem)] font-normal tracking-[-0.03em] leading-[0.96] text-[#141413]">
                Sarathy S
                <span className="block italic text-[#57554E] mt-2 text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.015em]">
                  Building with curiosity, cloud &amp; code.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-8 md:mt-10 max-w-[54ch] text-lg md:text-xl text-[#141413]/90 leading-relaxed">
                {heroSubheadline}
              </p>
              <p className="mt-4 max-w-[54ch] font-serif italic text-lg text-[#57554E] leading-relaxed">
                &ldquo;{heroTagline}&rdquo;
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141413] text-[#F7F4EF] text-sm font-medium tracking-wide hover:bg-[#D9533F] transition-colors"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] border-b border-[#141413] pb-1 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            {/* Editorial Index Strip */}
            <Reveal delay={0.28}>
              <div className="mt-14 pt-6 border-t border-[#DEDAD0] grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    Education
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141413]">
                    MCA (2025–2027)
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    Focus
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141413]">
                    AWS &amp; Serverless
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    Practice
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#141413]">
                    Fullstack &amp; AI
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — Framed Portrait */}
          <Reveal delay={0.16} className="lg:col-span-5 lg:pl-6">
            <figure className="border border-[#DEDAD0] bg-[#EFECE5] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE5]">
                <Image
                  src="/profile.png"
                  alt="Portrait of Sarathy S"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="pt-3 pb-1 flex items-center justify-between gap-4">
                <MetadataLabel>FIG. 01 — SARATHY S</MetadataLabel>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8C8980]">
                  Issue 01
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
