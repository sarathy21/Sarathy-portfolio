"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";
import { EditorialRule } from "@/components/ui/EditorialRule";

export function SkillsSection() {
  const { skills } = usePortfolioStore();

  return (
    <section id="skills" className="py-20 md:py-28 bg-[#F7F4EF]">
      <div className="editorial-container">
        <SectionHeader
          index="05"
          label="Technical Index"
          title="Tools, platforms, and systems."
          subtitle="Technologies explored through hands-on projects, cloud architecture practice, and fullstack development."
        />

        <div className="border-t border-[#DEDAD0]">
          {skills.map((category, index) => (
            <Reveal
              key={category.title}
              delay={Math.min(index * 0.05, 0.25)}
              className="py-6 md:py-7 border-b border-[#DEDAD0] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-4 flex items-center gap-4">
                <MetadataLabel accent>
                  {String(index + 1).padStart(2, "0")}
                </MetadataLabel>
                <h3 className="font-serif text-xl md:text-2xl font-normal text-[#141413]">
                  {category.title}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-x-6 gap-y-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm md:text-base text-[#57554E] hover:text-[#141413] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <EditorialRule animated={false} className="mt-0 opacity-0" />
      </div>
    </section>
  );
}
