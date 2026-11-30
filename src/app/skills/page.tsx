"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { EditorialRule } from "@/components/ui/EditorialRule";
import { Reveal } from "@/components/ui/Reveal";
import { PageTransition } from "@/components/ui/PageTransition";

const proficiencyColors: Record<string, string> = {
  "Project Experience": "text-[#D9533F]",
  "Working Knowledge": "text-[#57554E]",
  "Currently Exploring": "text-[#8C8980]",
};

export default function SkillsPage() {
  const { skills } = usePortfolioStore();

  return (
    <PageTransition>
      <main>
        <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#F7F4EF]">
          <div className="editorial-container">
            <Reveal className="mb-6">
              <MetadataLabel accent>
                <span>Skills</span>
                <span className="text-[#DEDAD0]">/</span>
                <span className="text-[#57554E]">Technical Capabilities</span>
              </MetadataLabel>
            </Reveal>

            <EditorialRule className="mb-10 md:mb-14" />

            <Reveal delay={0.05}>
              <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal tracking-[-0.025em] leading-[1.02] text-[#141413] max-w-4xl">
                Tools, platforms{" "}
                <span className="italic text-[#57554E]">&amp; systems.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[56ch] text-base md:text-lg text-[#57554E] leading-relaxed">
                Technologies explored through hands-on projects, cloud
                architecture practice, and fullstack development — organized by
                experience level.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Proficiency Legend */}
        <section className="bg-[#EFECE5] py-6">
          <div className="editorial-container">
            <Reveal>
              <div className="flex flex-wrap items-center gap-6">
                {Object.entries(proficiencyColors).map(([label, cls]) => (
                  <div key={label} className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        cls === "text-[#D9533F]"
                          ? "bg-[#D9533F]"
                          : cls === "text-[#57554E]"
                          ? "bg-[#57554E]"
                          : "bg-[#8C8980]"
                      }`}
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

        {/* Skills Index */}
        <section className="py-16 md:py-24 bg-[#F7F4EF]">
          <div className="editorial-container">
            <div className="border-t border-[#DEDAD0]">
              {skills.map((category, index) => (
                <Reveal
                  key={category.title}
                  delay={Math.min(index * 0.05, 0.25)}
                  className="py-8 md:py-10 border-b border-[#DEDAD0]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-4 mb-2">
                        <MetadataLabel accent>
                          {String(index + 1).padStart(2, "0")}
                        </MetadataLabel>
                        <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#141413]">
                          {category.title}
                        </h2>
                      </div>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                          proficiencyColors[category.proficiency] ||
                          "text-[#8C8980]"
                        }`}
                      >
                        {category.proficiency}
                      </span>
                    </div>

                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap gap-3">
                        {category.items.map((skill) => (
                          <span
                            key={skill}
                            className="text-sm md:text-base text-[#141413] border border-[#DEDAD0] px-4 py-2 hover:border-[#141413] transition-colors bg-[#F7F4EF]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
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
