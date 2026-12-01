import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

interface TechnologyListProps {
  index?: string;
  tech: string[];
}

export function TechnologyList({
  index = "05",
  tech,
}: TechnologyListProps) {
  return (
    <section className="py-14 md:py-18 bg-[#F5F6FA] border-t border-[#DCDFEC]">
      <div className="request-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent>
              <span>{index}</span>
              <span className="text-[#DCDFEC]">/</span>
              <span className="text-[#55597A]">Technology Stack</span>
            </MetadataLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="flex flex-wrap gap-2.5">
              {tech.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs md:text-sm text-[#0E1330] border border-[#DCDFEC] rounded-full px-4 py-2 bg-[#FFFFFF]"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
