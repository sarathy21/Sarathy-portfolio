"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const statusColors: Record<string, string> = {
  Exploring: "border-[#8C8980] text-[#8C8980]",
  "In progress": "border-[#D9533F] text-[#D9533F]",
  Prototype: "border-[#57554E] text-[#57554E]",
  Completed: "border-[#141413] text-[#141413]",
};

export default function ExperimentsPage() {
  const { experiments } = usePortfolioStore();

  return (
    <PageTransition>
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Reveal className="mb-6">
              <MetadataLabel accent>
                <span>Lab</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">
                  Experiments &amp; Exploration
                </span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.025em] leading-[1.02] text-[#141413] max-w-4xl">
                Notes from{" "}
                <span className="italic text-[#57554E]">the lab.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[56ch] text-base md:text-lg text-[#57554E] leading-relaxed">
                Curiosity beyond finished projects — explorations in AI, cloud
                infrastructure, automation, and product thinking.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Status Legend */}
        <section className="bg-[#EFECE5] py-6">
          <div className="editorial-container">
            <Reveal>
              <div className="flex flex-wrap items-center gap-6">
                {Object.entries(statusColors).map(([label, cls]) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full border ${cls}`}
                    />
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57554E]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Experiments Grid */}
        <section className="py-16 md:py-24 bg-[#F7F4EF]">
          <div className="editorial-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-[#DEDAD0] bg-[#DEDAD0]">
              {experiments.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={Math.min(idx * 0.06, 0.3)}
                  className="bg-[#F7F4EF] p-6 md:p-8 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <MetadataLabel accent>{item.index}</MetadataLabel>
                      <span
                        className={`inline-flex font-mono text-[10px] uppercase tracking-[0.12em] border px-2 py-0.5 ${
                          statusColors[item.status] || statusColors.Exploring
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <MetadataLabel className="mb-3 block">
                      {item.category}
                    </MetadataLabel>
                    <h2 className="font-serif text-xl md:text-2xl font-normal text-[#141413] leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm md:text-base text-[#57554E] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                    {item.isPlaceholder
                      ? "Awaiting Content"
                      : item.category}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
