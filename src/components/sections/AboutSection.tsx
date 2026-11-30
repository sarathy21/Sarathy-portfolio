"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { MetadataLabel } from "@/components/ui/MetadataLabel";

export function AboutSection() {
  const { aboutBio } = usePortfolioStore();

  return (
    <section id="about" className="py-20 md:py-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        <SectionHeader
          index="02"
          label="Personal Story"
          title="A journey shaped by curiosity and deliberate practice."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Margin Note */}
          <Reveal className="lg:col-span-4 space-y-4">
            <blockquote className="font-serif italic text-xl md:text-2xl text-[#141413] leading-snug border-l-2 border-[#D9533F] pl-5">
              &ldquo;Turning complex problems into elegant, accessible solutions.&rdquo;
            </blockquote>
            <MetadataLabel className="block pt-2">
              Coimbatore · BCA → MCA
            </MetadataLabel>
          </Reveal>

          {/* Right Narrative Prose */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="max-w-[64ch] space-y-6">
              <p className="text-lg md:text-xl text-[#141413]/90 leading-[1.75] whitespace-pre-line">
                {aboutBio}
              </p>
              <p className="font-mono text-xs text-[#8C8980] border-t border-[#DEDAD0] pt-5">
                [Placeholder: Extended personal narrative and key turning points will be added here.]
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
