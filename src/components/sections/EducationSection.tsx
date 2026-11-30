"use client";

import { usePortfolioStore } from "@/store/usePortfolioStore";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

export function EducationSection() {
  const { education } = usePortfolioStore();

  return (
    <section id="education" className="py-20 md:py-28 bg-[#EFECE5]/60">
      <div className="editorial-container">
        <SectionHeader
          index="06"
          label="Education & Journey"
          title="Academic foundations & progression."
        />

        <div className="border-t border-[#DEDAD0]">
          {education.map((edu, index) => (
            <Reveal
              key={edu.id}
              delay={Math.min(index * 0.06, 0.24)}
              className="py-7 md:py-9 border-b border-[#DEDAD0] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <MetadataLabel accent>{edu.year}</MetadataLabel>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-serif text-2xl font-normal text-[#141413] leading-snug">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm md:text-base text-[#57554E]">
                  {edu.institution}
                </p>
              </div>

              <div className="lg:col-span-4 lg:text-right">
                <p className="text-sm text-[#57554E] leading-relaxed">
                  {edu.details}
                </p>
              </div>
            </Reveal>
          ))}

          {/* Reserved placeholder for future professional experience */}
          <Reveal
            delay={0.2}
            className="py-7 md:py-9 border-b border-[#DEDAD0] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
          >
            <div className="lg:col-span-3">
              <MetadataLabel>Experience</MetadataLabel>
            </div>
            <div className="lg:col-span-9">
              <p className="font-mono text-xs text-[#8C8980]">
                [Placeholder: Professional experience, internships, and key milestones will be documented here.]
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
