import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";
import type { TechCategoryGroup } from "@/data/projects";

interface TechnologyListProps {
  index?: string;
  techCategories: TechCategoryGroup[];
}

export function TechnologyList({
  index = "04",
  techCategories,
}: TechnologyListProps) {
  return (
    <section className="py-14 md:py-18 bg-[#FFFFFF] border-t border-[#DCDFEC]">
      <div className="request-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent>
              <span>{index}</span>
              <span className="text-[#DCDFEC]">/</span>
              <span className="text-[#55597A]">Verified Technology Stack</span>
            </MetadataLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {techCategories.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl bg-[#F5F6FA] border border-[#DCDFEC] p-4 sm:p-5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#55597A] mb-3">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-xs text-[#0E1330] border border-[#DCDFEC] rounded-full px-3 py-1 bg-[#FFFFFF]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
