"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";
import { StackArchitectureView } from "@/components/stack/StackArchitectureView";

const proficiencyLabels: Record<
  string,
  { badge: string; style: string }
> = {
  "Project Experience": {
    badge: "Practical Project Usage",
    style: "bg-[#12A064]/10 text-[#0B7A4B] border-[#12A064]/30",
  },
  "Working Knowledge": {
    badge: "Familiarity & Practice",
    style: "bg-[#3B3BFF]/10 text-[#3B3BFF] border-[#3B3BFF]/30",
  },
  "Currently Exploring": {
    badge: "Currently Exploring",
    style: "bg-[#D6F25B]/60 text-[#0E1330] border-[#0E1330]/20",
  },
};

export default function SkillsPage() {
  const { skills } = usePortfolioStore();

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
                <span className="text-[#55597A]">Stack — Capabilities</span>
              </MetadataLabel>
              <MetadataLabel>Verified Tools &amp; Systems</MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold tracking-[-0.03em] leading-[1.03] text-[#0E1330] max-w-4xl">
                Tools, platforms &amp;{" "}
                <span className="font-serif italic font-normal text-[#3B3BFF]">
                  how they connect.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[58ch] text-base md:text-lg text-[#3A3F60] leading-relaxed">
                Verified technologies from documented projects and study —
                distinguishing practical project usage from active learning
                without arbitrary skill ratings.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Shared Interactive SVG Architecture View */}
        <section className="pb-16 bg-[#F5F6FA]">
          <div className="request-container">
            <Reveal>
              <StackArchitectureView />
            </Reveal>
          </div>
        </section>

        {/* Detailed Capability Index */}
        <section className="py-16 md:py-24 bg-[#FFFFFF] border-t border-[#DCDFEC]">
          <div className="request-container">
            <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <MetadataLabel accent className="mb-2 block">
                  Capability Breakdown
                </MetadataLabel>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E1330]">
                  Disciplines &amp; Familiarity
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.values(proficiencyLabels).map((item) => (
                  <span
                    key={item.badge}
                    className={`font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border ${item.style}`}
                  >
                    {item.badge}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="space-y-4">
              {skills.map((category, index) => {
                const prof =
                  proficiencyLabels[category.proficiency] ??
                  proficiencyLabels["Working Knowledge"];
                return (
                  <Reveal
                    key={category.title}
                    delay={Math.min(index * 0.05, 0.25)}
                    className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                  >
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#3B3BFF]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#0E1330]">
                          {category.title}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border ${prof.style}`}
                      >
                        {prof.badge}
                      </span>
                    </div>

                    <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-xs md:text-sm text-[#0E1330] bg-[#FFFFFF] border border-[#DCDFEC] rounded-full px-4 py-2"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
