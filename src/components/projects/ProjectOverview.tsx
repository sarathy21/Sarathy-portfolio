import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectOverviewProps {
  index: string;
  label: string;
  surface?: boolean;
  children: React.ReactNode;
}

export function ProjectOverview({
  index,
  label,
  surface = false,
  children,
}: ProjectOverviewProps) {
  return (
    <section
      className={`py-14 md:py-18 border-t border-[#DCDFEC] ${
        surface ? "bg-[#FFFFFF]" : "bg-[#F5F6FA]"
      }`}
    >
      <div className="request-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <MetadataLabel accent>
              <span>{index}</span>
              <span className="text-[#DCDFEC]">/</span>
              <span className="text-[#55597A]">{label}</span>
            </MetadataLabel>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
