"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

export function ExperimentsSection() {
  const { experiments } = usePortfolioStore();

  return (
    <section id="experiments" className="py-20 md:py-28 bg-[#EFECE5]">
      <div className="editorial-container">
        <SectionHeader
          index="04"
          label="Experiments & Future Direction"
          title="Notes from the lab and what comes next."
          subtitle="Explorations in cloud architecture, AI integration, and personal engineering direction."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#DEDAD0]">
          {experiments.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r last:border-r-0 border-[#DEDAD0] flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <MetadataLabel accent>{item.index}</MetadataLabel>
                  <MetadataLabel>{item.status}</MetadataLabel>
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#141413] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-[#57554E] leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8C8980]">
                {item.isPlaceholder ? "Awaiting Content" : "Active"}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
